# ABYSS build notes

## Canonical upload

The canonical latest game file is the user-supplied `ABYSS_v2_final.html`, stored unchanged at [`dist/ABYSS_v2_final.html`](dist/ABYSS_v2_final.html). The compatibility file [`dist/abyss-latest.html`](dist/abyss-latest.html) is byte-identical.

Verified size: **574,909 bytes**. That is about **562 KiB** or **574.9 KB** in decimal units.

The file title is `ABYSS — Cinematic Underwater Exploration`. It contains embedded CSS and JavaScript, Three.js references, WebGL canvas rendering, an animated title sequence, submarine presentation, game HUD, campaign menu, missions, free dive, hanger, multiplayer entry points, settings, and control instructions.

## Screenshots

Fresh screenshots were captured from the supplied file after it was served from the repository:

- [`screenshots/abyss-v2-menu.webp`](screenshots/abyss-v2-menu.webp) shows the hanger menu with Dive, Missions, Free Dive, Hangar, Multiplayer, and Settings.
- [`screenshots/abyss-v2-gameplay.webp`](screenshots/abyss-v2-gameplay.webp) shows the first-dive underwater scene and submarine.
- [`screenshots/abyss-latest-browser.webp`](screenshots/abyss-latest-browser.webp) is the latest gameplay capture alias.

## Time record

The original Claude conversation spans 26 November through 9 December 2026. Its transcript records many incremental passes over shaders, underwater effects, terrain, flora, submarine controls, creatures, missions, combat, multiplayer, landscape mode, silt effects, dolphins, hull detail, and regression tests.

The initial clean-room prototype and first repository upload ran from 9 December 2026 09:56:09 UTC to 09:59:57 UTC, about 3 minutes 48 seconds. The supplied `ABYSS_v2_final.html` was received later and replaced that prototype as the canonical game artifact. The attachment replacement, browser launch, menu test, first-dive test, screenshots, documentation, commit, and push took about 4 minutes from 10:01:20 UTC to 10:05 UTC.

## Model attribution

The public shared transcript does not expose a reliable model name or model-version field. It cannot verify that the original file was made with “Sonnet 5.5 Max,” so the repository does not state that as a fact. The supplied file is credited as the user-provided game artifact. The earlier source reconstruction remains in the repository as supporting provenance.

## What was verified

The exact supplied file was opened in a browser from `/dist/ABYSS_v2_final.html`. The title screen rendered. The hanger menu rendered. The first-dive campaign rendered a playable underwater submarine scene. The visible UI included depth, speed, heading, objective, thrust, turning, rise, dive, boost, sonar, lights, camera, sound, HUD, fire, torpedo, special, pause, and right-click-fire instructions.

The source smoke test and JavaScript syntax check also still pass for the supporting reconstruction:

```text
npm test
node --check src/main.js
Browser launch: /dist/ABYSS_v2_final.html
Attached artifact: 574,909 bytes
Git branch status: main matches origin/main
```
