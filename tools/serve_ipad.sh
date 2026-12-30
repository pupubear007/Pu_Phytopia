#!/usr/bin/env bash
# Serves Phytopia so an iPad on the same Wi-Fi can play it.
#
#   ./tools/serve_ipad.sh
#
# It prints two addresses. The second one, the one with numbers in it, is the one to type into Safari
# on the iPad. Then Share > Add to Home Screen puts it on the home screen with its own icon, full screen
# and in landscape, which is as close to an app as Safari gets.
#
# While this is running, anything on the same network can open the game: there is no password on it.
# Stop it with Ctrl+C when you are done. The iPad keeps its own saved worlds, in Safari's storage for
# that address, so they are not the same worlds as the ones on the Mac.
set -Eeuo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
if [[ "${NO_CHECK:-0}" != "1" ]] && command -v node >/dev/null 2>&1; then
  for f in "$ROOT"/src/*.js; do
    node --input-type=module --check < "$f" || { echo "The code check failed in $f (see above). Fix it, or run with NO_CHECK=1." >&2; exit 1; }
  done
  echo "code check: ok"
fi
PYTHONPATH="$ROOT/app" exec "${PYTHON:-python3}" -m phytopia --serve --lan "$@"
