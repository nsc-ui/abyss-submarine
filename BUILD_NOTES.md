# ABYSS build notes

## What this upload contains

The latest commit contains the complete source project, a self-contained browser build, and a fresh browser screenshot:

- `index.html` is the source entry point.
- `src/main.js` contains the simulation, renderer, missions, controls, wildlife, ships, docking, dialogue, and procedural audio.
- `src/style.css` contains the cinematic HUD, menu, responsive layout, touch controls, and reduced-motion behavior.
- `dist/abyss-latest.html` is the latest standalone build. It inlines the source HTML, CSS, and JavaScript and is exactly 600,000 bytes.
- `screenshots/abyss-latest-browser.webp` is a browser capture of that exact standalone build.
- `docs/transcript-spec.md` records the recovered requirements and the larger feature backlog from the Claude share.
- `test/smoke.mjs` checks the expected game shell, runtime symbols, controls, and accessibility-related layout hooks.

## Time record

The original Claude conversation spans 26 November through 9 December 2026 and contains many incremental implementation and testing passes. Its transcript records work on graphics, shaders, underwater effects, terrain, flora, submarine controls, creatures, missions, combat, multiplayer, landscape mode, silt effects, dolphins, hull detail, regression tests, and the later surface-world expansion.

The clean-room reconstruction and upload in this repository ran from 9 December 2026 09:56:09 UTC to 09:59:57 UTC. The elapsed wall-clock time was about 3 minutes 48 seconds. That figure covers reconstruction, validation, standalone bundling, screenshot capture, Git commit, and GitHub push. It does not represent the full development time described by the original Claude conversation.

## Model attribution

The public shared transcript does not include a reliable model name or model-version field. It therefore cannot verify that the original project was made with “Sonnet 5.5 Max.” The repository must not present that claim as fact.

The uploaded standalone reconstruction was authored in this Manus session. The original conversation is credited as the product brief and source of requirements, not as a byte-for-byte source export.

## What is good about the current build

ABYSS is immediately playable without a package install. The standalone file works from a static HTTP server and does not depend on the source tree. The game has a clear cinematic presentation, strong visual contrast, a readable mission HUD, keyboard and touch controls, surface and deep-water color changes, moving fish, islands, ships, a wreck objective, docking, contact warnings, crew dialogue, pause, mute, and procedural sonar tones.

The repository is small enough to inspect and run quickly. Its source and standalone artifact are easy to separate. The smoke test prevents the main game shell from losing its controls or required HUD elements. The screenshot provides a visual record of the uploaded build.

## Quality boundary

This is a polished prototype and a faithful reconstruction of the recovered brief, not a finished AAA production. The transcript also describes features such as twelve distinct fish species, weather simulation, a much larger world, hanger resupply, several submarines, detailed surface combat, story-mission regression, and network multiplayer. Those items remain documented as future work unless they are present in the current source.

## Verified checks

The final upload passed:

```text
npm test
node --check src/main.js
Standalone browser launch at /dist/abyss-latest.html
Exact standalone artifact size: 600,000 bytes
Git branch status: main matches origin/main
```
