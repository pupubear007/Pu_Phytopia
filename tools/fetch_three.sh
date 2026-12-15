#!/usr/bin/env bash
# Copy three.js 0.170.0 (the version index.html asks for) into vendor/three/, so the app and serve.sh work offline.
# Uses npm to download the official package; keeps only build/three.module.min.js and examples/jsm/.
#
#   ./tools/fetch_three.sh          # does nothing if vendor/three/ already has 0.170.0
#   FORCE=1 ./tools/fetch_three.sh  # download again
set -Eeuo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VER="0.170.0"
DEST="$ROOT/vendor/three"
if [[ "${FORCE:-0}" != "1" && -f "$DEST/build/three.module.min.js" && "$(cat "$DEST/VERSION" 2>/dev/null)" == "$VER" ]]; then
  echo "    three.js $VER already in vendor/three/"
  exit 0
fi
command -v npm >/dev/null 2>&1 || { echo "npm not found: install Node.js from https://nodejs.org/ (or: brew install node)" >&2; exit 1; }
TMP="$ROOT/vendor/.download"
rm -rf "$TMP" && mkdir -p "$TMP"
( cd "$TMP" && npm pack "three@$VER" --ignore-scripts --silent >/dev/null )
mkdir -p "$TMP/x" && tar -xzf "$TMP/three-$VER.tgz" -C "$TMP/x"
[[ -f "$TMP/x/package/build/three.module.min.js" && -d "$TMP/x/package/examples/jsm" ]] || { echo "the downloaded package looks wrong" >&2; exit 1; }
rm -rf "$DEST" && mkdir -p "$DEST/build" "$DEST/examples"
cp "$TMP/x/package/build/three.module.min.js" "$DEST/build/"
cp -R "$TMP/x/package/examples/jsm" "$DEST/examples/"
cp "$TMP/x/package/LICENSE" "$DEST/" 2>/dev/null || true
echo "$VER" > "$DEST/VERSION"
rm -rf "$TMP"
echo "    three.js $VER copied to vendor/three/ ($(du -sh "$DEST" | awk '{print $1}'))"
