# ScoreFolio - The Numerical Notation and Western Music Notation software

**Read, recognize, compose and practise music with Jianpu and Western notation.**

ScoreFolio brings a score library, offline recognition, a composer, instrument tools and music/video playback into one app. It supports English, Vietnamese and Simplified Chinese.

[**Open ScoreFolio on iPhone or in your browser**](https://doremonbuonrau.github.io/) · [**All downloads**](https://github.com/doremonbuonrau/ScoreFolio-The-Numerical-Notation-and-Western-Music-Notation-software/releases/latest)

## First time installing?

Read the [step-by-step download and setup guide](https://github.com/doremonbuonrau/ScoreFolio-The-Numerical-Notation-and-Western-Music-Notation-software/blob/gh-pages/downloads/QUICK-START.md). Windows users can download **ScoreFolio-Windows-…-Setup.exe** and follow the installer. It checks for WebView2 and .NET Framework and installs only missing runtimes using Microsoft installers. The portable ZIP remains available. iPhone/iPad users install the public website from Safari.

## Release 0.4.53

Windows installer verification now covers a real isolated guest starting with .NET 4.8 and WebView2 absent: Microsoft runtime installation, the .NET restart/rerun flow, all 309 installed-file hashes, and saved-score retention after upgrade and uninstall/reinstall passed. The applications are unchanged. Read the [test environment and results](downloads/WINDOWS-INSTALL-VERIFICATION.md).

The recommended Windows setup installer checks for .NET Framework 4.8 or a compatible newer version and Microsoft Edge WebView2. Existing runtimes are reused. Microsoft-signed bootstrap installers handle missing runtimes; internet access is needed in that case, and Windows may ask for administrator permission for .NET. If a restart is required, restart Windows and run setup again. ScoreFolio installs for your account, adds a Start menu entry and offers an optional desktop shortcut. Updates and uninstall retain your separate score library and shared Microsoft runtimes. Windows update checking now offers the installer, while older app versions can still download the portable ZIP.

The D.S. return confirmation now shows the original score directly in the review panel. Switch pages, zoom in, and tap a highlighted bar or choose its number before confirming. Use **Show D.S. location** and **Show selected return** to compare both positions. Digital scores without an attached page show a selectable transcription preview. The choice is saved without rescanning; closing and reopening an unfinished import keeps the original available. The confirm button stays visible while the page scrolls.

Choose **Settings → Update ScoreFolio → Update now**. Progress stays in the same panel, then the app reopens automatically on the same screen. Saved scores remain on the device. Unchanged offline files are reused and verified before the new version activates. Failed or cancelled preparation keeps the current app available for retry. No developer laptop or additional offline setup page is needed. Older update links also finish automatically.

## Reliable public release checks

Update checking now uses a published release feed on ScoreFolio’s HTTPS website, then an independent raw-file mirror and the GitHub API as fallbacks. Each request has a timeout. The feed lists only verified public releases and keeps installer links restricted to this repository. Web updating remains available if all release checks fail. No GitHub account or laptop is needed. Existing score confirmation, saved correction history and offline recognition remain included.

## Transcription confirmation

Imported scores now have **Confirm transcription is correct** in **Correct the score**. An unchanged transcription is recorded as **Correct as imported**. Saved edits retain before-and-after correction history, and later edits require a new confirmation. Source copies and confirmations travel with project backups. An optional verified-example ZIP includes the checked transcription, corrections and original source for future training. Nothing is uploaded or trained automatically. Existing recognition rules and models remain unchanged.

Browse [downloads](downloads/), [screenshots](screenshots/) or the [documentation](docs/).

## Confirm a transcription

1. Import a score and check its transcription against the original.
2. Open **Correct the score** in the original-image tools or score settings.
3. Choose **Confirm transcription is correct**. Unchanged imports show **Correct as imported**; saved corrections show **Corrected and confirmed**.
4. Use **Export verified example**, then **Save example to device** to keep a training example. Regular project backups include confirmation and correction history too.

Confirmation applies to the instrument part currently shown. Unsaved edits are saved when confirming. Existing imports whose original OCR baseline was not recorded show **Transcription confirmed**. Their earlier edit history cannot be reconstructed. A source copy stays with each example even if the visible original is removed; deleting the score removes its local examples. Keep backups before clearing application data.

## Storage and export reliability

This release preserves tempo, trill, grace-note and repeat instructions during piano-roll edits. It corrects backup recovery after time-signature changes, failed-save reporting, MusicXML tempo markup, MIDI time-signature changes and export selection. Library file browsing and deletion read less data, backup encoding uses bounded batches, and piano-roll redraws reuse unchanged calculations.

When a shorter time signature would leave an instrument track beyond the melody, silent measures retain that track ending. Existing affected backups can also be restored. Windows and iPhone/browser are version 0.4.53. Android package 0.3.52 (code 55) contains the same app. Use Settings → Update ScoreFolio on the public iPhone app.

The existing personal noncommercial license and third-party notices accompany all packages. Windows remains unsigned. Physical-device audio and MIDI checks remain necessary for each intended device.

## Choose your version

| Device | Get ScoreFolio | Current version |
| --- | --- | --- |
| Windows PC, recommended | [Windows setup installer](https://github.com/doremonbuonrau/ScoreFolio-The-Numerical-Notation-and-Western-Music-Notation-software/releases/download/v0.4.53/ScoreFolio-Windows-0.4.53-Setup.exe) | 0.4.53 |
| Windows PC, portable ZIP | [Windows ZIP](https://github.com/doremonbuonrau/ScoreFolio-The-Numerical-Notation-and-Western-Music-Notation-software/releases/download/v0.4.53/ScoreFolio-Windows-0.4.53.zip) | 0.4.53 |
| Android | [Android APK](https://github.com/doremonbuonrau/ScoreFolio-The-Numerical-Notation-and-Western-Music-Notation-software/releases/download/v0.4.53/ScoreFolio-Android-0.3.52.apk) | 0.3.52 |
| iPhone / iPad | [Install the web app using Safari](https://doremonbuonrau.github.io/) | Latest published web build |
| Browser | [Open the web app](https://doremonbuonrau.github.io/) | Latest published web build |

The iPhone version is an installable web app (PWA). It requires no App Store account or weekly signing. The public website and its updates work while the developer's laptop is switched off.

## Your files and older iPhone installations

Your files supports selecting several files, deleting the selection and swiping a row to reveal Delete. Deleting an original removes linked page images while retaining recognized notes. Local transcription examples retain a source copy until the score is deleted. Deleted files cannot be recovered here.

If your Home Screen app still opens a 192.168.x.x address, it is the old laptop-hosted installation. Open https://doremonbuonrau.github.io/ in Safari and add that public site to your Home Screen. Export important scores and recordings from the old installation first, then import them into the public installation. The libraries belong to separate addresses. The latest update dialog also offers the public update route from local addresses. GitHub release checks need internet access, but the public app does not need your laptop.

## Readable rhythm labels

Duration buttons reserve separate space for the music symbol and its label, preventing clipped note-length names. Modifier labels such as Flat, Natural and Sharp keep visible padding above the bottom border. The compact landscape number keyboard keeps its complete controls and arrows in view.

## Composer heading and device updates

The update dialog offers downloads for your device. iPhone shows its web update without Windows or Android installers. Your files places Select and Filter below Search. Keyboard mode keeps the octave selector beside Song settings. Generated Jianpu groups key and meter together with tempo below and author on the right. In Composer, tap the score title to rename it, then press Enter or leave the field. Save the composition to retain the title. The author field is saved with the project.

## Latest improvements

Windows 0.4.53 and Android 0.3.52 share the updated iPhone/browser app. Composer and playback preserve 30–300 BPM, including saved preferences and synchronized-video backups. Fresh playback retains the count-in, while selecting a note or resuming continues immediately. Restored instrument parts keep their page references and recognition review versions.

Offline verification now checks actual bytes and repairs corrupted resources. Up to three missing resources download together. Time signature changes update the fixed heading without rebuilding the complete score, and backup attachment encoding uses fewer simultaneous copies. All packages include the personal noncommercial LICENSE. Commercial use requires the author's prior written authorization.

Recognition models and music rules are unchanged. Tiny or unclear source notation may still need manual review. This release passes 285 unit tests and cross-platform update fallback, confirmation, correction-history, backup and storage-recovery checks in iPhone, Android and PC browser profiles. Recognition resources remain byte-identical. Production OCR reference checks pass; recognition time depends on the device and workload. Physical phones, microphones and MIDI instruments were not retested.

## Check for updates

Open **Settings → Update ScoreFolio** to check the latest public release through the website feed. The raw-file mirror and GitHub API are fallbacks. Download the Windows ZIP or Android APK from that panel. In the iPhone/browser app, choose **Update now** to prepare and apply the update in that panel, then reopen automatically at the same address with your local library. GitHub checking requires an internet connection; if it is unavailable, **View release** opens the public downloads page.

## Install

### iPhone and iPad

1. Open [ScoreFolio](https://doremonbuonrau.github.io/) in Safari.
2. Open Safari's Share menu and choose **Add to Home Screen**.
3. Launch ScoreFolio from its Home Screen icon.
4. Open [offline setup](https://doremonbuonrau.github.io/?setup=offline) and choose **Download for offline use**. Wait until it reports that the app is ready.

The complete offline package is approximately 136 MiB. Download it over a suitable internet connection before practising away from Wi-Fi. Initial installation and future updates need internet access. Recognition runs on the device after the required files have downloaded.

### Windows

1. Download **ScoreFolio-Windows-…-Setup.exe** from the latest [Release Assets](https://github.com/doremonbuonrau/ScoreFolio-The-Numerical-Notation-and-Western-Music-Notation-software/releases/latest).
2. Run setup, review the license, then choose **Install**. It checks the required runtimes and installs only what is missing. Complete any Microsoft permission/restart request.
3. Open ScoreFolio from the finish screen or Start menu. By default, program files go in your account's `%LOCALAPPDATA%\Programs\ScoreFolio` folder.

The installer is for Windows10/11 x64 and is unsigned. It bundles the app and recognition assets. Internet is needed if a Microsoft runtime must be installed, and for future update checks. Your work stays separately in `%LOCALAPPDATA%\ScoreFolio\WindowsData`; uninstalling the program keeps that library.

The **Windows ZIP** is the portable alternative. Extract all files, then open `ScoreFolio.exe`. Keep its App folder and DLLs together; install missing runtimes manually if using the ZIP. The [quick start](https://github.com/doremonbuonrau/ScoreFolio-The-Numerical-Notation-and-Western-Music-Notation-software/blob/gh-pages/downloads/QUICK-START.md) includes official runtime links and troubleshooting.

### Android

1. Download the APK from [Releases](https://github.com/doremonbuonrau/ScoreFolio-The-Numerical-Notation-and-Western-Music-Notation-software/releases/latest).
2. Open it and follow Android's installation prompts. Android may ask you to allow installation from your browser or file manager.
3. Open ScoreFolio after installation.

Updates use the original Android signing identity so compatible versions can update the existing installation. Keep backups of important work.

## A quick visual tour

These screenshots use demo content from the public web app. Layouts adapt to your screen size.

### 1. Start in My scores

Use **Import score** to add a document or **New score** to compose. Each saved score offers **Combined**, **Practice** and **Compose**. **Backups** helps move scores between devices.

![My scores library with import, search and practice controls](screenshots/library.png)

### 2. Read and follow the score

Choose Jianpu, Western or Both views in the top toolbar. Adjust the reading layout and zoom, then use the playback controls below the score.

![Score viewer with notation and playback controls](screenshots/score-viewer.png)

### 3. Enter and edit notes

Choose **Notation & keyboard** in the Composer dropdown. Use the single labeled note-length row (Breve through 128th notes), enter pitches on the keyboard, and use **Song settings** for the key, tempo, meter and clef. The labeled **Octave** selector sits beside Song settings. Ornamented rows grow to keep Jianpu notes readable.

![Composer with piano input and musical symbols](screenshots/composer.png)

### 4. Arrange tracks in the piano roll

Choose **Tracks & piano roll** from the same dropdown. Use **Add instrument track**, select the drawing length and octave range, then tap the grid to add notes. Drag notes to move them and drag their right edge to resize them.

![Piano roll with track selection and compact drawing tools](screenshots/piano-roll.png)

## What you can do

### Organize and read scores

- Keep scores in collections, search your library and mark favourites.
- Import photographs, PDFs, MusicXML and compressed MusicXML (`.mxl`).
- Switch between Jianpu, Western notation and Both views.
- Read vertically or continuously, rotate the workspace, and adjust zoom and notation sizes.
- Follow the playback tracker and see the current note, key, tempo and playback time.
- Select an instrument part in **Melody** settings for supported multi-part scores and choose which parts are audible.

### Recognize music offline

ScoreFolio includes on-device recognition with special handling for Jianpu octave dots, grace notes, dizi techniques, tempo and meter changes, repeat signs, numbered endings and return directions such as D.S. and segno.

Recognition produces an editable transcription. Check it against the original, particularly for dense ornaments, faint octave dots, overlapping instrument lines and unusual repeat directions. Smaller or blurred source images can leave uncertain notes. Use MusicXML when you already have an accurate digital score.

### Compose and arrange

- Enter notes with a piano keyboard, numbered input or the symbol keyboard.
- Change key, clef, tempo, meter, note lengths, rests, ties and musical symbols.
- Use Undo and Redo while editing.
- Switch between **Notation & keyboard** and **Tracks & piano roll** from the Composer dropdown.
- Add instrument tracks, draw and edit notes in the piano roll, and control track sound, volume, mute and solo.
- Capture supported USB or Bluetooth MIDI input into a score.

MIDI connections and permissions depend on the instrument, operating system and browser. Hardware support varies between the native apps and the iPhone web app.

### Listen and practise

- Play the score with count-in beats, a visible countdown, metronome and adjustable tempo.
- Practise using microphone pitch and timing feedback, with configurable correct/incorrect note colours.
- Record a take, use **Rest** and **Resume** to continue the same take, then finish, replay or delete it.
- Use tuning tools, fingering guidance and technique examples, including recorded dizi demonstrations.

Use headphones during microphone practice so the microphone can hear your instrument clearly. Feedback is an estimate and works best with a single clear melodic instrument. Background playback, recording and device connections remain subject to the operating system's restrictions.

### Music and video

Import supported audio and video files, organize them in the media library, change playback speed, and use mini-player or cinema views. Scores can also use backing audio or video. Available codecs depend on the device. Website downloads work when the source permits direct downloading.

## Export and move your work

Supported score exports include **PDF, PNG, JPEG, MusicXML, MIDI and ScoreFolio project backups** (`.reed.json`). Multi-page image exports may be packaged as a ZIP.

- Choose **My scores** to save an exported score copy inside ScoreFolio.
- For recordings, choose **Music & video** to add audio to the media library.
- Choose **Save to device** to use the device's save picker, share sheet or browser Downloads.
- Earlier exports for a score can be recovered from **Export → Previous exports**.

MIDI contains musical note information. Export recordings when you need an audio file.

## Your library and privacy

Scores, originals, recordings, imported media and preferences are stored locally on the device or in browser storage. Normal recognition uses the bundled on-device models and does not upload your score pages to an online AI service. This public repository contains application assets and release downloads, with personal libraries and signing keys excluded.

There is no automatic cross-device library synchronization. Native applications and different website addresses can have separate libraries. Use project backups to move scores, and export/import standalone recordings and media separately.

**Moving from an older laptop-hosted installation?** Your old library stays at its old address. Back it up there and import the backups into this public installation. Clearing browser data or uninstalling an app can remove local work.

See the app's [privacy information](https://doremonbuonrau.github.io/privacy.html) for more detail.

## Update

- **iPhone / browser:** connect to the internet and use **Update ScoreFolio** in Settings. Allow the update to finish before reopening the app.
- **Windows:** close ScoreFolio, download the latest ZIP and replace the application files. Keep the separately stored app data and your backups.
- **Android:** install the latest compatible APK over the existing installation.

Check the [latest release](https://github.com/doremonbuonrau/ScoreFolio-The-Numerical-Notation-and-Western-Music-Notation-software/releases/latest) for packages and notes. SHA-256 checksums are included with the release downloads.

## Support and acknowledgements

For a problem report, include the app version, device/OS, steps to reproduce and a screenshot when useful. Remove private information from anything you post publicly. Recognition corrections are easier to verify with a clear source excerpt and a description of the expected notes or playback order.

Bundled components, recognition models and sample recordings retain their respective notices. See [third-party notices](https://doremonbuonrau.github.io/licenses/third-party.txt), [recognition credits](https://doremonbuonrau.github.io/licenses/README.txt) and the notices included with the application.

## More views

### Continuous reading
Follow a single flowing line while the current key and meter remain visible.

![Continuous score view](screenshots/continuous.png)

### Practice mode
Select Practice to use guided playing and recording controls.

![Practice mode](screenshots/practice.png)

### Jianpu notation
Read the original numbered-notation format, including octave dots and rhythm marks. This demo illustrates the Jianpu view, not a scanned source photograph.

![Jianpu numbered notation](screenshots/jianpu.png)

### Tuning options
Choose your instrument and explore tuning and fingering tools.

![Tuning and instrument options](screenshots/tuning.png)

## License and commercial permission

ScoreFolio original material is offered under the [ScoreFolio Personal Noncommercial License](LICENSE). Personal noncommercial use and free sharing of unmodified official copies are permitted. **Every commercial use requires the author’s prior written authorization. Contacting the author alone is not permission.** There are no implied commercial exceptions for trials, education, charities, incidental use or cost recovery. Contact [the author](https://github.com/doremonbuonrau) before any commercial use. Third-party components retain their own licenses and notices; mandatory legal rights and prior grants remain unaffected. This is not an open-source license.
