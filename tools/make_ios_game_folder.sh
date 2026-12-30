#!/usr/bin/env bash
# Gathers everything the iPad app needs into one folder, so it can be dragged into Xcode.
#
#   ./tools/make_ios_game_folder.sh          -> dist/ios-game/
#
# Drag dist/ios-game into the Xcode project and choose "Create folder references" (the folder turns blue),
# then rename it to Game. ios/PhytopiaApp.swift looks for a folder called Game inside the app.
# Run this again after changing the game, and the folder updates in place.
set -Eeuo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT="$ROOT/dist/ios-game"
if [[ ! -f "$ROOT/vendor/three/build/three.module.min.js" ]]; then
  echo "three.js is not here yet: running tools/fetch_three.sh first" >&2
  "$ROOT/tools/fetch_three.sh"
fi
rm -rf "$OUT"
mkdir -p "$OUT/src" "$OUT/assets" "$OUT/vendor/three/build" "$OUT/vendor/three/examples"
cp "$ROOT/index.html" "$OUT/"
[[ -f "$ROOT/manifest.webmanifest" ]] && cp "$ROOT/manifest.webmanifest" "$OUT/"
cp "$ROOT"/src/*.js "$OUT/src/"
cp -R "$ROOT"/assets/. "$OUT/assets/"
cp "$ROOT/vendor/three/build/three.module.min.js" "$OUT/vendor/three/build/"
cp -R "$ROOT/vendor/three/examples/jsm" "$OUT/vendor/three/examples/"
for extra in LICENSE VERSION; do [[ -f "$ROOT/vendor/three/$extra" ]] && cp "$ROOT/vendor/three/$extra" "$OUT/vendor/three/"; done
# the page asks for three.js from the internet unless it is told the copy is here, as the Mac app does
python3 - "$OUT/index.html" <<'PY'
import re, sys, pathlib
p = pathlib.Path(sys.argv[1]); s = p.read_text(encoding="utf-8")
s = s.replace("https://cdn.jsdelivr.net/npm/three@0.170.0/", "./vendor/three/")
p.write_text(s, encoding="utf-8")
print("   three.js in index.html now points at the copy inside the app")
PY
echo "ios game folder: $OUT"
du -sh "$OUT"
