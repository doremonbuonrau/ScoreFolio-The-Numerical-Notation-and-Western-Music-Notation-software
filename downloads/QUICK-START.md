# Install ScoreFolio for the first time

Start at the public [latest release](https://github.com/doremonbuonrau/ScoreFolio-The-Numerical-Notation-and-Western-Music-Notation-software/releases/latest). No GitHub account is needed.

| Your device | What to choose |
| --- | --- |
| Windows 10/11, Intel or AMD 64-bit | Under **Assets**, download **ScoreFolio-Windows-…zip** |
| Android 8 or newer | Under **Assets**, download **ScoreFolio-Android-…apk** |
| iPhone or iPad | Open [ScoreFolio](https://doremonbuonrau.github.io/) in Safari |
| Mac, Linux, Windows ARM, or a computer where native installation is unavailable | Open the [browser app](https://doremonbuonrau.github.io/) |

Use the named release asset. GitHub's **Code → Download ZIP** and **Source code (zip/tar.gz)** are repository archives, not the Windows application. The **ScoreFolio-Web.zip** archive is for HTTPS hosting; double-clicking its index.html is not an installation method.

## Windows

1. Download **ScoreFolio-Windows-…zip** from **Assets** on the release page. Choose a location where your Windows account can save files.
2. Right-click the downloaded ZIP → **Extract All**. Open the extracted **ScoreFolio** folder.
3. Double-click **ScoreFolio.exe**. Run the extracted copy, not the preview inside the ZIP. Keep **App**, the DLL files, **ScoreFolio.exe.config** and the notices beside it.
4. If Windows reports that a runtime is missing, install the required runtime from Microsoft, then reopen ScoreFolio:
   - [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/en-us/microsoft-edge/webview2/): choose the **Evergreen Runtime**, matching your device. Having the Edge browser installed does not replace checking for this runtime.
   - [.NET Framework 4.8 Runtime](https://dotnet.microsoft.com/en-us/download/dotnet-framework/net48), or a compatible newer 4.x runtime. Use the **Runtime**, not the Developer Pack. Recent Windows versions may already include it.
5. You should see **My scores**. Choose **Import score** to add a photo, PDF or supported score file, or open **Compose** to create a piece. After importing, check the transcription and press Play. Microphone access is needed only when using recording or note checking.

The Windows package includes its app, sounds and recognition files. Normal use does not need the author's laptop, a local web server, Node.js, Python or developer SDKs. The Windows download is unsigned and may show an unknown-publisher warning. If your device's policy prevents running unsigned applications, use the public browser app.

Your scores are stored separately in `%LOCALAPPDATA%\ScoreFolio\WindowsData`. Copying the program folder to a different computer does not copy your library. Use ScoreFolio **Backups** and media exports to transfer your work. For updates, close ScoreFolio, extract the newer Windows package and open its executable; retain your backups and avoid deleting the separate data folder.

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
| No ScoreFolio.exe | Download the Windows release asset and extract it; repository/source-code ZIPs do not contain the Windows app |
| Missing App folder or DLL | Extract the complete Windows ZIP again and keep the files together |
| WebView2 or .NET error | Install the Microsoft runtimes linked above, then reopen |
| Unsupported Windows architecture | This native package is x64; use the browser app on other architectures |
| Android installation blocked | Check the permission for the app that opened the APK and your device's managed-device policy; use the web app if native installation is unavailable |
| iPhone asks for the author's laptop | Install the public HTTPS address above, then transfer wanted backups from the old installation |
| Recognition unavailable offline | Complete the browser's offline download while online and keep the app visible until Ready |
| No sound | Tap Play, check media volume/output, and confirm you are not paused; microphone permission is not needed for listening |

The release's **SHA256SUMS.txt** contains package checksums. See [screenshots](https://github.com/doremonbuonrau/ScoreFolio-The-Numerical-Notation-and-Western-Music-Notation-software/tree/gh-pages/screenshots), [privacy](https://doremonbuonrau.github.io/privacy.html) and the [license](https://github.com/doremonbuonrau/ScoreFolio-The-Numerical-Notation-and-Western-Music-Notation-software/blob/gh-pages/LICENSE). Personal noncommercial use is permitted under that license; commercial use requires the author's prior written authorization.
