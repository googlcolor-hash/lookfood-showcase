#!/usr/bin/env python3
"""Local LOOKFOOD site server with a small persistent notes API."""

from __future__ import annotations

import argparse
import json
import os
import threading
import uuid
from datetime import datetime, timezone
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlparse


ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
DATA_FILE = ROOT / "work" / "data" / "lookfood_notes.json"
DATA_LOCK = threading.Lock()
MAX_BODY_BYTES = 64 * 1024
MAX_AUTHOR_CHARS = 80
MAX_NOTE_CHARS = 4000

PAGES = (
    {
        "id": "today",
        "title": "Сегодня",
        "eyebrow": "Прототип",
        "description": "Персональный сезонный маршрут питания.",
        "href": "/",
    },
    {
        "id": "concept",
        "title": "Концепция и выводы",
        "eyebrow": "Главный документ",
        "description": "Логическая выжимка, риски, границы и дальнейшие шаги.",
        "href": "/outputs/lookfood-concept-hub.html#overview",
    },
    {
        "id": "evidence",
        "title": "Карта доверия",
        "eyebrow": "Проверка утверждений",
        "description": "Что оставить, переписать или убрать из продукта.",
        "href": "/outputs/lookfood-evidence-map.html",
    },
    {
        "id": "atlas",
        "title": "Сезонный атлас",
        "eyebrow": "Исследование",
        "description": "Китайские модели сезонности как отдельный культурный слой.",
        "href": "/_AGENTS/CHINESE_SEASONAL_PHILOSOPHY_ATLAS.html",
    },
    {
        "id": "projects",
        "title": "Другие проекты",
        "eyebrow": "Общая витрина",
        "description": "Публичные прототипы, исследования и инструменты команды.",
        "href": "/outputs/project-showcase.html",
    },
)
PAGE_IDS = {page["id"] for page in PAGES}


def utc_now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")


