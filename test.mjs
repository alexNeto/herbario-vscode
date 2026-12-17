import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { dark, darker, light, lighter } from './src/palettes.mjs';
import { theme } from './src/theme.mjs';

const channel = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => channel(parseInt(hex.slice(i, i + 2), 16) / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const pkg = JSON.parse(readFileSync(new URL('package.json', import.meta.url), 'utf8'));

for (const p of [light, lighter, dark, darker]) {
  test(`${p.name}: code text is readable (WCAG AA, 4.5:1)`, () => {
    for (const [name, color] of Object.entries({ ink: p.ink, sepia: p.sepia, ...p.syntax })) {
      const ratio = contrast(color, p.paper);
      assert.ok(ratio >= 4.5, `${name} ${color} on ${p.paper}: ${ratio.toFixed(2)}`);
    }
  });

  test(`${p.name}: terminal colours are readable (3:1)`, () => {
    for (const [name, color] of Object.entries(p.ansi)) {
      if (/^(bright)?(black|white)$/i.test(name)) continue;
      const ratio = contrast(color, p.paperOld);
      assert.ok(ratio >= 3, `${name} ${color}: ${ratio.toFixed(2)}`);
    }
  });

  test(`${p.name}: every colour is a hex value`, () => {
    const t = theme(p);
    const values = [
      ...Object.entries(t.colors).filter(([k]) => k !== 'editorUnnecessaryCode.opacity').map(([, v]) => v),
      ...t.tokenColors.map((r) => r.settings.foreground),
      ...Object.values(t.semanticTokenColors).map((v) => (typeof v === 'string' ? v : v.foreground)).filter(Boolean),
    ];
    for (const v of values) assert.match(v, /^#[0-9a-f]{6}([0-9a-f]{2})?$/i, v);
  });

  test(`${p.name}: listed in package.json`, () => {
    assert.ok(pkg.contributes.themes.some((t) => t.label === p.name && t.uiTheme === (p.type === 'dark' ? 'vs-dark' : 'vs')));
  });
}
