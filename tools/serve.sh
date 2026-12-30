#!/usr/bin/env bash
# Plays Phytopia from the source in your browser, without building the app (for trying changes).
# Checks the code first, then serves the game on this computer only and opens the browser.
#
#   ./tools/serve.sh               # http://localhost:8790
#   ./tools/serve.sh --port 9000
#   NO_CHECK=1 ./tools/serve.sh    # skip the code check
set -Eeuo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
if [[ "${NO_CHECK:-0}" != "1" ]] && command -v node >/dev/null 2>&1; then
  for f in "$ROOT"/src/*.js; do
    node --input-type=module --check < "$f" || { echo "The code check failed in $f (see above). Fix it, or run with NO_CHECK=1." >&2; exit 1; }
  done
  echo "code check: ok"
fi
PYTHONPATH="$ROOT/app" exec "${PYTHON:-python3}" -m phytopia --serve --open "$@"
