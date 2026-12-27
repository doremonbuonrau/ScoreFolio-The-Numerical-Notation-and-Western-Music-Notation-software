# Windows installer verification — 0.4.53

The published **ScoreFolio-Windows-0.4.53-Setup.exe** was tested in an isolated Windows 10 Enterprise LTSC 2019 x64 evaluation guest (build 17763).

| Check | Observed result |
| --- | --- |
| Initial .NET | .NET Framework 4.7.2, Release 461814 in both registry views; required 4.8 absent |
| Initial WebView2 | Absent |
| Missing .NET installation | Microsoft's signed installer downloaded and verified its payload, then returned restart-required code 3010 |
| Restart handling | ScoreFolio Setup stopped with the restart/rerun instruction before app installation; .NET 4.8 Release 528049 was detected afterward |
| Missing WebView2 installation | Microsoft's updater installed runtime 159.0.4402.78; ScoreFolio Setup returned success |
| Installed app files | All 309 files matched their expected sizes and SHA256 hashes |
| First app launch | Created one saved test score with tied notes |
| Upgrade | Reused the installed runtimes and reopened the same score, retaining the tied notes |
| Uninstall | Removed the program while keeping the separate library and shared runtimes |
| Reinstall | Reused the runtimes, verified all 309 files again, and reopened the same score with its tied notes intact |

Installer SHA256: `da7e1aa8d1a97749ca42f2dc3edbd25cf626fe074fd20223ca3c741063c8e491`.

The guest used an Administrator account. The run resumed after a VM interruption during the first .NET attempt. Test reporting also resumed after a log-file sharing conflict following a successful uninstall. Original installer logs and native app reports were checked before recording the final result. This test did not exercise a physical second PC, a standard account's interactive elevation prompt, or hardware instruments.

No application binary, recognition model or music rule changed as a result of this verification. The Windows installer and portable ZIP, Android APK and iPhone/browser app remain the existing 0.4.53 release set (Android 0.3.52). The personal noncommercial license is unchanged.

See the [setup guide](QUICK-START.md) and [latest downloads](https://github.com/doremonbuonrau/ScoreFolio-The-Numerical-Notation-and-Western-Music-Notation-software/releases/latest). If Windows requests a restart while installing .NET, restart and run the same ScoreFolio setup file again.
