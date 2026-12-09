# Recovered ABYSS specification

## Source

This record was derived from Claude share `https://claude.ai/share/857f4410-dde5-4711-b8d3-6c179d9d20a3`. The conversation begins with a request to make ABYSS feel realistic and cinematic, remove the word “Abby” from gameplay, add animation, and make the experience feel like an AAA game.

The transcript lists an iterative implementation under `/home/claude/abyss`, with JavaScript modules named `a_head.html`, `b_core.js`, `c_geo.js`, `d1_shaders.js`, `d2_shaders.js`, `e_engine.js`, `f1_world.js`, `f2_flora.js`, `f3_land.js`, and later modules for life, missions, combat, multiplayer, effects, and audio. Those original source contents were not included in the public share response.

## Baseline systems requested

- Cinematic underwater renderer with per-channel water absorption fog, caustics, light shafts, bloom, grading, grain, motion blur, adaptive resolution, bubbles, and water surface seen from below.
- A sloping seabed leading to an abyssal plain with coral, kelp, rocks, vents, terrain collision, world bounds, an ancient skeletal wreck, a lost city, and a monolith.
- A detailed submarine with lights, prop wash, a spring-damper chase camera, cinematic intro, keyboard controls, joystick controls, and mobile buttons.
- GPU fish schools, whales, rays, jellyfish, deep-sea life, synthesized soundscape, a clean HUD, and no title text while playing.
- Story missions, damage, loot, combat effects, and a mission regression harness.
- Two-player multiplayer lobby with host/join, room codes, local-channel fallback, respawn, loot synchronization, an end card, rematch, leave, and a mock broker test.
- Forced-landscape mobile mode, rotation-safe CSS, touch mapping, phone screenshots, and a radar layout that works in a short landscape viewport.

## Expansion request

The final user expansion asks for graphics, sound effects, crew voice effects and dialogue, islands, birds, climate, twelve fish species, a submarine hanger and docking, a larger map, additional submarines, ships, helicopters, warships, more islands, surface combat, surface missions, more sound effects, crew lines when detecting contacts or changing direction, and additional missions.

The assistant then created staged tasks for:

1. Time of day, clear/cloud/rain/storm/fog, above-water fog and lighting, sky, clouds, sun, stars, ocean waves, foam, reflection, and depth-aware foam.
2. Surfacing, wave floating, above-water camera, island beaches and cliffs, palms, props, lighthouse, seagull flocks, and rain particles.
3. A naval-base island with covered hanger, docking and undocking cinematics, resupply, and hanger-menu integration.
4. Ships and helicopters with patrol, detection, depth charges, guns, surfaced-sub deck gun and anti-aircraft fire, radar contacts, kills, and mission hooks.
5. Twelve fish species with habitats, crew radio dialogue and subtitles, contact and combat reactions, waves, wind, rain, gulls, and rotors.
6. Two or three additional submarines, a larger world, and surface, harbour, convoy, storm, and rescue missions.
7. Smoke, mission regression, multiplayer, and phone-landscape tests on the final build.

## Reconstructed in this repository

The playable reconstruction implements the core loop without external dependencies: cinematic menu, underwater depth grading, particles, fish motion, submarine navigation and boost, surface transition, wreck scan, deep-water mission progression, islands, palms and beaches, warship/cargo/helicopter contacts, contact warning, docking prompt, crew dialogue, synthesized sonar tones, mute/pause, HUD, touch controls, and a structural smoke test.

The unimplemented expansion items remain listed in the main README rather than being represented as completed functionality. This keeps the repository honest about the difference between recovered requirements and what is currently runnable.
