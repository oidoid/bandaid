# <img src="icon.svg" alt="" width="32" height="32"> bandaid

[![Sponsor oidoid](https://img.shields.io/badge/Sponsor-oidoid-ea4aaa?logo=githubsponsors)](https://github.com/sponsors/oidoid)

A Chromium extension that makes the next and previous media keys work on `*.bandcamp.com`, and starts albums at track 1.

## Limits

- The few artists who use their own domain instead, eg `music.example.com`, aren't covered. That would take access to every site.
- Keys skip within one album or player, not from one embedded player to the next.

## Install

bandaid isn't in the Chrome Web Store, so you install it from a folder.

1. [Download bandaid](https://github.com/oidoid/bandaid/archive/refs/heads/main.zip) and unzip it somewhere you'll keep it. The extension stops working if the folder moves or is deleted.
2. Open `chrome://extensions` and turn on Developer Mode in the top right.
3. Pick Load Unpacked and pick the unzipped folder, the one with `manifest.json` in it.
4. Reload any open Bandcamp pages, play something, and press next.

It doesn't update itself. To update, download it again, replace the folder's files, and press bandaid's reload button in `chrome://extensions`.

bandaid is free. If it helps you, consider [sponsoring oidoid](https://github.com/sponsors/oidoid).

## Copyright and License

© oidoid.

### AGPL-3.0-only

This program is free software: you can redistribute it and/or modify it under
the terms of the GNU Affero General Public License as published by the Free
Software Foundation, either version 3 of the License, or (at your option) any
later version.

This program is distributed in the hope that it will be useful, but WITHOUT ANY
WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A
PARTICULAR PURPOSE. See the GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License along
with this program. If not, see <https://www.gnu.org/licenses/>.

```
╭>°╮┬┌─╮╭─╮┬┌─╮
╰──╯┴└─╯╰─╯┴└─╯
```
