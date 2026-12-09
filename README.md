# ABYSS — Deep Water Operations

ABYSS is a cinematic browser submarine game. The canonical latest game file is the user-supplied `ABYSS_v2_final.html`, uploaded unchanged at [`dist/ABYSS_v2_final.html`](dist/ABYSS_v2_final.html). It is a 574,909-byte standalone HTML document with embedded game code, Three.js references, WebGL rendering, missions, a hanger, multiplayer entry points, and submarine controls.

## Run it

Serve the repository over HTTP because the game uses an ES module:

```bash
python3 -m http.server 4173
```

Open <http://localhost:4173/>. There is no package install and no build step.

The latest standalone upload is [`dist/ABYSS_v2_final.html`](dist/ABYSS_v2_final.html). The compatibility alias [`dist/abyss-latest.html`](dist/abyss-latest.html) contains the same bytes. Fresh captures are [`screenshots/abyss-v2-menu.webp`](screenshots/abyss-v2-menu.webp) and [`screenshots/abyss-v2-gameplay.webp`](screenshots/abyss-v2-gameplay.webp). The full visual guide is [`docs/gallery.md`](docs/gallery.md).

The GitHub repository is public, so the game and screenshots can be opened without signing in.

See [`BUILD_NOTES.md`](BUILD_NOTES.md) for the timeline, verified model-attribution boundary, quality assessment, artifact inventory, and validation record.

## Controls

- `WASD` or arrow keys: steer and move.
- `Shift`: boost.
- `R`: surface toward the waterline.
- `E`: scan the wreck or dock at Morrow Island.
- `Esc`: pause.
- `M`: mute or restore synthesized audio.
- Touch buttons appear on narrow screens.

## What is implemented

The attached build was verified in a browser. Its title screen, hanger menu, first-dive campaign, underwater lighting, surface caustics, bubbles, submarine model, depth HUD, objective panel, sonar, lights, camera, firing, torpedoes, special ability, pause, and sound controls render successfully.

The transcript also describes a larger planned production scope: a 12-species fish catalogue, weather states, a larger island map, hanger resupply, several submarines, ships and helicopters, warship combat, multiplayer lobby tests, story missions, and a full regression harness. Those requirements are recorded in [`docs/transcript-spec.md`](docs/transcript-spec.md). The current repository keeps those expansion items explicit instead of claiming they are finished.

## Project layout

```text
index.html             game shell and accessible HUD
src/main.js            canvas renderer, simulation, missions, input and audio
src/style.css          cinematic presentation and responsive controls
test/smoke.mjs         dependency-free structural smoke test
docs/transcript-spec.md  requirement and provenance record
dist/ABYSS_v2_final.html  canonical user-supplied game file
dist/abyss-latest.html    byte-identical compatibility alias
screenshots/              fresh menu and gameplay captures
docs/gallery.md           detailed screenshot gallery and feature guide
```

## Validation

Run the structural test with:

```bash
node test/smoke.mjs
```

The test checks that the entry point references the modules, the main runtime exposes the expected game state, the HUD IDs exist, and the documented controls are present. Browser playtesting can be done with the Python server above.

## Provenance

The source brief came from Claude share `857f4410-dde5-4711-b8d3-6c179d9d20a3`. The original attachment supplied for this update is now the canonical game artifact. The earlier source reconstruction and transcript documentation remain in the repository as supporting provenance.
