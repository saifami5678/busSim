<div align="center">

![BUSSIM — Singapore City Bus Simulator](assets/bussim-banner.svg)

### A Singapore-inspired 3D city bus driving experience

**Take the wheel. Navigate the neighbourhood. Serve every stop.**

[![PLAY NOW](https://img.shields.io/badge/▶_PLAY_NOW-B32635?style=for-the-badge&logo=googlechrome&logoColor=white)](https://saifami5678.github.io/busSim/)
[![INSTALL APP](https://img.shields.io/badge/↓_INSTALL_APP-C18B2B?style=for-the-badge&logo=android&logoColor=white)](https://saifami5678.github.io/busSim/)
[![SOURCE CODE](https://img.shields.io/badge/⌘_SOURCE_CODE-203746?style=for-the-badge&logo=github&logoColor=white)](https://github.com/saifami5678/busSim)

<sub>Browser game · Three.js · Progressive Web App · Built around Singapore street atmosphere</sub>

</div>

---

## The service

BUSSIM is a low-poly 3D bus simulator project inspired by Singapore's neighbourhood streets. Drive a red-and-white city bus, watch the traffic, pull in at roadside shelters and complete the SG-05 service.

| <div align="center">🚌 **12**<br>BUS STOPS</div> | <div align="center">🚦 **4**<br>JUNCTIONS</div> | <div align="center">🚗 **18**<br>STARTING VEHICLES</div> | <div align="center">🗺️ **3**<br>MAP STYLES</div> |
|:---:|:---:|:---:|:---:|

## Explore the city

<div align="center">

| HDB Neighbourhood | Marina Waterfront | Downtown Core |
|:---:|:---:|:---:|
| Estate blocks, linkways and local shops | Waterfront towers and promenade details | High-rise buildings and urban plazas |

</div>

The environment includes:
- HDB-inspired residential blocks, void-deck details and covered linkways.
- A hawker centre, shophouses, school, clinic, mall and multi-storey car park.
- Tropical trees, palms, streetlights, signs, pedestrian crossings and a footbridge.
- Left-side bus shelters, passenger figures and roadside waiting areas.
- Three-lane roads with lane markings, kerbs and footpaths.

## Traffic and driving

The road is populated with a mix of **sedans, taxis, vans, SUVs, delivery trucks and city buses**. Traffic vehicles have different sizes and movement speeds, so the road feels less empty and more varied.

- Switch between the driver-seat camera and the chase camera.
- Change lanes with gradual steering animation.
- Brake manually or enable automatic stopping.
- Pull alongside the left-side bus stop and come to a complete stop to serve it.
- Choose left or right at marked junctions.
- Track speed, distance, stops served and score on the driving HUD.

## Route SG-05

The route has 12 stops with approximately **360 metres between consecutive stops** on the game's displayed distance scale. The first stop is positioned further down the road, and the road surface, kerbs and footpaths continue across the full route.

The junction names are inspired by Tampines-area street names, including Tampines Avenue 4, Tampines Street 41, Tampines Central 1 and Tampines Avenue 5. This is a fictional, Singapore-inspired game route—not an exact GPS recreation.

## Controls

| Keyboard / touch | Action |
|---|---|
| ← / → or A / D | Change lane |
| Hold Space | Manual brake |
| P | Pause / resume |
| V | Switch driver / chase camera |
| Q / E | Choose left / right at a junction |
| On-screen lane buttons | Change lane on mobile |
| On-screen BRAKE button | Hold to brake |
| MENU | Open pause options |

## Install BUSSIM

1. Open **[BUSSIM in your browser](https://saifami5678.github.io/busSim/)**.
2. Wait for the game to load.
3. Tap the in-game **INSTALL** button if your browser provides it.
4. If no prompt appears, open the browser menu and choose **Install app** or **Add to Home screen**.
5. Launch BUSSIM from your device's app list or home screen.

> The README's Install button opens the hosted game; GitHub README pages cannot directly trigger installation. BUSSIM is a Progressive Web App (PWA), not an Android APK. Installation availability depends on the browser and device.

## Project design

| File | Purpose |
|---|---|
| `index.html` | Three.js scene, bus, traffic, stops, UI and gameplay |
| `manifest.json` | PWA name, colours and install metadata |
| `sw.js` | App-shell caching and update checks |
| `icon.svg` | BUSSIM app icon |
| `assets/bussim-banner.svg` | Custom README artwork |

**Built with:** HTML · CSS · JavaScript · Three.js

## Updates and performance

BUSSIM checks for new versions when the app opens and when it returns to the foreground. An internet connection is required to check for updates and load the Three.js library. Some files can be cached, but complete offline gameplay is not guaranteed.

For smoother performance, close other heavy browser tabs and use a supported, up-to-date browser. The game uses stylised low-poly 3D graphics and is designed as an arcade-style driving experience rather than a full vehicle physics simulator.

## Run with GitHub Pages

If the Play link is not available yet:

1. Open the repository's **Settings → Pages**.
2. Set **Build and deployment** to **Deploy from a branch**.
3. Select **main** and **/(root)**.
4. Save and wait for GitHub Pages to publish.

---

<div align="center">

**BUSSIM · SERVICE SG-05**

*Inspired by Singapore streets. Built for the joy of driving.*

[PLAY BUSSIM](https://saifami5678.github.io/busSim/) · [VIEW SOURCE](https://github.com/saifami5678/busSim)

</div>
