import { readFile } from 'node:fs/promises';
import { strict as assert } from 'node:assert';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const css = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
const js = await readFile(new URL('../src/main.js', import.meta.url), 'utf8');
const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8');

for (const id of ['scene', 'depth', 'heading', 'mission-title', 'mission-copy', 'mission-progress', 'warning', 'dialogue']) {
  assert.match(html, new RegExp(`id="${id}"`), `missing HUD element: ${id}`);
}
assert.match(html, /src\/main\.js/);
assert.match(html, /src\/style\.css/);
for (const token of ['requestAnimationFrame', 'ArrowUp', 'Shift', 'KeyE', 'ships', 'islands', 'missions', '__abyss']) {
  assert.match(js, new RegExp(token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), `missing runtime token: ${token}`);
}
assert.match(css, /prefers-reduced-motion/);
assert.match(css, /touch-controls/);
assert.match(readme, /ABYSS/);
console.log('ABYSS smoke test passed');
