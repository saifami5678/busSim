<div align="center">

![BUSSIM — Singapore City Bus Simulator](assets/bussim-banner.svg)

### THE CITY IS YOURS TO DRIVE

**Drive the bus. Read the road. Bring everyone home.**

[![PLAY BUSSIM](https://img.shields.io/badge/▶_PLAY_BUSSIM-B52D3A?style=for-the-badge&logo=googlechrome&logoColor=white)](https://saifami5678.github.io/busSim/)
[![INSTALL APP](https://img.shields.io/badge/↓_INSTALL_APP-C18B2B?style=for-the-badge&logo=android&logoColor=white)](https://saifami5678.github.io/busSim/)
[![SOURCE CODE](https://img.shields.io/badge/⌘_SOURCE_CODE-203746?style=for-the-badge&logo=github&logoColor=white)](https://github.com/saifami5678/busSim)

<sub>3D browser game · Three.js · Singapore-inspired city · Desktop and mobile</sub>

</div>

---

## Welcome aboard

BUSSIM is a 3D city-driving game built around a Singapore-inspired bus service. Take control of a red-and-white city bus, move through neighbourhood traffic, react to signals and serve passengers at roadside stations. The rebuilt game includes a continuous road, two-way traffic, animated scenery, driving feedback and a full route score.

| <div align="center">🚌 **12**<br>STATIONS</div> | <div align="center">🚦 **4**<br>SIGNAL JUNCTIONS</div> | <div align="center">🚘 **6**<br>VEHICLE TYPES</div> | <div align="center">🗺️ **3**<br>DISTRICTS</div> |
|:---:|:---:|:---:|:---:|

## Choose your district

- **HDB Estate:** HDB-style blocks, community facilities, neighbourhood shops, hawker-centre details and covered pedestrian links.
- **Marina Edge:** a waterfront-themed route with palms, glass towers and promenade scenery.
- **Downtown:** taller buildings, urban plazas and a denser city skyline.

The procedural environment also includes roadside trees, streetlights, pedestrian bridges, bus shelters, signs, road markings, crossings and local-street intersections.

## Driving features

- A detailed red-and-white city bus with destination board, headlights, mirrors, side windows, wheels and a driver cockpit.
- Third-person chase camera and driver-seat camera.
- Smooth lane changes across three lanes in the left-hand carriageway.
- Acceleration, cruise speed and manual braking.
- Optional automatic braking assistance when approaching a station in the correct lane.
- Two-way traffic with sedans, taxis, vans, SUVs, delivery trucks and other buses.
- Four signalised junctions. Watch the light and brake before the stop line.
- Horn, synthesized engine sound and driving alerts.
- Passenger boarding, stop rewards, score, combo and end-of-shift report.
- Twelve named stations with approximately 260 metres between consecutive stations on the game's route scale.

## Your service: SG-05

The route is approximately 3.35 km long and is a fictional, Singapore-inspired neighbourhood loop. Its local-road names and urban details are inspired by Singapore streets, including Tampines Avenue and Tampines Street naming patterns. It is not a GPS-accurate recreation of a real bus service.

Stops are positioned on the left roadside, outside the driving lanes. Pull into the far-left lane, slow down and hold your position to board passengers. Missing a station reduces your score. Traffic contacts and running a red light also affect your shift result.

## Controls

| Keyboard | Action |
|---|---|
| **A / D** or **← / →** | Change lanes |
| **W** or **↑** | Accelerate |
| **S** or **Space** | Brake |
| **H** | Horn |
| **V** | Switch chase / driver camera |
| **P** or **Esc** | Pause or resume |

On touchscreens, use the on-screen left/right steering, accelerator, brake and horn buttons. The **AUTO STOP** control toggles station-braking assistance. The **SOUND** control toggles the generated engine and alert sounds.

## Start playing

1. Open **[BUSSIM — Play now](https://saifami5678.github.io/busSim/)**.
2. Choose HDB Estate, Marina Edge or Downtown.
3. Select **Start Your Shift**.
4. Follow the next-station distance and traffic-signal alerts.
5. Serve all twelve stations and complete the route.

## Install as an app

BUSSIM is a Progressive Web App (PWA), so supported browsers can add it to a device's home screen or app launcher.

1. Open the hosted game in a supported browser.
2. Select **Install App** in the game menu when available.
3. If the browser does not show an install prompt, open its menu and choose **Install app** or **Add to Home screen**.

The install action depends on browser support. BUSSIM is a web app, not an Android APK. The game loads the Three.js engine from a CDN, so an internet connection is required to start the 3D engine.

## Project structure

| File | Purpose |
|---|---|
| `index.html` | Game interface, menus, HUD and PWA entry point |
| `styles.css` | Responsive menus, driving HUD and mobile controls |
| `game.js` | Three.js world, bus, traffic, stations, signals, audio and gameplay |
| `manifest.json` | PWA name, icon and display settings |
| `sw.js` | App-shell caching and automatic update checks |
| `icon.svg` | BUSSIM app icon |
| `assets/bussim-banner.svg` | Custom project banner artwork |

**Technology:** HTML · CSS · JavaScript modules · Three.js

## Updates and performance

The service worker checks the hosted app files and refreshes the game when a new version is published. Close and reopen an installed copy if it does not immediately show the latest release.

The game automatically adjusts antialiasing and rendering resolution for smaller devices. For smoother performance, use an up-to-date browser and close other demanding tabs. Shadows and 3D graphics can still be demanding on older phones and low-powered devices.

## GitHub Pages

The game is published from the repository root using GitHub Pages. To enable publishing, open **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save.

---

<div align="center">

**BUSSIM · SERVICE SG-05**

*Singapore-inspired streets. One bus. A whole city to explore.*

[PLAY THE GAME](https://saifami5678.github.io/busSim/) · [VIEW THE REPOSITORY](https://github.com/saifami5678/busSim)

</div>
