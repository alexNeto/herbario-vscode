# Herbário for VS Code

Light and dark themes that look like an old herbarium book: aged paper, iron-gall ink and faded pigments.

- **Herbário Light**: aged paper and ink, for daylight.
- **Herbário Lighter**: the same paper in brighter light.
- **Herbário Dark**: the same book read by lamplight.
- **Herbário Darker**: a deeper night, for dim rooms.

Every colour in the editor meets WCAG AA contrast (4.5:1) against the background. Red, green and ochre mark state (errors, additions, changes) and stay quiet everywhere else.

Part of the Herbário family, with the same palette as the [Herbário CSS theme](https://github.com/alexNeto/herbario-css).

## Install

- **VS Code Marketplace:** search for “Herbário” in the Extensions view.
- **Open VSX** (VSCodium and other editors): search for “Herbário”.
- **By hand:** download `herbario-theme-<version>.vsix` from the [GitHub releases](../../releases), then run **Extensions: Install from VSIX…**.

Then open **Preferences: Color Theme** and pick one of the four Herbário themes.

## Fonts

A colour theme can't set fonts. A quiet monospace suits it best, for example:

```json
{
  "editor.fontFamily": "'IBM Plex Mono', 'JetBrains Mono', monospace",
  "editor.fontLigatures": false
}
```

## Develop

```sh
npm install
npm run build   # src/ → themes/
npm test        # contrast and format checks
```

The palettes live in `src/palettes.mjs` and the mapping to VS Code colours in `src/theme.mjs`. Press <kbd>F5</kbd> in VS Code to try the themes in a new window (run `npm run build` first).

## License

[MIT](LICENSE)
