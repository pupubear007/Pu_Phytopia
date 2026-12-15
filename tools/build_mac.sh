#!/usr/bin/env bash
# Build Phytopia.app and a drag-to-Applications .dmg on an Apple Silicon Mac.
#
#   cd ~/Pu_Phytopia && git pull && ./tools/build_mac.sh
#
# Output:  dist/Phytopia.app  and  dist/Phytopia-<version>-arm64.dmg
# Uses only free tools: npm (copies three.js into vendor/ so the game runs offline), a Python venv
# (.venv-build/), PyInstaller, sips/iconutil (the app icon), codesign (ad-hoc, no Apple account) and hdiutil.
#
# Options (environment variables):
#   PYTHON=/path/to/python3   interpreter for the build venv (default: Python 3.14 — python3.14 on PATH,
#                             python.org's /Library/Frameworks/... or Homebrew's /opt/homebrew/bin)
#   CLEAN=1                   delete .venv-build/, build/ and dist/ first
#   SKIP_DMG=1                stop after dist/Phytopia.app
#   SKIP_SELFTEST=1           do not run the bundled app's --self-test
#
# To play in the browser without building:  ./tools/serve.sh
set -Eeuo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

APP_NAME="Phytopia"
VENV="$ROOT/.venv-build"
DIST="$ROOT/dist"
WORK="$ROOT/build/pyinstaller"
SPEC="packaging/phytopia.spec"
STAGE=""

step() { printf '\n\033[1;34m==> %s\033[0m\n' "$*"; }
info() { printf '    %s\n' "$*"; }
warn() { printf '\033[1;33mWARNING:\033[0m %s\n' "$*" >&2; }
die() { printf '\n\033[1;31mERROR:\033[0m %s\n' "$*" >&2; exit 1; }
cleanup() { if [[ -n "$STAGE" && -d "$STAGE" ]]; then rm -rf "$STAGE"; fi; }
on_err() { printf '\n\033[1;31mERROR:\033[0m build failed at line %s: %s\n' "$1" "$2" >&2; \
           printf 'Scroll up for the first error message. Re-run with CLEAN=1 for a fresh build.\n' >&2; }
trap 'on_err "$LINENO" "$BASH_COMMAND"' ERR

# Remove a build folder. On macOS "rm -rf" fails with "Directory not empty" while something
# still uses a file inside (Phytopia running from dist/Phytopia.app, the .dmg still mounted,
# Finder/Spotlight indexing). Retry, then move it aside into _to_delete/ and carry on.
remove_path() {
  local target="$1"
  [[ -e "$target" || -L "$target" ]] || return 0
  local _attempt
  for _attempt in 1 2 3; do
    if rm -rf "$target" 2>/dev/null; then return 0; fi
    sleep 2
  done
  local aside
  aside="$ROOT/_to_delete/$(basename "$target")-$(date +%Y%m%d-%H%M%S)"
  mkdir -p "$ROOT/_to_delete"
  if mv "$target" "$aside" 2>/dev/null; then
    warn "Could not delete $target (still in use? quit Phytopia / eject the Phytopia disk). Moved it to $aside - delete it later."
    return 0
  fi
  die "Cannot remove or move $target. Quit Phytopia (and eject the Phytopia .dmg in Finder), then run this again."
}
trap cleanup EXIT

# ---------------------------------------------------------------- 1. checks
step "Checking this Mac"
[[ "$(uname -s)" == "Darwin" ]] || die "This script only runs on macOS (uname: $(uname -s))."
[[ "$(sysctl -n hw.optional.arm64 2>/dev/null || echo 0)" == "1" ]] || die "Needs an Apple Silicon (M1/M2/M3/M4) Mac."
if [[ "$(uname -m)" != "arm64" ]]; then
  die "This shell runs under Rosetta (x86_64). Use a native Terminal, or run:  arch -arm64 /bin/bash $0"
fi
for tool in hdiutil codesign ditto xattr; do
  command -v "$tool" >/dev/null 2>&1 || die "Missing macOS tool '$tool'."
done
[[ -f "$SPEC" && -f pyproject.toml ]] || die "Run this from the Pu_Phytopia project (missing $SPEC or pyproject.toml)."
info "macOS $(sw_vers -productVersion) on $(uname -m)"

free_gb=$(df -g "$ROOT" | awk 'NR==2 {print $4}')
if [[ -n "$free_gb" && "$free_gb" -lt 1 ]]; then
  die "Only ${free_gb} GB free on this disk. The build needs about 1 GB (venv + app + dmg)."
fi

