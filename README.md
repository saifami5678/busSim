# 🚌 BUSSIM — Singapore City Bus Simulator

**A low-poly 3D Singapore-inspired bus driving game with driver-seat first-person view, junction choices, HDB estates, covered linkways and neighbourhood roads.**

<div align="center">

[![▶ PLAY BUSSIM](https://img.shields.io/badge/▶_PLAY_BUSSIM-1C6878?style=for-the-badge&logo=googlechrome&logoColor=white)](https://saifami5678.github.io/busSim/)

[![↓ INSTALL BUSSIM](https://img.shields.io/badge/↓_INSTALL_BUSSIM-C08B24?style=for-the-badge&logo=android&logoColor=white)](https://saifami5678.github.io/busSim/)

*Tap INSTALL BUSSIM to open the game, then use the in-game install prompt or your browser's **Install app / Add to Home screen** option.*

</div>

> **Installation note:** GitHub README pages cannot trigger an app installation directly. The INSTALL BUSSIM button opens the hosted game, where your browser can install it as a Progressive Web App (PWA). On some browsers, use the browser menu if the in-game install prompt is not shown.

## 🇸🇬 Singapore-inspired environment

- HDB-style residential blocks with open void-deck details and rows of windows.
- Tropical trees, palms, neighbourhood shophouses and street lighting.
- Left-side bus-stop shelters, passenger figures and stop signs.
- Singapore-inspired road layout, yellow kerb markings, dashed lane lines and pedestrian crossing.
- Covered HDB linkways, paired streetlights and neighbourhood direction boards.
- Three-lane traffic, local-style street furniture and a pedestrian bridge.
- A detailed red-and-white city bus with destination display, passenger windows and a low-poly driver cockpit.
- Switch between driver-seat first-person view and third-person chase view.
- Choose left or right at marked junctions, with animated bus turns and route guidance.

## Gameplay

- Drive along the route and serve all five bus stops.
- Begin in the left lane, pull alongside each left-side bus stop and brake to a complete stop.
- Avoid traffic and watch your speed as you approach each stop.
- Change lanes to navigate around traffic.
- Speed, distance, stops served and score are displayed on the HUD.
- Keyboard and mobile touch controls.
- Pause and restart support.

## Controls

| Control | Action |
|---|---|
| Left / Right arrows or A / D | Change lanes |
| Hold Space | Brake |
| P | Pause / resume |
| On-screen buttons | Mobile steering and braking |

## Install BUSSIM

1. Open the **[BUSSIM game](https://saifami5678.github.io/busSim/)** in Chrome or another supported browser.
2. Wait for the game to load.
3. Tap **↓ INSTALL** if it appears in the game.
4. If it does not appear, open the browser menu and select **Install app** or **Add to Home screen**.
5. Launch BUSSIM from your home screen or app list.

## Automatic updates

BUSSIM checks for updated files when the app opens and when it returns to the foreground. When updated files are published through GitHub Pages, the service worker can install the new version and refresh the game.

An internet connection is needed to check for updates and load the Three.js library. Some files may be cached, but full offline gameplay is not guaranteed.

## Publish with GitHub Pages

If the Play and Install links are not working yet:

1. Open this repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**.
4. Save and wait for GitHub Pages to publish.

## Project files

- `index.html` — 3D game, environment and controls
- `manifest.json` — PWA installation settings
- `sw.js` — caching and update worker
- `icon.svg` — app icon
- `README.md` — project guide

Built with HTML, CSS, JavaScript and Three.js. BUSSIM uses stylised low-poly 3D graphics and arcade-style junction turns; it is not a geographically exact route or a full real-world driving simulator.
