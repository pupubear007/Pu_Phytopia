"""Phytopia.

    phytopia                  open the game in its own window
    phytopia --serve          no window: serve the game for a browser (http://localhost:8790)
    phytopia --serve --open   ... and open it in the browser
    phytopia --serve --lan    ... and let an iPad on the same Wi-Fi play it too
    phytopia --browser        open the game in your browser instead of the window
    phytopia --port 9000
    phytopia --self-test      check the bundled app can start (used by tools/build_mac.sh)
"""
from __future__ import annotations

import argparse
import sys

from . import __version__, runtime


def main(argv: list[str] | None = None) -> int:
    argv = list(sys.argv[1:] if argv is None else argv)
    argv = [a for a in argv if not a.startswith("-psn_")]     # Finder's old process-number argument
    if argv[:1] == ["--self-test"]:
        return runtime.self_test()
    ap = argparse.ArgumentParser(prog="phytopia", description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--serve", action="store_true", help="no window; serve the game for a browser")
    ap.add_argument("--open", action="store_true", help="with --serve: also open the browser")
    ap.add_argument("--lan", action="store_true", help="with --serve: also let other devices on this network play it (an iPad on the same Wi-Fi). No password: anyone on that network can open it.")
    ap.add_argument("--browser", action="store_true", help="play in the browser instead of the app window")
    ap.add_argument("--port", type=int, default=8790, help="first port to try (saves belong to the port, so keep it fixed)")
    ap.add_argument("--verbose", action="store_true")
    ap.add_argument("--version", action="version", version=f"Phytopia {__version__}")
    args = ap.parse_args(argv)
    runtime.setup_logging(args.verbose)
    from . import app, server
    if args.serve or args.browser:
        return app.serve_forever(server.start(port=args.port, lan=args.lan), open_browser=args.open or args.browser)
    return app.run(port=args.port)


def run() -> None:
    sys.exit(main())


if __name__ == "__main__":
    run()
