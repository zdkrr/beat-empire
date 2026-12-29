# Beat Empire for Windows

Portable Windows 10/11 x64 GUI executable. Double-click `Beat-Empire-1.6.0-x64.exe`; install Microsoft Edge WebView2 Runtime from https://developer.microsoft.com/microsoft-edge/webview2/ if missing. The application executable is not Authenticode-signed; Windows may initially display SmartScreen warnings. The game content is embedded and works offline; the underlying WebView2 runtime is required.

Save: `%LOCALAPPDATA%\BeatEmpire\save.json`. The executable location may change without losing the save. Android and Windows use the same format, but no cloud synchronization; use Settings → Transfer save to copy the JSON code between devices. The window uses the same SVG/CSS as Android. Local HTTP is served only on a randomized loopback port and secret path, with an atomic native file write. No external servers for gameplay.

Build from Linux or Windows with Go (on Linux: `./windows/build-windows.sh`). It embeds `../src/assets` without bundling the Microsoft WebView2 runtime. Go WebView2 and go-winloader are third-party dependencies; see licenses. The Windows build was cross-compiled; runtime functionality has not been tested on a physical Windows PC.
