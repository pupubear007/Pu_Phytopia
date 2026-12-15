"""A small web server on this computer only (127.0.0.1) that gives the game's files to the window or a browser.

It serves only the game: index.html, src/*.js, assets/* and the bundled three.js under vendor/three/.
The port stays the same from run to run (8790 unless busy), because the browser keeps the game's saves per address.
"""
from __future__ import annotations

import logging
import mimetypes
import re
import threading
from dataclasses import dataclass
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

from . import paths

log = logging.getLogger("phytopia")

CDN = "https://cdn.jsdelivr.net/npm/three@0.170.0/"
LOCAL = "/vendor/three/"
ALLOWED = (re.compile(r"^index\.html$"), re.compile(r"^src/[\w.-]+\.js$"), re.compile(r"^assets/[\w.-]+$"),
           re.compile(r"^vendor/three/(build|examples/jsm)/[\w./-]+$"))
TYPES = {".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
         ".json": "application/json", ".txt": "text/plain; charset=utf-8", ".wasm": "application/wasm",
         ".glb": "model/gltf-binary", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml"}


def three_is_local() -> bool:
    return (paths.THREE / "build" / "three.module.min.js").is_file() and (paths.THREE / "examples" / "jsm").is_dir()


def page() -> bytes:
    """index.html, pointing at the bundled three.js when there is one so the game also runs offline."""
    html = (paths.GAME / "index.html").read_text(encoding="utf-8")
    if three_is_local():
        html = html.replace(CDN + "build/", LOCAL + "build/").replace(CDN + "examples/jsm/", LOCAL + "examples/jsm/")
    return html.encode("utf-8")


def resolve(url_path: str) -> Path | None:
    rel = unquote(urlsplit(url_path).path).lstrip("/") or "index.html"
    if ".." in rel.split("/") or not any(p.match(rel) for p in ALLOWED):
        return None
    f = (paths.GAME / rel).resolve()
    try:
        f.relative_to(paths.GAME.resolve())
    except ValueError:
        return None
    return f if f.is_file() else None


class Handler(BaseHTTPRequestHandler):
    server_version = "Phytopia"

    def log_message(self, fmt, *args):  # noqa: N802 - quiet unless --verbose
        log.debug("%s %s", self.address_string(), fmt % args)

    def do_GET(self):  # noqa: N802
        self._send(head=False)

    def do_HEAD(self):  # noqa: N802
        self._send(head=True)

    def _send(self, head: bool):
        f = resolve(self.path)
        if f is None:
            self.send_error(404, "Not found")
            return
        try:
            body = page() if f.name == "index.html" and f.parent == paths.GAME.resolve() else f.read_bytes()
        except OSError as e:
            self.send_error(500, str(e))
            return
        self.send_response(200)
        self.send_header("Content-Type", TYPES.get(f.suffix.lower()) or mimetypes.guess_type(f.name)[0] or "application/octet-stream")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        if not head:
            self.wfile.write(body)


@dataclass
class State:
    httpd: ThreadingHTTPServer
    thread: threading.Thread

    @property
    def port(self) -> int:
        return self.httpd.server_address[1]

    @property
    def url(self) -> str:
        return f"http://127.0.0.1:{self.port}"

    def stop(self) -> None:
        self.httpd.shutdown()
        self.httpd.server_close()


def start(port: int = 8790, tries: int = 10) -> State:
    if not (paths.GAME / "index.html").is_file():
        raise SystemExit(f"Phytopia: game files not found in {paths.GAME}")
    last = None
    for p in ([0] if port == 0 else range(port, port + tries)):
        try:
            httpd = ThreadingHTTPServer(("127.0.0.1", p), Handler)
            break
        except OSError as e:
            last = e
    else:
        raise SystemExit(f"Phytopia: ports {port} to {port + tries - 1} are all in use ({last})")
    httpd.daemon_threads = True
    if port and httpd.server_address[1] != port:
        log.warning("port %s was busy, using %s; games saved on %s are kept there", port, httpd.server_address[1], port)
    t = threading.Thread(target=httpd.serve_forever, name="phytopia-http", daemon=True)
    t.start()
    log.info("serving %s from %s (three.js %s)", f"http://127.0.0.1:{httpd.server_address[1]}", paths.GAME,
             "bundled" if three_is_local() else "from the internet")
    return State(httpd, t)
