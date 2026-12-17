import { mkdirSync, writeFileSync } from 'node:fs';
import { dark, darker, light, lighter } from './src/palettes.mjs';
import { theme } from './src/theme.mjs';

mkdirSync(new URL('themes/', import.meta.url), { recursive: true });
const themes = { 'herbario-light': light, 'herbario-lighter': lighter, 'herbario-dark': dark, 'herbario-darker': darker };

for (const [file, palette] of Object.entries(themes)) {
  writeFileSync(new URL(`themes/${file}.json`, import.meta.url), JSON.stringify(theme(palette), null, 2) + '\n');
}
console.log(`themes/: ${Object.keys(themes).join(', ')}`);
