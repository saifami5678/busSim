<div align="center">

![BUSSIM — Singapore City Bus Simulator](assets/bussim-banner.svg)

### FIVE-PASS CITY UPGRADE · V2.0

**Take the wheel. Read the road. Run a better service.**

[![PLAY BUSSIM](https://img.shields.io/badge/▶_PLAY_BUSSIM-B52D3A?style=for-the-badge&logo=googlechrome&logoColor=white)](https://saifami5678.github.io/busSim/)
[![INSTALL APP](https://img.shields.io/badge/↓_INSTALL_APP-C18B2B?style=for-the-badge&logo=android&logoColor=white)](https://saifami5678.github.io/busSim/)
[![SOURCE CODE](https://img.shields.io/badge/⌘_SOURCE_CODE-203746?style=for-the-badge&logo=github&logoColor=white)](https://github.com/saifami5678/busSim)

<sub>Three.js browser game · Singapore-inspired streets · Desktop and mobile · Installable PWA</sub>

</div>

---

## Welcome to Service SG-05

BUSSIM is a Singapore-inspired 3D bus-driving game built around a longer neighbourhood service, bus-stop discipline and busy two-way traffic. Drive a red-and-white city bus, negotiate junctions, keep a safe gap, pick up passengers and finish the route with a strong service rating.

This release is a five-pass upgrade of the game systems—not just a menu reskin.

| <div align="center">🛣️ **4.55 km**<br>ROUTE</div> | <div align="center">🚏 **12**<br>STATIONS</div> | <div align="center">🚘 **72**<br>TRAFFIC VEHICLES</div> | <div align="center">🧍 **72**<br>BUS CAPACITY</div> |
|:---:|:---:|:---:|:---:|

## Five upgrade passes

### 01 — Route and stations
- The route now covers approximately **4.55 km**.
- Consecutive stations are spaced **340 game metres** apart.
- Bus bays are individually aligned with the stations.
- Road markings, pavements, kerbs, street lighting and scenery extend across the longer service.
- Four signalised junctions sit between station approaches.

### 02 — Traffic behaviour
- **72 vehicles** populate the route in both directions.
- Vehicle types include sedans, taxis, vans, SUVs, delivery trucks and city buses.
- Each vehicle has an individual cruising speed.
- Same-direction traffic maintains a following gap and reacts to traffic lights.
- Vehicles can change lanes when a neighbouring lane is clear.
- Brake lights illuminate when traffic slows.

### 03 — Bus, handling and camera
- Progressive acceleration and braking for a heavier bus.
- Maximum game speed of 70 km/h.
- Detailed wheels, front grille, rear destination display and cockpit.
- Front-wheel steering, suspension pitch, brake lights and front/rear indicators.
- Headlight beams, driver-seat camera and a longer chase-camera view.

### 04 — Singapore street atmosphere
- Three shift conditions: tropical sunshine, overcast weather and light rain.
- Rain particles, weather-specific lighting, fog and a wetter-looking road surface.
- HDB-style buildings, shops, trees, pedestrian bridges and street lighting.
- Sidewalk details including benches, bins and bollards.
- Three visual district themes: HDB Estate, Marina Edge and Downtown.

### 05 — Passenger service and progression
- Bus capacity: **72 passengers**.
- Passengers board and alight at stations.
- Fare credits, stop-accuracy bonuses, score and combo progression.
- Missed stops, red-light violations and collisions affect service quality.
- Your personal-best score is saved locally on the device.

## Five implementation commits

<details>
<summary>Open the five consecutive upgrade commits</summary>

1. [Upgrade 1/5 — Route and station spacing](https://github.com/saifami5678/busSim/commit/2c9d0ab4a6a6bcdd4e84aadb3367eefc33074201)
2. [Upgrade 2/5 — Traffic AI and density](https://github.com/saifami5678/busSim/commit/41291e7731e4bcb3ae9a164a7e1555c368dd4117)
3. [Upgrade 3/5 — Bus handling and cockpit](https://github.com/saifami5678/busSim/commit/ebebeaf1f3c92565abc2efb17d2baa4b3af4a16e)
4. [Upgrade 4/5 — Weather and street atmosphere](https://github.com/saifami5678/busSim/commit/6c7f95c369710295cda01f21c244b2373a65cbdc)
5. [Upgrade 5/5 — Passenger service and progression](https://github.com/saifami5678/busSim/commit/c641b9066b3754b2ec726e1e7ed0495bd0a8eebd)

</details>

## Choose a district

| District | Look and atmosphere |
|---|---|
| **HDB Estate** | Residential blocks, neighbourhood facilities and local streets |
| **Marina Edge** | Waterfront palette, palms and taller glass buildings |
| **Downtown** | Dense high-rise skyline and urban streets |

These are three visual themes for the same core service route. They are not separate, GPS-accurate road networks.

## Drive the bus

| Keyboard | Action |
|---|---|
| **A / D** or **← / →** | Change lanes |
| **W** or **↑** | Accelerate |
| **S** or **Space** | Brake |
| **H** | Horn |
| **V** | Switch chase / driver camera |
| **P** or **Esc** | Pause or resume |

On touchscreens, use the on-screen steering, accelerator, brake and horn controls. **AUTO STOP** toggles station-braking assistance. **SOUND** toggles generated engine and alert sounds.

## Run your shift

1. Open [BUSSIM — Play now](https://saifami5678.github.io/busSim/).
2. Select HDB Estate, Marina Edge or Downtown.
3. Start Service SG-05.
4. Keep left as you approach a station and brake smoothly.
5. Hold the bus at the station to let passengers board and alight.
6. Watch the signals, give traffic room and finish all twelve stations.
7. Review your score, fare credits, service quality and personal best.

## Install BUSSIM

BUSSIM is a Progressive Web App (PWA). Supported browsers can add it to a device's home screen or app launcher.

1. Open the hosted game in a supported browser.
2. Select **Install App** in the game menu when the browser offers it.
3. Otherwise, open the browser menu and choose **Install app** or **Add to Home screen**.

The install action depends on browser support. BUSSIM is a web app, not an Android APK. The Three.js engine is loaded from a CDN, so an internet connection is required to load the 3D game.

## Project files

| File | Purpose |
|---|---|
| `index.html` | Menus, HUD, controls, results and PWA entry point |
| `styles.css` | Responsive interface and touch controls |
| `game.js` | Three.js city, route, bus, AI traffic, weather and gameplay |
| `manifest.json` | Install name, icon and display settings |
| `sw.js` | App-shell cache and update checks |
| `icon.svg` | BUSSIM app icon |
| `assets/bussim-banner.svg` | Custom README artwork |

**Stack:** HTML · CSS · JavaScript ES modules · Three.js

## Performance and compatibility

- The renderer adjusts antialiasing and pixel ratio for smaller screens.
- Shadows use a reduced map size on mobile devices.
- The game is designed for a modern browser with WebGL support.
- Older phones may need lower browser graphics settings or may experience reduced frame rates.
- The 3D engine and web fonts are loaded from external CDNs; first load requires an internet connection.

The game is a stylised driving simulation. Its Tampines-inspired names and Singapore street details are for atmosphere; the route is not a live OneMap reconstruction, a real SBS Transit service or a GPS-accurate traffic simulation.

## Updates

The service worker cache has been advanced for this release. When a new version is published, close and reopen an installed copy or refresh the browser tab to load the latest files.

GitHub Pages publishes from the repository root. To enable it, open **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save.

---

<div align="center">

**BUSSIM · SERVICE SG-05**

*One city. Twelve stations. A better shift every time.*

[PLAY THE GAME](https://saifami5678.github.io/busSim/) · [VIEW THE REPOSITORY](https://github.com/saifami5678/busSim)

</div>
