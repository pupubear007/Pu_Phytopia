# Phytopia on a Mac and on an iPad

Two different things, and they need different amounts of work from you.

## The Mac app: already here

    cd ~/Pu_Phytopia
    git pull
    ./tools/build_mac.sh

That makes `dist/Phytopia.app` and a drag-to-Applications `dist/Phytopia-<version>-arm64.dmg`. The game, three.js
and the assets are inside the app, so it plays with no network. Your worlds live in
`~/Library/Application Support/Phytopia/` and survive a rebuild.

Nothing needs adding when the game grows: the build picks up every `src/*.js`, so the modules added for the
laboratory, the greenhouse and the field work are already in it.

## The iPad, route one: Safari, today, no Apple account

    ./tools/serve_ipad.sh

It prints two addresses. The one with numbers in it, like `http://192.168.1.23:8790`, is the one to type into
Safari on the iPad, with the iPad on the same Wi-Fi as the Mac. Then **Share > Add to Home Screen**: the game
gets its own icon, opens full screen with no Safari chrome, and stays in landscape.

What works: everything. The game already has touch controls, and they appear by themselves on a touch screen:
a thumb stick on the left, look on the right, and the buttons for dig, place, jump, the pack and the settings.

What to know:

- While that server runs, anyone on the same Wi-Fi can open the game. There is no password on it. Stop it
  with Ctrl+C when you are done.
- The iPad has to reach the Mac, so it only plays while the Mac is awake and serving.
- It is not offline. A web page can only keep itself for offline use through a service worker, and Safari
  refuses to register one over plain `http://`. Making that work would mean a certificate for a home address,
  which is more trouble than route two.
- The iPad's worlds are its own. They are kept in its browser storage for that address, so they are not the
  worlds on the Mac, and a home-screen copy may not share them with Safari either.

## The iPad, route two: a real app, with Xcode

This bundles the same files inside an iPad app, so it plays with no Mac and no network, and it can go on the
home screen like anything else. It needs a Mac with Xcode, and an Apple ID. There is no code to write: the
wrapper is in `ios/PhytopiaApp.swift`.

1. `./tools/make_ios_game_folder.sh` — gathers the page, the scripts, the assets and three.js into
   `dist/ios-game/`, and points the page at the copy of three.js inside it.
2. In Xcode: **File > New > Project > iOS > App**. Name it Phytopia, interface SwiftUI, language Swift.
3. Delete the `ContentView.swift` and `PhytopiaApp.swift` that Xcode made, and drag in
   `ios/PhytopiaApp.swift` from this repo.
4. Drag `dist/ios-game` into the project and choose **Create folder references** (the folder turns blue, not
   yellow). Rename it to **Game**. The wrapper looks for a folder called Game inside the app.
5. In the target's **General** tab: iPad only if you like, landscape left and right, Requires full screen.
   `ios/Info.additions.plist` lists the settings that matter.
6. Plug the iPad in, pick it at the top of the Xcode window, and press Run.

Signing, which is the part that costs:

- With a free Apple ID, Xcode signs it for **seven days**. After that the app stops opening and you press Run
  again. For your own use that is often enough.
- An Apple Developer account is **99 US dollars a year** and signs it for a year at a time. That is also what
  TestFlight needs, which is how other people would get it.
- Either way it is your app on your iPad. Nothing is submitted to anyone.

Why the wrapper serves the files through a `phytopia://` scheme rather than opening them as files: the game is
made of ES modules, and a module loaded from a `file://` page is refused as a cross-origin request. Serving
them under one scheme gives the page a single origin and the imports load. That is the only unusual thing in
the 90 lines of Swift.

## What has been checked, and what has not

Checked here: the folder that `make_ios_game_folder.sh` builds boots in a browser the size of an iPad with
touch on, with the bundled three.js and no errors, and the touch controls come up by themselves.

Not checked here: `build_mac.sh` and the Xcode project. Both need a Mac, and this was written on Linux.
