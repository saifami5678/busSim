# 🚌 BUSSIM — Singapore City Bus Simulator

**A faceted low-poly 3D Singapore-inspired bus driving game with driver-seat first-person view, junction choices, automatic bus-stop braking, HDB estates, covered linkways and an extended 12-stop neighbourhood route.**

<div align="center">

[![▶ PLAY BUSSIM](https://img.shields.io/badge/▶_PLAY_BUSSIM-1C6878?style=for-the-badge&logo=googlechrome&logoColor=white)](https://saifami5678.github.io/busSim/)

[![↓ INSTALL BUSSIM](https://img.shields.io/badge/↓_INSTALL_BUSSIM-C08B24?style=for-the-badge&logo=android&logoColor=white)](https://saifami5678.github.io/busSim/)

*Tap INSTALL BUSSIM to open the game, then use the in-game install prompt or your browser's **Install app / Add to Home screen** option.*

</div>

> **Installation note:** GitHub README pages cannot trigger an app installation directly. The INSTALL BUSSIM button opens the hosted game, where your browser can install it as a Progressive Web App (PWA). On some browsers, use the browser menu if the in-game install prompt is not shown.

## 🇸🇬 Singapore-inspired environment

- HDB-style residential blocks with open void-deck details, facade fins, rooftop equipment and rows of windows.
- Distinctive low-poly mall, multi-storey car park, school, MRT-style station and clinic buildings.
- An open-sided hawker centre with food-stall counters, awnings and seating.
- Tropical trees, palms, neighbourhood shophouses, bicycle racks, letterboxes, bins and street lighting.
- Bus-stop tactile pavement and extra roadside passenger-area details.
- Left-side bus-stop shelters, passenger figures and stop signs.
- A longer main-road layout with perpendicular estate-street junctions, left-side bus stops and Singapore-style road markings, inspired by the Tampines road hierarchy shown on local town maps.
- Covered HDB linkways, paired streetlights and neighbourhood direction boards.
- Three-lane traffic, local-style street furniture and a pedestrian bridge.
- A detailed red-and-white city bus with destination display, passenger windows and a low-poly driver cockpit.
- Switch between driver-seat first-person view and third-person chase view.
- Choose left or right at marked junctions, with animated bus turns and route guidance.

## Route layout

- The route is arranged around a continuous main avenue with perpendicular local-street junctions, rather than a collection of unrelated road names.
- Junction labels use Tampines-area road names, including Tampines Avenue 4, Tampines Street 41, Tampines Central 1 and Tampines Avenue 5.
- The road, kerbs and surrounding ground extend across the full 12-stop route so the final stops remain on the street rather than beyond the road surface.
- Layout inspiration: [Singapore Land Authority OneMap](https://www.onemap.gov.sg/) and the [Tampines Town Map](https://www.tampines.org.sg/Resources/Documents/OurTown/tampinesestatemap.pdf).

## Gameplay

- Drive the extended route and serve all 12 bus stops, spaced approximately 285 metres apart in the game's displayed distance scale.
- Toggle **AUTO STOP** in the main menu. When enabled, BUSSIM automatically brakes at each stop, pauses for a short boarding dwell, then continues the route.
- Bus-stop shelters and passenger figures are placed beside the left kerb, outside the driving lanes.
- Begin in the left lane, pull alongside each left-side bus stop and brake to a complete stop.
- Avoid traffic and watch your speed as you approach each stop.
- Change lanes to navigate around traffic.
- Speed, distance, stops served and score are displayed on the HUD.
- Keyboard and mobile touch controls.
- Pause and restart support.
- A redesigned main menu with a service overview, route information, driving-assist settings and a quick controls guide.
- A pause screen with resume and return-to-main-menu options.

## Controls

| Control | Action |
|---|---|
| Left / Right arrows or A / D | Change lanes |
| Hold Space | Manual brake (works with auto-stop off too) |
| P | Pause / resume |
| V | Switch driver POV / chase camera |
| Q / E | Choose left / right at a junction |
| Lane buttons / A-D | Gradual lane change (about 1 second) |
| MENU button | Open pause menu |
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
