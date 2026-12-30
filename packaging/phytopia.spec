# -*- mode: python ; coding: utf-8 -*-
# PyInstaller spec for Phytopia. Build on macOS:  tools/build_mac.sh  -> dist/Phytopia.app (+ .dmg)
import os
import re
import sys
from pathlib import Path

ROOT = Path(SPECPATH).resolve().parent  # noqa: F821
IS_MAC = sys.platform == "darwin"
VERSION = re.search(r'^version\s*=\s*"([^"]+)"', (ROOT / "pyproject.toml").read_text(encoding="utf-8"), re.M).group(1)
GAME = "phytopia/game"   # inside the app the server finds the game here (app/phytopia/paths.py)

# The game itself: the page, its scripts and assets, and three.js (tools/fetch_three.sh) so it runs offline.
datas = [(str(ROOT / "index.html"), GAME)]
if (ROOT / "manifest.webmanifest").is_file():
    datas += [(str(ROOT / "manifest.webmanifest"), GAME)]
if (ROOT / "assets" / "icons").is_dir():
    datas += [(str(f), f"{GAME}/assets/icons") for f in sorted((ROOT / "assets" / "icons").iterdir()) if f.is_file()]
datas += [(str(f), f"{GAME}/src") for f in sorted((ROOT / "src").glob("*.js"))]
datas += [(str(f), f"{GAME}/assets") for f in sorted((ROOT / "assets").iterdir()) if f.is_file()]
THREE = ROOT / "vendor" / "three"
if (THREE / "build" / "three.module.min.js").is_file():
    datas += [(str(THREE / "build" / "three.module.min.js"), f"{GAME}/vendor/three/build")]
    datas += [(str(THREE / "examples" / "jsm"), f"{GAME}/vendor/three/examples/jsm")]
    for extra in ("LICENSE", "VERSION"):
        if (THREE / extra).is_file():
            datas += [(str(THREE / extra), f"{GAME}/vendor/three")]

mods = ["phytopia", "phytopia.app", "phytopia.server", "phytopia.runtime", "phytopia.paths", "webview", "webview.menu"]
hiddenimports = mods + (["webview.platforms.cocoa"] if IS_MAC else [])

a = Analysis(  # noqa: F821
    [str(ROOT / "packaging" / "phytopia_entry.py")],
    pathex=[str(ROOT / "app")],
    datas=datas,
    hiddenimports=hiddenimports,
    excludes=["tkinter", "matplotlib", "numpy", "IPython", "pytest", "_pytest", "PyQt5", "PyQt6", "PySide2", "PySide6"],
    noarchive=False,
)
pyz = PYZ(a.pure)  # noqa: F821
exe = EXE(  # noqa: F821
    pyz, a.scripts, [], exclude_binaries=True, name="Phytopia",
    console=False, upx=False, strip=False, argv_emulation=False,
    target_arch=os.environ.get("PHYTOPIA_TARGET_ARCH", "arm64") if IS_MAC else None,
    codesign_identity=None, entitlements_file=None,
)
coll = COLLECT(exe, a.binaries, a.datas, strip=False, upx=False, name="Phytopia")  # noqa: F821

ICON = ROOT / "build" / "Phytopia.icns"   # made by tools/build_mac.sh when the Mac has iconutil
if IS_MAC:
    app = BUNDLE(  # noqa: F821
        coll,
        name="Phytopia.app",
        icon=str(ICON) if ICON.is_file() else None,
        bundle_identifier="local.phytopia",
        version=VERSION,
        info_plist={
            "CFBundleName": "Phytopia",
            "CFBundleDisplayName": "Phytopia",
            "CFBundleShortVersionString": VERSION,
            "CFBundleVersion": VERSION,
            "LSApplicationCategoryType": "public.app-category.educational-games",
            "NSHighResolutionCapable": True,
            "NSRequiresAquaSystemAppearance": False,
            "LSMinimumSystemVersion": "13.0",
            "NSHumanReadableCopyright": "Local build of Phytopia, a plant disease and plant breeding farm.",
        },
    )
