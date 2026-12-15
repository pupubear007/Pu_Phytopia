"""Phytopia: a block-world farm for learning plant diseases and plant breeding, as a Mac app."""
import re
from pathlib import Path

__version__ = "0.1.0"
_toml = Path(__file__).resolve().parents[2] / "pyproject.toml"   # from a checkout, pyproject.toml is the one place the version is written
if _toml.is_file():
    _m = re.search(r'^version\s*=\s*"([^"]+)"', _toml.read_text(encoding="utf-8"), re.M)
    if _m:
        __version__ = _m.group(1)
