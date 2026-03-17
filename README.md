# google-material-color-palette-json

Google Material Design's color palette as a typed TypeScript/JavaScript module with full IntelliSense support.

Color values sourced from [Google Material Design Color System](https://material.io/design/color/the-color-system.html).

**[Interactive Color Palette](https://sravanrekandar.github.io/google-material-color-palette-json/)** — Browse all colors visually. Click any swatch to copy its palette accessor and hex code.

## Install

```bash
npm install google-material-color-palette-json
```

## Usage

### ESM (TypeScript / modern JavaScript)

```typescript
import palette from 'google-material-color-palette-json';

const bgColor = palette.red.shade_500;   // '#f44336'
const fgColor = palette.white;           // '#FFFFFF'
```

### CommonJS

```javascript
const { palette } = require('google-material-color-palette-json');

const bgColor = palette.red.shade_500;  // '#f44336'
const fgColor = palette.white;          // '#FFFFFF'
```

### Named Exports

```typescript
import { palette } from 'google-material-color-palette-json';
import type { MaterialColorPalette, ColorName, Shade } from 'google-material-color-palette-json';
```

### Sass / SCSS

The package includes a `_palette.scss` file with all colors as Sass variables.

```scss
@use 'google-material-color-palette-json/scss' as md;

.button {
  background-color: md.$md-red-500;
  color: md.$md-white;
}
```

Or with `@import`:

```scss
@import 'google-material-color-palette-json/scss';

.button {
  background-color: $md-red-500;
  color: $md-white;
}
```

Variable naming convention: `$md-{color}-{shade}` where color names are kebab-case (e.g. `$md-deep-purple-a200`, `$md-light-blue-500`).

## Available Colors

### Color Groups with Accent Shades (14 shades each)

`red`, `pink`, `purple`, `deepPurple`, `indigo`, `blue`, `lightBlue`, `cyan`,
`teal`, `green`, `lightGreen`, `lime`, `yellow`, `amber`, `orange`, `deepOrange`

Shades: `shade_50`, `shade_100`–`shade_900`, `shade_A100`, `shade_A200`, `shade_A400`, `shade_A700`

### Color Groups without Accent Shades (10 shades each)

`brown`, `grey`, `blueGrey`

Shades: `shade_50`, `shade_100`–`shade_900`

### Standalone Colors

`black` (`#000000`), `white` (`#FFFFFF`)

## TypeScript Types

The package exports the following types:

| Type | Description |
|---|---|
| `MaterialColorPalette` | The full palette interface |
| `ColorWithAccents` | A color group with 14 shades |
| `ColorWithoutAccents` | A color group with 10 shades |
| `ColorName` | Union of all color group names |
| `ColorNameWithAccents` | Color names that have accent shades |
| `ColorNameWithoutAccents` | Color names without accent shades |
| `Shade` | Union of all shade keys |
| `BaseShade` | Base shade keys (50–900) |
| `AccentShade` | Accent shade keys (A100–A700) |
| `HexColor` | A hex color string |

## Migration from v2

- **ESM import**: `import palette from 'google-material-color-palette-json'` (was `require()`)
- **CJS require**: `const { palette } = require('google-material-color-palette-json')`
- **UMD removed**: The `palette-umd.js` build is no longer produced. Use a bundler or ESM.
- **JSON file removed**: `lib/palette.json` is no longer shipped. Import the module instead.
- **TypeScript types**: Full type definitions are now included.
- **Node.js**: Requires Node 18+.

## License

MIT
