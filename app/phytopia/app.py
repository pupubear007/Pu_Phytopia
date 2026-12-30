"""The app window: the game page from the local server, shown in a native window (WKWebView on macOS)."""
from __future__ import annotations

import logging
import time
import webbrowser

from . import paths, server

log = logging.getLogger("phytopia")
TITLE = "Phytopia"


def run(port: int = 8790) -> int:
    state = server.start(port=port)
    try:
        import webview
    except Exception:  # noqa: BLE001
        log.exception("no window library; opening the browser instead")
        return serve_forever(state, open_browser=True)
    try:
        settings = getattr(webview, "settings", None)
        if isinstance(settings, dict):   # lets Export map in the game save its .zip to Downloads
            settings["ALLOW_DOWNLOADS"] = True
        webview.create_window(TITLE, state.url, width=1320, height=880, min_size=(640, 480), background_color="#10140f",
                              text_select=True)   # text in the game's boxes stays selectable and copyable
        kwargs = {}
        try:   # a menu entry to play in the browser, where mouse look (pointer lock) always works
            from webview.menu import Menu, MenuAction
            kwargs["menu"] = [Menu("Play", [MenuAction("Open in Browser", lambda: webbrowser.open(browser_url(state)))])]
        except Exception:  # noqa: BLE001
            log.info("this pywebview has no menus")
        paths.WEBVIEW_DIR.mkdir(parents=True, exist_ok=True)
        try:   # private_mode=False keeps localStorage, which is where the game saves
            webview.start(private_mode=False, storage_path=str(paths.WEBVIEW_DIR), **kwargs)
        except TypeError:
            webview.start(private_mode=False, **kwargs)
    finally:
        state.stop()
    return 0


def browser_url(state: server.State) -> str:
    """The browser keeps saves per address, so the browser always gets the same one."""
    return state.url.replace("127.0.0.1", "localhost")


def serve_forever(state: server.State, open_browser: bool = False) -> int:
    url = browser_url(state)
    print(f"Phytopia:  {url}")
    lan = getattr(state, "lan_url", None)
    if lan:
        print(f"On this network:  {lan}")
        print("    Open that on the iPad's Safari, on the same Wi-Fi, then Share > Add to Home Screen to")
        print("    play it full screen. Anyone on this network can open it, so stop the server when you are done.")
    print("Ctrl+C to stop.", flush=True)
    if open_browser:
        webbrowser.open(url)
    try:
        while True:
            time.sleep(3600)
    except KeyboardInterrupt:
        pass
    finally:
        state.stop()
    return 0
