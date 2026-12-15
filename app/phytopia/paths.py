"""Where Phytopia's game files are, and where it keeps its logs and saved games."""
from __future__ import annotations

import os
import sys
from pathlib import Path

APP = "Phytopia"
HOME = Path.home()
MAC = sys.platform == "darwin"
SUPPORT_DIR = (HOME / "Library" / "Application Support" / APP) if MAC else (HOME / ".config" / "phytopia")
LOG_DIR = (HOME / "Library" / "Logs" / APP) if MAC else (SUPPORT_DIR / "log")
WEBVIEW_DIR = SUPPORT_DIR / "webview"     # the window's storage: localStorage, where the game keeps its saves

_HERE = Path(__file__).resolve().parent


def _game_root() -> Path:
    """Inside the app the game files sit next to this package (phytopia/game); in a checkout they are the repository itself."""
    env = os.environ.get("PHYTOPIA_ROOT")
    if env:
        return Path(env).expanduser().resolve()
    bundled = _HERE / "game"
    if (bundled / "index.html").is_file():
        return bundled
    return _HERE.parents[1]


GAME = _game_root()
THREE = GAME / "vendor" / "three"         # three.js copied by tools/fetch_three.sh, so the app works offline