VERSION="$(sed -nE 's/^version *= *"([^"]+)".*/\1/p' pyproject.toml | head -n 1)"
[[ -n "$VERSION" ]] || die "Could not read version from pyproject.toml."
DMG="$DIST/$APP_NAME-$VERSION-arm64.dmg"
info "Phytopia version $VERSION"

# ---------------------------------------------------------------- 2. python
step "Choosing Python"
WANT_PY="3.14"
# PyInstaller must copy libpython into the .app. python.org and Homebrew Pythons are framework
# builds that have it; conda/Anaconda Pythons are statically linked and do NOT
# ("Python shared library ('libpython3.x.dylib') was not found!").
py_can_bundle() {
  "$1" - <<'PYSHARED' 2>/dev/null
import os, sys, sysconfig
if os.path.isdir(os.path.join(sys.base_prefix, "conda-meta")):
    sys.exit(1)  # conda / Anaconda / miniforge
if sysconfig.get_config_var("PYTHONFRAMEWORK"):
    sys.exit(0)  # python.org or Homebrew framework build
lib = os.path.join(sysconfig.get_config_var("LIBDIR") or "", sysconfig.get_config_var("LDLIBRARY") or "")
sys.exit(0 if sysconfig.get_config_var("Py_ENABLE_SHARED") and os.path.isfile(lib) else 1)
PYSHARED
}
PY="${PYTHON:-}"
if [[ -z "$PY" ]]; then
  # python.org and Homebrew first; a conda python on PATH cannot be bundled.
  # Newest first: 3.14 is preferred, but any 3.10 or newer from python.org or Homebrew works.
  for v in 3.14 3.13 3.12 3.11 3.10; do
    for cand in "/Library/Frameworks/Python.framework/Versions/$v/bin/python$v" \
                "/opt/homebrew/bin/python$v" "/opt/homebrew/opt/python@$v/bin/python$v" \
                "/usr/local/bin/python$v"; do
      if [[ -x "$cand" ]]; then
        if py_can_bundle "$cand"; then PY="$cand"; break 2; fi
        info "skipping $cand (conda/static Python: no libpython for PyInstaller)"
      fi
    done
  done
fi
[[ -n "$PY" && -x "$PY" ]] || die "No usable Python 3.10 or newer found (outside conda). Install Python $WANT_PY with the macOS installer from
       https://www.python.org/downloads/  (or: brew install python@$WANT_PY), then run this again.
       (A conda/Anaconda Python cannot be used: it has no libpython for PyInstaller.)
       To build with another Python anyway: PYTHON=/path/to/python3 $0"
py_can_bundle "$PY" || die "$PY is a conda/Anaconda (or static) Python without libpython$WANT_PY.dylib,
       so PyInstaller cannot put it inside the .app. Run 'conda deactivate', install Python $WANT_PY with
       'brew install python@$WANT_PY' or from https://www.python.org/downloads/, then run this again."

PY_VER="$("$PY" -c 'import sys; print("%d.%d" % sys.version_info[:2])')"
PY_ARCH="$("$PY" -c 'import platform; print(platform.machine())')"
info "$PY  (Python $("$PY" -c 'import platform; print(platform.python_version())'), $PY_ARCH)"
"$PY" -c 'import sys; sys.exit(0 if sys.version_info >= (3, 10) else 1)' \
  || die "Python $PY_VER is too old; Phytopia needs 3.10 or newer (the app is built with $WANT_PY)."
if [[ "$PY_VER" != "$WANT_PY" ]]; then
  info "Building with Python $PY_VER ($WANT_PY is preferred, but $PY_VER works)."
fi
[[ "$PY_ARCH" == "arm64" ]] || die "This Python runs as $PY_ARCH, not arm64. Use an arm64 or universal2 Python (PYTHON=...)."

# ---------------------------------------------------------------- 3. venv
if [[ "${CLEAN:-0}" == "1" ]]; then
  step "CLEAN=1: removing .venv-build/, build/, dist/"
  remove_path "$VENV"
  remove_path "$ROOT/build"
  remove_path "$DIST"
fi
if [[ -x "$VENV/bin/python" ]]; then
  base_of() { "$1" -c 'import os, sys; print(os.path.realpath(sys.base_prefix))' 2>/dev/null || echo none; }
  if [[ "$(base_of "$VENV/bin/python")" != "$(base_of "$PY")" ]]; then
    step "Build venv was made from another Python: recreating it"
    remove_path "$VENV"
  fi
fi
if [[ ! -x "$VENV/bin/python" ]]; then
  step "Creating build venv in .venv-build/"
  "$PY" -m venv "$VENV"
fi

step "Copying three.js into vendor/three/ (so the game runs offline)"
if ! "$ROOT/tools/fetch_three.sh"; then
  warn "Could not copy three.js (is Node.js / npm installed?). The app will load three.js from the internet instead."
fi

step "Making the app icon"
mkdir -p "$ROOT/build"
ICONSET="$ROOT/build/Phytopia.iconset"
if command -v sips >/dev/null 2>&1 && command -v iconutil >/dev/null 2>&1; then
  remove_path "$ICONSET"
  mkdir -p "$ICONSET"
  for sz in 16 32 128 256 512; do
    sips -z "$sz" "$sz" packaging/phytopia_icon.png --out "$ICONSET/icon_${sz}x${sz}.png" >/dev/null
    sips -z $((sz*2)) $((sz*2)) packaging/phytopia_icon.png --out "$ICONSET/icon_${sz}x${sz}@2x.png" >/dev/null
  done
  iconutil -c icns "$ICONSET" -o "$ROOT/build/Phytopia.icns" && info "build/Phytopia.icns" || warn "iconutil failed; the app gets the default icon."
else
  warn "sips/iconutil not found; the app gets the default icon."
fi

step "Installing Phytopia + PyInstaller (first run downloads ~60 MB)"
"$VENV/bin/python" -m pip install --upgrade pip wheel setuptools
"$VENV/bin/python" -m pip install . "pyinstaller>=6.10"

# ---------------------------------------------------------------- 4. app
step "Building $APP_NAME.app with PyInstaller"
remove_path "${DIST:?}/${APP_NAME:?}"
remove_path "${DIST:?}/${APP_NAME:?}.app"
PHYTOPIA_TARGET_ARCH=arm64 "$VENV/bin/python" -m PyInstaller --noconfirm --clean \
  --distpath "$DIST" --workpath "$WORK" "$SPEC"
APP="$DIST/$APP_NAME.app"
BIN="$APP/Contents/MacOS/$APP_NAME"
[[ -x "$BIN" ]] || die "PyInstaller finished but $BIN is missing."
remove_path "${DIST:?}/${APP_NAME:?}"

step "Ad-hoc code signing (no Apple account needed)"
xattr -cr "$APP"
codesign --force --deep --sign - "$APP" || warn "Re-signing failed; keeping PyInstaller's ad-hoc signatures."
codesign --verify --deep --strict "$APP" && info "signature OK (ad-hoc)" || warn "codesign --verify reported problems."

if [[ "${SKIP_SELFTEST:-0}" != "1" ]]; then
  step "Self-test of the bundled app"
  "$BIN" --self-test || die "The bundled app failed its self-test. Logs: ~/Library/Logs/Phytopia/"
fi
APP_SIZE="$(du -sh "$APP" | awk '{print $1}')"
info "$APP  ($APP_SIZE)"

if [[ "${SKIP_DMG:-0}" == "1" ]]; then
  step "Done (SKIP_DMG=1). Open with:  open \"$APP\""
  exit 0
fi

# ---------------------------------------------------------------- 5. dmg
step "Creating $(basename "$DMG")"
STAGE="$(mktemp -d "${TMPDIR:-/tmp}/phytopia-dmg.XXXXXX")"
ditto "$APP" "$STAGE/$APP_NAME.app"
ln -s /Applications "$STAGE/Applications"
rm -f "$DMG"
if ! hdiutil create -volname "$APP_NAME $VERSION" -srcfolder "$STAGE" -fs HFS+ -format UDZO -ov "$DMG"; then
  warn "hdiutil failed once; retrying with an explicit image size"
  size_mb=$(( $(du -sm "$STAGE" | awk '{print $1}') * 13 / 10 + 50 ))
  rm -f "$DMG"
  hdiutil create -volname "$APP_NAME $VERSION" -srcfolder "$STAGE" -fs HFS+ -format UDZO \
    -size "${size_mb}m" -ov "$DMG"
fi
hdiutil verify "$DMG" >/dev/null || die "hdiutil verify failed for $DMG"
DMG_SIZE="$(du -sh "$DMG" | awk '{print $1}')"

step "Done"
cat <<DONE
    App:  $APP  ($APP_SIZE)
    DMG:  $DMG  ($DMG_SIZE)

    Install:   open "$DMG"   then drag Phytopia onto Applications.
    Try now:   open "$APP"
    Browser:   ./tools/serve.sh   plays the same game in the browser, without the app.
    Problems:  run  "$BIN"  in Terminal to see errors; logs are in ~/Library/Logs/Phytopia/
DONE
