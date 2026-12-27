# Install ScoreFolio for the first time

Start at the public [latest release](https://github.com/doremonbuonrau/ScoreFolio-The-Numerical-Notation-and-Western-Music-Notation-software/releases/latest). No GitHub account is needed.

| Your device | What to choose |
| --- | --- |
| Windows 10/11, Intel or AMD 64-bit | Under **Assets**, download **ScoreFolio-Windows-…-Setup.exe** |
| Android 8 or newer | Under **Assets**, download **ScoreFolio-Android-…apk** |
| iPhone or iPad | Open [ScoreFolio](https://doremonbuonrau.github.io/) in Safari |
| Mac, Linux, Windows ARM, or a computer where native installation is unavailable | Open the [browser app](https://doremonbuonrau.github.io/) |

Use the named release asset. GitHub's **Code → Download ZIP** and **Source code (zip/tar.gz)** are repository archives, not the Windows application. The **ScoreFolio-Web.zip** archive is for HTTPS hosting; double-clicking its index.html is not an installation method.

## Windows

1. Under **Assets** on the latest release page, download **ScoreFolio-Windows-…-Setup.exe**.
2. Open the setup file, review the license and choose **Install**. The default folder is `%LOCALAPPDATA%\Programs\ScoreFolio`; setup installs for your Windows account.
3. Setup checks for **.NET Framework 4.8** (or a compatible newer 4.x version) and **Microsoft Edge WebView2**. Already-installed runtimes are skipped. If one is missing, Microsoft's signed bootstrap installer downloads and installs it. Keep internet access available, and approve the Microsoft .NET administrator prompt if Windows asks. If a restart is required, restart Windows and run the same ScoreFolio setup again.
4. Choose **Open ScoreFolio** on the finish screen, or open it from the Start menu. A desktop shortcut is optional. You should see **My scores**. Choose **Import score** to add a photo/PDF/score file, or **Compose** to make a piece. Check an imported transcription before relying on its playback.

The Windows download is unsigned and may show an unknown-publisher warning. If your device's policy prevents installing it or you cannot approve a required runtime, use the public browser app. Setup itself uses a native installer, so it can check .NET before ScoreFolio starts. It is built with [Inno Setup](https://jrsoftware.org/inno-setup); Microsoft prerequisites retain their own signatures and terms.

The app, sounds and recognition files are bundled. After prerequisites are installed, normal use needs no developer laptop or app server. Your scores are stored separately in `%LOCALAPPDATA%\ScoreFolio\WindowsData`. Updating or uninstalling the program keeps that library and shared Microsoft runtimes. Export backups before moving computers; copying the program folder does not copy your library. To update, close ScoreFolio and run the newer official setup.

The runtime installation, restart and saved-score upgrade/reinstall path has been [verified in an isolated Windows guest](WINDOWS-INSTALL-VERIFICATION.md).

### Portable Windows ZIP

The **ScoreFolio-Windows-…zip** asset remains available. Right-click it → **Extract All**, then open **ScoreFolio.exe** inside the extracted ScoreFolio folder. Keep App, the DLL files and ScoreFolio.exe.config beside it. If a runtime is missing, install it manually from [Microsoft WebView2](https://developer.microsoft.com/en-us/microsoft-edge/webview2/) or [.NET Framework4.8 Runtime](https://dotnet.microsoft.com/en-us/download/dotnet-framework/net48), then reopen ScoreFolio. Choose the Runtime on Microsoft's page.

## Android

1. Download **ScoreFolio-Android-…apk** from **Assets** on the latest release page.
2. Tap the downloaded APK. If prompted, allow your browser or file manager to install that package and follow Android's prompts.
3. Open **ScoreFolio**. The app and recognition assets are bundled in the APK. Grant microphone/camera access when you choose a feature that uses it.
4. To update, install a newer official APK over the existing app. Do not uninstall it first if you want to keep its local library. Official compatible updates retain the same signing identity.

The APK version number can differ from the web/Windows version; the release page identifies the corresponding app build. USB/Bluetooth MIDI availability depends on your device and instrument.

## iPhone and iPad

1. Open [https://doremonbuonrau.github.io/](https://doremonbuonrau.github.io/) in **Safari**.
2. Tap **Share → Add to Home Screen**, then open ScoreFolio from that icon.
3. While connected to the internet, open [offline setup](https://doremonbuonrau.github.io/?setup=offline) and choose **Download for offline use**. Keep the app visible until it reports **Ready without laptop**. Return to the Home Screen icon and check that it opens before relying on offline use.
4. Import your score or open Compose. Tap Play to start audio. Allow microphone access when using recording/note checking.
5. Future updates are in **Settings → Update ScoreFolio → Update now**. The public installation checks the website/GitHub and updates without the author's laptop running.

This is an installable web app; iPhone does not use the Windows ZIP or Android APK. The full browser offline pack is about 136 MiB, so allow space and complete the download before going offline. A previous icon using a 192.168.x.x address belongs to the older laptop installation: export wanted data there, install the public address above, and restore your backups in the public installation.

## Browser on another computer

Open [ScoreFolio](https://doremonbuonrau.github.io/) in a current browser. Use [offline setup](https://doremonbuonrau.github.io/?setup=offline) to keep its app and recognition resources available offline. Browser storage belongs to that browser/profile and website address. Back up important work before clearing browser data or moving computers.

## If it does not start

| What you see | What to check |
| --- | --- |
| No ScoreFolio.exe | Use the setup installer, or extract the complete portable Windows asset; repository/source-code ZIPs are not the application |
| Missing App folder or DLL | Run setup again, or extract the complete portable ZIP and keep its files together |
| WebView2 or .NET error | Run the setup installer to install missing requirements, or use the Microsoft runtime links above |
| Unsupported Windows architecture | This native package is x64; use the browser app on other architectures |
| Android installation blocked | Check the permission for the app that opened the APK and your device's managed-device policy; use the web app if native installation is unavailable |
| iPhone asks for the author's laptop | Install the public HTTPS address above, then transfer wanted backups from the old installation |
| Recognition unavailable offline | Complete the browser's offline download while online and keep the app visible until Ready |
| No sound | Tap Play, check media volume/output, and confirm you are not paused; microphone permission is not needed for listening |

The release's **SHA256SUMS.txt** contains package checksums. See [screenshots](https://github.com/doremonbuonrau/ScoreFolio-The-Numerical-Notation-and-Western-Music-Notation-software/tree/gh-pages/screenshots), [privacy](https://doremonbuonrau.github.io/privacy.html) and the [license](https://github.com/doremonbuonrau/ScoreFolio-The-Numerical-Notation-and-Western-Music-Notation-software/blob/gh-pages/LICENSE). Personal noncommercial use is permitted under that license; commercial use requires the author's prior written authorization.
