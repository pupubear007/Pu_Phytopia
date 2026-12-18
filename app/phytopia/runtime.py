"""Logging to ~/Library/Logs/Phytopia/ and the --self-test used by the build script."""
from __future__ import annotations

import logging
import sys
import urllib.request
from logging.handlers import RotatingFileHandler

from . import __version__, paths


def setup_logging(verbose: bool = False) -> None:
    root = logging.getLogger()
    root.setLevel(logging.DEBUG if verbose else logging.INFO)
    fmt = logging.Formatter("%(asctime)s %(levelname)s %(name)s: %(message)s")
    try:
        paths.LOG_DIR.mkdir(parents=True, exist_ok=True)
        h = RotatingFileHandler(paths.LOG_DIR / "phytopia.log", maxBytes=1_000_000, backupCount=3, encoding="utf-8")
        h.setFormatter(fmt)
        root.addHandler(h)
    except OSError:
        pass
    if sys.stderr:
        h = logging.StreamHandler()
        h.setFormatter(fmt)
        root.addHandler(h)


def self_test(require_window: bool = True) -> int:
    """The game files are inside the app, the server answers, three.js is local, and the window library loads."""
    from . import server
    problems, notes = [], []
    checks = [("/", 2_000), ("/src/main.js", 100_000), ("/src/patho.js", 1_000), ("/src/breed.js", 1_000),
              ("/src/careers.js", 1_000), ("/src/screening.js", 1_000), ("/src/fieldtrial.js", 1_000), ("/assets/anims.json", 100), ("/assets/anims.b64.txt", 100)]
    offline = server.three_is_local()
    if offline:
        checks += [("/vendor/three/build/three.module.min.js", 300_000),
                   ("/vendor/three/examples/jsm/loaders/GLTFLoader.js", 10_000),
                   ("/vendor/three/examples/jsm/postprocessing/GTAOPass.js", 5_000)]
    else:
        notes.append("three.js is not bundled, so the game loads it from the internet (run tools/fetch_three.sh)")
    state = server.start(port=0)
    try:
        for url, least in checks:
            try:
                with urllib.request.urlopen(state.url + url, timeout=10) as r:
                    body = r.read()
                if len(body) < least:
                    problems.append(f"{url}: only {len(body)} bytes")
                if url == "/" and offline and b"/vendor/three/" not in body:
                    problems.append("/: the page still points at the internet copy of three.js")
            except Exception as e:  # noqa: BLE001
                problems.append(f"{url}: {e}")
        for bad in ("/../pyproject.toml", "/app/phytopia/server.py", "/.git/config"):
            try:
                with urllib.request.urlopen(state.url + bad, timeout=10):
                    problems.append(f"{bad} should not be served")
            except Exception:  # noqa: BLE001
                pass
    finally:
        state.stop()
    window = "window not checked"
    if require_window:
        try:
            import webview  # noqa: F401
            try:
                from importlib.metadata import version
                window = f"pywebview {version('pywebview')}"
            except Exception:  # noqa: BLE001
                window = "pywebview"
        except Exception as e:  # noqa: BLE001
            problems.append(f"pywebview cannot be imported: {e}")
    if problems:
        print("Phytopia self-test FAILED:\n  " + "\n  ".join(problems))
        return 1
    extra = ("; " + "; ".join(notes)) if notes else ""
    print(f"Phytopia {__version__} self-test OK (game served from {paths.GAME}, "
          f"three.js {'bundled' if offline else 'from the internet'}, {window}){extra}")
    return 0