def load_store() -> dict:
    if not DATA_FILE.exists():
        return {"version": 1, "notes": []}
    try:
        data = json.loads(DATA_FILE.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return {"version": 1, "notes": []}
    if not isinstance(data, dict) or not isinstance(data.get("notes"), list):
        return {"version": 1, "notes": []}
    return data


def save_store(data: dict) -> None:
    DATA_FILE.parent.mkdir(parents=True, exist_ok=True)
    temp_file = DATA_FILE.with_suffix(".tmp")
    temp_file.write_text(
        json.dumps(data, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    os.replace(temp_file, DATA_FILE)


class LookfoodHandler(SimpleHTTPRequestHandler):
    server_version = "LOOKFOOD/1.0"

    def end_headers(self) -> None:
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "same-origin")
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, fmt: str, *args: object) -> None:
        print(f"[{self.log_date_time_string()}] {fmt % args}")

    def send_json(self, payload: object, status: HTTPStatus = HTTPStatus.OK) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def read_json(self) -> dict | None:
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            length = 0
        if length <= 0 or length > MAX_BODY_BYTES:
            return None
        try:
            data = json.loads(self.rfile.read(length).decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            return None
        return data if isinstance(data, dict) else None

    def write_request_allowed(self, require_json: bool = False) -> bool:
        if require_json and not self.headers.get("Content-Type", "").lower().startswith("application/json"):
            self.send_json({"error": "Требуется application/json"}, HTTPStatus.UNSUPPORTED_MEDIA_TYPE)
            return False
        if self.headers.get("Sec-Fetch-Site", "").lower() == "cross-site":
            self.send_json({"error": "Cross-site запись запрещена"}, HTTPStatus.FORBIDDEN)
            return False
        origin = self.headers.get("Origin", "").strip()
        if origin:
            origin_host = urlparse(origin).netloc.lower()
            request_host = self.headers.get("Host", "").lower()
            if not origin_host or origin_host != request_host:
                self.send_json({"error": "Чужой Origin запрещён"}, HTTPStatus.FORBIDDEN)
                return False
        return True

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path == "/api/health":
            self.send_json({"ok": True, "service": "lookfood-notes", "time": utc_now()})
            return
        if parsed.path == "/api/pages":
            self.send_json({"pages": PAGES})
            return
        if parsed.path == "/api/notes":
            query = parse_qs(parsed.query)
            page_id = query.get("page", [""])[0].strip()
            with DATA_LOCK:
                notes = list(load_store()["notes"])
            if page_id and page_id != "all":
                notes = [note for note in notes if note.get("pageId") == page_id]
            notes.sort(key=lambda note: note.get("createdAt", ""), reverse=True)
            self.send_json({"notes": notes, "count": len(notes)})
            return
        self.serve_static(parsed.path)

    def do_POST(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path != "/api/notes":
            self.send_json({"error": "Маршрут не найден"}, HTTPStatus.NOT_FOUND)
            return
        if not self.write_request_allowed(require_json=True):
            return
        data = self.read_json()
        if data is None:
            self.send_json({"error": "Некорректный JSON"}, HTTPStatus.BAD_REQUEST)
            return
        author = str(data.get("author", "")).strip()
        text = str(data.get("text", "")).strip()
        page_id = str(data.get("pageId", "")).strip()
        if not author:
            self.send_json({"error": "Укажите имя"}, HTTPStatus.BAD_REQUEST)
            return
        if not text:
            self.send_json({"error": "Напишите заметку"}, HTTPStatus.BAD_REQUEST)
            return
        if len(author) > MAX_AUTHOR_CHARS or len(text) > MAX_NOTE_CHARS:
            self.send_json({"error": "Заметка или имя слишком длинные"}, HTTPStatus.BAD_REQUEST)
            return
        if page_id not in PAGE_IDS:
            self.send_json({"error": "Неизвестная страница"}, HTTPStatus.BAD_REQUEST)
            return
        note = {
            "id": uuid.uuid4().hex,
            "pageId": page_id,
            "pageUrl": str(data.get("pageUrl", ""))[:500],
            "author": author,
            "text": text,
            "createdAt": utc_now(),
        }
        with DATA_LOCK:
            store = load_store()
            store["notes"].append(note)
            save_store(store)
        self.send_json({"note": note}, HTTPStatus.CREATED)

    def do_DELETE(self) -> None:
        parsed = urlparse(self.path)
        prefix = "/api/notes/"
        if not parsed.path.startswith(prefix):
            self.send_json({"error": "Маршрут не найден"}, HTTPStatus.NOT_FOUND)
            return
        if not self.write_request_allowed():
            return
        note_id = parsed.path[len(prefix):].strip()
        if not note_id:
            self.send_json({"error": "Не указан ID"}, HTTPStatus.BAD_REQUEST)
            return
        with DATA_LOCK:
            store = load_store()
            before = len(store["notes"])
            store["notes"] = [note for note in store["notes"] if note.get("id") != note_id]
            if len(store["notes"]) == before:
                self.send_json({"error": "Заметка не найдена"}, HTTPStatus.NOT_FOUND)
                return
            save_store(store)
        self.send_json({"ok": True, "deleted": note_id})

    def serve_static(self, requested_path: str) -> None:
        clean_path = unquote(requested_path)
        if clean_path in ("", "/", "/index.html"):
            target = DIST / "index.html"
        elif clean_path.startswith("/assets/"):
            asset_root = (DIST / "assets").resolve()
            target = (DIST / clean_path.removeprefix("/")).resolve()
            try:
                target.relative_to(asset_root)
            except ValueError:
                self.send_error(HTTPStatus.FORBIDDEN)
                return
        elif clean_path.startswith("/outputs/"):
            output_root = (ROOT / "outputs").resolve()
            target = (ROOT / clean_path.removeprefix("/")).resolve()
            try:
                target.relative_to(output_root)
            except ValueError:
                self.send_error(HTTPStatus.FORBIDDEN)
                return
        elif clean_path == "/_AGENTS/CHINESE_SEASONAL_PHILOSOPHY_ATLAS.html":
            target = (ROOT / clean_path.removeprefix("/")).resolve()
        else:
            self.send_error(HTTPStatus.NOT_FOUND)
            return
        self._static_target = target.resolve()
        super().do_GET()

    def translate_path(self, path: str) -> str:
        target = getattr(self, "_static_target", None)
        if target is not None:
            return str(target)
        return super().translate_path(path)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", default=4182, type=int)
    args = parser.parse_args()
    if not (DIST / "index.html").exists():
        raise SystemExit("Сначала соберите React-прототип: npm run build")
    server = ThreadingHTTPServer((args.host, args.port), LookfoodHandler)
    print(f"LOOKFOOD: http://{args.host}:{args.port}")
    print(f"Notes: {DATA_FILE}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
