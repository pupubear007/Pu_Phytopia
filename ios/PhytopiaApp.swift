//  PhytopiaApp.swift — Phytopia as an iPad app.
//
//  The game is the same web page the Mac app runs; this wrapper shows it in a WKWebView with the files
//  inside the app, so it plays with no network at all.
//
//  Why a scheme handler and not loadFileURL: the game is made of ES modules (import ... from './patho.js'),
//  and a module loaded from a file:// page is refused as a cross-origin request. Serving the same files
//  through a custom scheme gives the page one origin, and the imports load.
//
//  This file has not been compiled here, because that needs Xcode on a Mac. See ../docs/ipad.md for the
//  six steps that turn it into an app on the iPad.

import SwiftUI
import WebKit

// MARK: - serving the bundled game

/// Hands the files in the app's Game folder to the web view under phytopia://game/...
final class GameSchemeHandler: NSObject, WKURLSchemeHandler {
    static let scheme = "phytopia"
    private let root: URL

    init(root: URL) { self.root = root }

    private static let types: [String: String] = [
        "html": "text/html; charset=utf-8", "js": "text/javascript; charset=utf-8",
        "mjs": "text/javascript; charset=utf-8", "json": "application/json",
        "webmanifest": "application/manifest+json", "png": "image/png", "jpg": "image/jpeg",
        "svg": "image/svg+xml", "glb": "model/gltf-binary", "txt": "text/plain; charset=utf-8",
    ]

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url else { task.didFailWithError(URLError(.badURL)); return }
        var path = url.path
        if path.isEmpty || path == "/" { path = "/index.html" }
        // Keep the request inside the Game folder: no "..", no absolute escape.
        let wanted = root.appendingPathComponent(path).standardizedFileURL
        guard wanted.path.hasPrefix(root.standardizedFileURL.path),
              let data = try? Data(contentsOf: wanted) else {
            task.didFailWithError(URLError(.fileDoesNotExist)); return
        }
        let type = Self.types[wanted.pathExtension.lowercased()] ?? "application/octet-stream"
        let response = HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1",
                                       headerFields: ["Content-Type": type, "Content-Length": "\(data.count)"])!
        task.didReceive(response)
        task.didReceive(data)
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}
}

// MARK: - the view

struct GameView: UIViewRepresentable {
    func makeUIView(context: Context) -> WKWebView {
        // Game/ is a folder reference (blue in Xcode), so its layout is kept inside the app.
        let root = Bundle.main.url(forResource: "Game", withExtension: nil)!
        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(GameSchemeHandler(root: root), forURLScheme: GameSchemeHandler.scheme)
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []
        config.defaultWebpagePreferences.allowsContentJavaScript = true

        let web = WKWebView(frame: .zero, configuration: config)
        web.isOpaque = false
        web.backgroundColor = UIColor(red: 0.055, green: 0.039, blue: 0.024, alpha: 1)  // #0e0a06
        web.scrollView.isScrollEnabled = false          // the game handles its own dragging
        web.scrollView.bounces = false
        web.scrollView.contentInsetAdjustmentBehavior = .never
        if #available(iOS 16.4, *) { web.isInspectable = true }   // Safari on the Mac can inspect it
        web.load(URLRequest(url: URL(string: "\(GameSchemeHandler.scheme)://game/index.html")!))
        return web
    }

    func updateUIView(_ web: WKWebView, context: Context) {}
}

@main
struct PhytopiaApp: App {
    var body: some Scene {
        WindowGroup {
            GameView()
                .ignoresSafeArea()
                .statusBarHidden()
                .persistentSystemOverlays(.hidden)      // no home indicator over the controls
        }
    }
}
