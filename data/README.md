<div class="drive-readme">

# Welcome!

Browse or download files without signing in, or connect over WebDAV to open the read-only share in a file manager.

## Steps to connect

Use the full address of this file listing, including `http://` or `https://`. On another device on the same Wi-Fi, use the server’s LAN address (for example, `http://192.168.1.50:3923/`). `localhost` only works on the server itself.

<details>
<summary>Any device · Browser downloads</summary>

1. Open the file listing in your browser. No app or account is needed.
2. Tap a filename to open or download it. To download a whole folder, use the **zip** or **tar** link next to its name.
3. On iPhone or iPad, find downloaded files in **Files → Browse → Downloads** under iCloud Drive or **On My iPhone/iPad**, depending on your browser settings.

</details>

<details>
<summary>Windows · File Explorer</summary>

1. Open PowerShell and install [WinFsp](https://winfsp.dev/) and [rclone](https://rclone.org/install/):

   ```powershell
   winget install --id WinFsp.WinFsp --exact
   winget install --id Rclone.Rclone --exact
   ```

2. Open a new **non-admin** PowerShell window. Run these commands and paste the file listing URL when prompted:

   ```powershell
   $url = Read-Host "Paste the Copyparty URL"
   rclone mount :webdav: W: --webdav-url "$url" --webdav-vendor owncloud --read-only
   ```

3. Open **File Explorer → This PC → W:**. If `W:` is taken, pick an unused drive letter in the command. Press **Ctrl+C** in PowerShell to disconnect.

</details>

<details>
<summary>macOS · Finder</summary>

1. Open **Finder** and press **⌘K** (or choose **Go → Connect to Server**).
2. Paste the full file listing URL and click **Connect**. If prompted, choose **Guest**.
3. Open the share under **Locations** in Finder. Click the eject icon next to it to disconnect.

</details>

<details>
<summary>Windows &amp; macOS · Cyberduck</summary>

1. Install [Cyberduck](https://cyberduck.io/) and click **Open Connection**.
2. Choose **WebDAV (HTTP)** or **WebDAV (HTTPS)** to match the file listing address. For `http://192.168.1.50:3923/`, enter `192.168.1.50` as the server and `3923` as the port.
3. Select **Anonymous Login** and click **Connect**. Drag files from Cyberduck to a local folder to download them.

</details>

<details>
<summary>Linux · GNOME Files or KDE Dolphin</summary>

1. Open your file manager and press **Ctrl+L**.
2. Paste the file listing address with the scheme changed: use `dav://` (HTTP) or `davs://` (HTTPS) in **GNOME Files**; use `webdav://` or `webdavs://` in **Dolphin**. For example, enter `dav://192.168.1.50:3923/` in GNOME Files.
3. Press **Enter** to browse. No username or password is needed.

</details>

<details>
<summary>Linux · rclone mount</summary>

1. Install [rclone](https://rclone.org/install/) and FUSE 3. On Ubuntu or Debian, run `sudo apt install rclone fuse3`. On NixOS, run `nix shell nixpkgs#rclone`.
2. Paste these commands into a terminal, replacing the example address with your file listing URL:

   ```sh
   mkdir -p "$HOME/copyparty"
   rclone mount :webdav: "$HOME/copyparty" \
     --webdav-url http://192.168.1.50:3923/ \
     --webdav-vendor owncloud --read-only
   ```

3. Open `~/copyparty` in your file manager. Press **Ctrl+C** in the terminal to disconnect.

</details>

<details>
<summary>Android · Material Files</summary>

1. Install [Material Files](https://play.google.com/store/apps/details?id=me.zhanghai.android.files) and open **☰ → Add storage… → WebDAV server**.
2. Enter the URL in parts: for `http://192.168.1.50:3923/`, select **HTTP**, set **Hostname** to `192.168.1.50` and **Port** to `3923`, and leave **Path** blank for the root. For an `https://` URL with no port, select **HTTPS** and leave the default port of `443`.
3. Set **Authentication** to **None**, then tap **Connect and add**. The share appears in the side menu.

</details>

<details>
<summary>Android · DAVx⁵ in the system file picker</summary>

1. Install the open-source [DAVx⁵ from F-Droid](https://f-droid.org/packages/at.bitfire.davdroid/) and open **☰ → Tools → WebDAV mounts**.
2. Add a mount named `Copyparty`, paste the full URL, leave the username and password blank, and tap **Mount**.
3. In an app that uses Android’s system file picker, open **Browse**, then the side menu, and choose **Copyparty**. It appears as a remote location in compatible apps.

</details>

<details>
<summary>iOS &amp; iPadOS · VLC, a-Shell, or WebDAV</summary>

**Play audio or video with [VLC](https://www.videolan.org/vlc/download-ios.html) (open source).** In the browser, press and hold a media filename and copy its link. In VLC, tap **Network → Open Network Stream**, paste the file link, and start playback.

**Save any file with [a-Shell](https://apps.apple.com/app/id1473805438) ([source code](https://github.com/holzschu/a-shell)).** Copy a file link from the listing, open a-Shell, and run the following with your file URL:

```sh
cd
curl -fLO 'http://192.168.1.50:3923/sample-text.txt'
```

Open **Files → Browse → On My iPhone/iPad → a-Shell** to find the downloaded file.

**Browse the WebDAV share in an app (optional, proprietary).** In [Documents by Readdle](https://apps.apple.com/app/id364901807), open **My Files → + → Add Cloud Connection → WebDAV Server**. Enter `Copyparty` as the title and paste the full listing URL. Leave **Login** and **Password** blank, tap **Save**, and open the saved connection.

</details>

</div>
