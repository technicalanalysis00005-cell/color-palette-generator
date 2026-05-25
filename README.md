# Color Palette Generator

A command-line tool for generating beautiful color palettes with various color schemes and export formats.

## Features

- **Multiple color schemes**: Monochromatic, Analogous, Complementary, Triadic, Tetradic, Split-Complementary
- **Color formats**: HEX, RGB, HSL, HSV
- **Export formats**: JSON, CSS, SCSS, Tailwind config
- **Random palette generation**: Get inspired with random color combinations
- **Color harmony rules**: Based on color theory principles
- **Preview in terminal**: See colors directly in your terminal with ANSI colors

## Installation

```bash
npm install -g color-palette-generator
```

Or use directly with npx:

```bash
npx color-palette-generator --base "#3498db" --scheme complementary
```

## Usage

### Generate complementary colors
```bash
color-palette --base "#3498db" --scheme complementary
```

### Generate analogous palette
```bash
color-palette --base "#e74c3c" --scheme analogous --count 5
```

### Export to CSS
```bash
color-palette --base "#2ecc71" --scheme triadic --format css > colors.css
```

### Export to Tailwind config
```bash
color-palette --base "#9b59b6" --scheme tetradic --format tailwind > tailwind-colors.js
```

### Random palette
```bash
color-palette --random --count 6
```

### Show all formats
```bash
color-palette --base "#f39c12" --scheme monochromatic --all-formats
```

## Options

- `-b, --base <color>` - Base color in HEX format (e.g., "#3498db")
- `-s, --scheme <type>` - Color scheme: monochromatic, analogous, complementary, triadic, tetradic, split-complementary
- `-c, --count <number>` - Number of colors to generate (default: 5)
- `-f, --format <type>` - Output format: hex, rgb, hsl, hsv, json, css, scss, tailwind
- `-r, --random` - Generate random base color
- `-a, --all-formats` - Show color in all formats
- `--no-preview` - Disable terminal color preview
- `-h, --help` - Show help message
- `--version` - Show version number

## Color Schemes

- **Monochromatic**: Variations of a single hue (different shades and tints)
- **Analogous**: Colors adjacent on the color wheel (harmonious)
- **Complementary**: Colors opposite on the color wheel (high contrast)
- **Triadic**: Three colors evenly spaced on the color wheel
- **Tetradic**: Four colors forming a rectangle on the color wheel
- **Split-Complementary**: Base color + two colors adjacent to its complement

## Examples

### Generate a monochromatic palette for a blue theme
```bash
color-palette --base "#2c3e50" --scheme monochromatic --count 7 --format css
```

### Create a triadic palette and export to JSON
```bash
color-palette --base "#e67e22" --scheme triadic --format json > palette.json
```

### Random palette for inspiration
```bash
color-palette --random --scheme analogous --count 5 --all-formats
```

## Output Examples

### HEX format
```
#3498db
#2980b9
#5dade2
#85c1e9
#aed6f1
```

### CSS format
```css
:root {
  --color-1: #3498db;
  --color-2: #2980b9;
  --color-3: #5dade2;
  --color-4: #85c1e9;
  --color-5: #aed6f1;
}
```

### Tailwind format
```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        'palette-1': '#3498db',
        'palette-2': '#2980b9',
        'palette-3': '#5dade2',
        'palette-4': '#85c1e9',
        'palette-5': '#aed6f1',
      }
    }
  }
}
```

## License

MIT
