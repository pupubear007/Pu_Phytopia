#!/bin/bash
# Start Phytopia on this Mac: checks the code, starts a small local web server and opens the game in your browser.
# The game is plain HTML and JavaScript, so there is nothing to compile. A local server is needed because browsers
# don't load JavaScript modules from a file:// address. Stop the server with Control-C.
set -e
cd "$(dirname "$0")/.."
if command -v node >/dev/null 2>&1; then node --check src/main.js && node --check src/patho.js && echo "code check: ok"; fi
PORT=${PORT:-8123}
URL="http://localhost:$PORT/"
echo "Phytopia is at $URL (Control-C stops it)"
(sleep 1; open "$URL") &
python3 -m http.server "$PORT" --bind 127.0.0.1
