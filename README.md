# 🚌 BUSSIM — City Route Runner

**A 3D bus-driving game you can play in your browser and install as an app.**

> ### ▶️ [PLAY BUSSIM](https://saifami5678.github.io/busSim/)
>
> Open the game, then tap **↓ INSTALL APP** in the game interface when your browser offers installation.

[![Open BUSSIM](https://img.shields.io/badge/PLAY-BUSSIM-0b6076?style=for-the-badge&logo=googlechrome&logoColor=white)](https://saifami5678.github.io/busSim/)

## Install BUSSIM

1. Open **[BUSSIM — Play and Install](https://saifami5678.github.io/busSim/)** using a supported browser.
2. When the game loads, look for the **↓ INSTALL APP** button in the interface.
3. Tap it and follow your browser's installation prompt.
4. Launch BUSSIM from your device's app list or home screen.

If the install button is not available, open the browser menu and choose **Install app** or **Add to Home screen** (the wording depends on your browser and device).

**Note:** GitHub Pages must be enabled for the Play link to work. In this repository, go to **Settings → Pages → Deploy from a branch**, select **main** and **/(root)**, then save.

## Features

- 3D yellow bus and a following camera.
- Three-lane city road and traffic.
- Five bus stations to serve.
- Navigation instructions, distance and score tracking.
- Lane-changing and braking controls.
- Keyboard and mobile touch controls.
- Installable app experience with a home-screen icon.
- Service worker caching and update checks.

## Controls

| Control | Action |
|---|---|
| Left / Right arrows or A / D | Change lanes |
| Space | Brake (hold) |
| P | Pause / resume |
| On-screen buttons | Mobile controls |

## Updates and offline use

BUSSIM checks for updated game files when the installed app is opened or brought back into view. When a new repository version is published through GitHub Pages, the service worker can install the update and refresh the app.

An internet connection is required to check for updates and to load the Three.js library. Previously cached files may remain available offline, but the full game experience is not guaranteed offline.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Press **START ROUTE**.

## Project files

- `index.html` — game and interface
- `manifest.json` — installable app settings
- `sw.js` — caching and update worker
- `icon.svg` — app icon
- `README.md` — this guide

Built with HTML, CSS, JavaScript and Three.js.
