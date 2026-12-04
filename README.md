<div align="center">

<img src="icons/icon128.png" alt="Auto Scroll Anywhere icon" width="96">

# Auto Scroll Anywhere

### A free Chrome extension that auto scrolls any website, with speed control, direction toggle, and a one-click stop button.

Facebook · Instagram · X (Twitter) · LinkedIn · Reddit · Threads · Pinterest · news sites · long articles · chats

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Manifest V3](https://img.shields.io/badge/Chrome%20Extension-Manifest%20V3-4285F4?logo=googlechrome&logoColor=white)](manifest.json)
[![Works on](https://img.shields.io/badge/Works%20on-Chrome%20%7C%20Edge%20%7C%20Brave%20%7C%20Opera-orange)](#installation)
[![No tracking](https://img.shields.io/badge/Tracking-none-brightgreen)](#privacy)

<a href="https://github.com/mukidulislamzihad/auto-scroll-anywhere/archive/refs/heads/main.zip"><img src="https://img.shields.io/badge/Download-Extension%20(ZIP)-2ea44f?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Download Auto Scroll Anywhere ZIP"></a>

**[Install](#installation)** · **[Usage](#usage)** · **[Shortcuts](#keyboard-shortcuts)** · **[FAQ](#faq)** · **[Troubleshooting](#troubleshooting)**

</div>

<!-- Add a screenshot or GIF here once you have one:
<p align="center"><img src="docs/demo.gif" alt="Auto Scroll Anywhere control panel" width="640"></p>
-->

---

## What is Auto Scroll Anywhere?

**Auto Scroll Anywhere** is a lightweight Chrome extension (Manifest V3) that automatically scrolls any web page, so you can read social media feeds, long articles, comment sections, or chat threads without touching the mouse wheel.

A small floating control panel lets you **start and stop scrolling at any moment**, **change the speed on the fly** (from a slow crawl to very fast), and **switch between scrolling up and down**.

It runs entirely in your browser. No account access, no network requests, no tracking, no dependencies.

## Features

- **Works on any website**: social media, blogs, news, forums, docs, and more
- **Auto scroll up or down** with one click
- **Stop anytime** with the button, the `Esc` key, or a keyboard shortcut
- **Wide speed range** from 0.1 (very slow) to 150 (very fast)
- **Logarithmic speed slider** for precise control at low speeds
- **Smart scroll detection**: scrolls the whole page, or the panel you are using, such as a message thread or an app-style feed
- **Remembers your settings**: speed, direction, and panel visibility are saved
- **Toolbar icon** to show or hide the control panel
- **Frame-rate independent** speed, so it feels the same on 60 Hz and 144 Hz monitors
- **Private by design**: only the `storage` permission, no network access

## Installation

### Option 1: Install from the Chrome Web Store

Coming soon.

### Option 2: Install manually (Developer mode)

1. **[Click here to download the extension (ZIP)](https://github.com/mukidulislamzihad/auto-scroll-anywhere/archive/refs/heads/main.zip)**, then extract it. (Developers can also clone the repo: `git clone https://github.com/mukidulislamzihad/auto-scroll-anywhere.git`)
2. Open your browser's extensions page:
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
   - Brave: `brave://extensions`
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select the extracted folder (the one that contains `manifest.json`).
5. Open any website and refresh it.
6. Click the extension icon in the toolbar to show the control panel.

> Tip: pin the extension from the puzzle icon in the toolbar so you can show or hide the panel with one click.

## Usage

1. Open any website (a social feed, an article, a chat, anything that scrolls).
2. Click the **extension icon** to show the control panel, or press `Alt` + `S` to show it and start right away.
3. **Click once inside the area you want to scroll**, for example a message thread. This tells the extension which part of the page to control. On normal pages the whole page scrolls automatically.
4. Press **▶ Start**.
5. Drag the **speed slider** to go slower or faster at any time.
6. Use **⬇ Down / ⬆ Up** to change direction.
7. Press **⏸ Stop** (or `Esc`) to stop.

### Control panel

| Control | What it does |
| --- | --- |
| ▶ Start / ⏸ Stop | Starts or stops auto scrolling |
| Speed slider | Sets speed from 0.1 to 150 |
| ⬇ Down / ⬆ Up | Switches the scroll direction |
| Toolbar icon | Shows or hides the control panel |

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `Alt` + `S` | Show panel and start, or stop |
| `Alt` + `↑` | Increase speed by 25% |
| `Alt` + `↓` | Decrease speed by 25% |
| `Esc` | Stop |

## How it works

- A content script adds a small floating panel to web pages, inside a Shadow DOM so a site's styles cannot break it. The panel stays hidden until you open it.
- It uses `requestAnimationFrame` with time-based movement for smooth scrolling that does not depend on your monitor refresh rate.
- If the page itself scrolls, it scrolls the page. If the site uses its own scrolling panels (chats, app layouts), it remembers the panel you last hovered, clicked, or scrolled, and otherwise picks the largest scrollable area.
- A tiny background service worker handles the toolbar icon click.

## Privacy

- Requests only the `storage` permission, used to save your speed, direction, and panel visibility locally
- Makes **no network requests** and collects **no data**
- Does not read, modify, or send page content
- The whole extension is a few small files you can read before installing

## Project structure

```
auto-scroll-anywhere/
├── manifest.json     # Extension manifest (Manifest V3)
├── content.js        # Control panel and scrolling logic
├── background.js     # Toolbar icon click handler
├── icons/            # 16, 48 and 128 px icons
├── LICENSE
└── README.md
```

## FAQ

**Does it work on Facebook, Instagram, X, LinkedIn, Reddit and other social media?**
It is built for any site that scrolls in the browser, including social feeds. Sites that use special scroll behavior (snap scrolling or virtual lists) may behave differently, so please [report](https://github.com/mukidulislamzihad/auto-scroll-anywhere/issues) any site that does not work well.

**Can I auto scroll chats and message threads?**
Yes. Click inside the thread once, then press Start. Scrolling up loads older messages as you go.

**How do I make auto scroll slower?**
Move the speed slider to the left. It goes down to 0.1, which is a very slow crawl. `Alt` + `↓` also slows it down.

**How do I make it faster?**
Move the slider to the right, up to 150, or press `Alt` + `↑`.

**How do I stop it?**
Press the Stop button, hit `Esc`, or press `Alt` + `S`.

**Does it work in Firefox or on mobile?**
This version targets Chromium browsers (Chrome, Edge, Brave, Opera). Firefox and mobile support may come later.

**Is it safe? Does it collect my data?**
No data is collected or sent anywhere. The source code is small and open for you to review.

**Will it get my account banned?**
Some sites restrict automated behavior in their terms. This extension only scrolls the page and does not click, like, follow, comment, or message. Use it responsibly and at your own risk.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The panel does not appear | Refresh the page with `Ctrl` + `Shift` + `R`, then click the toolbar icon. Check that the extension is enabled. It cannot run on browser pages like `chrome://` or the Chrome Web Store. |
| The wrong part of the page scrolls | Click once inside the area you want to scroll, then press Start. |
| It scrolls too fast or too slow | Adjust the speed slider or use `Alt` + `↑` / `Alt` + `↓`. |
| It does not work on one site | Some sites scroll in unusual ways. Please [open an issue](https://github.com/mukidulislamzihad/auto-scroll-anywhere/issues) with the site name. |

## Contributing

Issues and pull requests are welcome. Ideas for future versions:

- Auto stop at the end of the page
- Panel position and theme options
- Scheduled stop timer
- Per-site settings
- Firefox support

## License

Released under the [MIT License](LICENSE).

## Disclaimer

This project is not affiliated with, endorsed by, or sponsored by any website or company it can be used on. All trademarks belong to their respective owners. Use this extension responsibly and in accordance with each website's terms of use.

---

<sub>**Keywords:** auto scroll, auto scroll chrome extension, auto scroller for any website, automatic scrolling, hands-free scrolling, autoscroll with speed control, social media auto scroll, facebook auto scroll, instagram auto scroll, twitter auto scroll, linkedin auto scroll, reddit auto scroll, chat auto scroll, scroll speed control extension, manifest v3 extension</sub>
