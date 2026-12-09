# ABYSS — Deep Water Operations

ABYSS is a no-build browser submarine game reconstructed from the shared Claude conversation supplied for this task. It is a standalone HTML5 Canvas build with cinematic underwater lighting, a playable submarine, surface and deep-water zones, wildlife, islands, ships, missions, docking, crew dialogue, synthesized audio, pause and mute controls, and touch controls for phones.

## Run it

Serve the repository over HTTP because the game uses an ES module:

```bash
python3 -m http.server 4173
```

Open <http://localhost:4173/>. There is no package install and no build step.

The latest standalone upload is [`dist/abyss-latest.html`](dist/abyss-latest.html). It inlines the current HTML, CSS, and JavaScript and is exactly 600,000 bytes. The browser capture for this artifact is [`screenshots/abyss-latest-browser.webp`](screenshots/abyss-latest-browser.webp).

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

The game loop includes a cinematic title card, spring-like camera follow, underwater depth grading, surface light, water particles, fish schooling motion, a detailed stylized submarine, a wreck scan mission, a thermal-depth mission, surface docking, islands with palms and beaches, a warship contact warning, cargo and helicopter contacts, crew radio lines, procedural sonar tones, a responsive HUD, touch input, reduced-motion CSS, and a no-title-text gameplay view.

The transcript also describes a larger planned production scope: a 12-species fish catalogue, weather states, a larger island map, hanger resupply, several submarines, ships and helicopters, warship combat, multiplayer lobby tests, story missions, and a full regression harness. Those requirements are recorded in [`docs/transcript-spec.md`](docs/transcript-spec.md). The current repository keeps those expansion items explicit instead of claiming they are finished.

## Project layout

```text
index.html             game shell and accessible HUD
src/main.js            canvas renderer, simulation, missions, input and audio
src/style.css          cinematic presentation and responsive controls
test/smoke.mjs         dependency-free structural smoke test
docs/transcript-spec.md  requirement and provenance record
dist/abyss-latest.html   self-contained 600,000-byte browser build
screenshots/              latest standalone-build browser capture
```

## Validation

Run the structural test with:

```bash
node test/smoke.mjs
```

The test checks that the entry point references the modules, the main runtime exposes the expected game state, the HUD IDs exist, and the documented controls are present. Browser playtesting can be done with the Python server above.

## Provenance

The source brief came from Claude share `857f4410-dde5-4711-b8d3-6c179d9d20a3`. The shared endpoint exposed the conversation transcript, task descriptions, test notes, and file names, but not the original generated source blocks or binary attachments. This repository is therefore a clean-room reconstruction of the described project, not a byte-for-byte export of Claude's private workspace.
