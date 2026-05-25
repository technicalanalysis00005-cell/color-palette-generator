#!/usr/bin/env node

// Color conversion utilities
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}

function rgbToHex(r, g, b) {
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function rgbToHsl(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;
  
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }

  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function hslToRgb(h, s, l) {
  h /= 360;
  s /= 100;
  l /= 100;
  
  let r, g, b;

  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };

    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }

  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255)
  };
}

function rgbToHsv(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  
  let h;
  const s = max === 0 ? 0 : d / max;
  const v = max;

  if (max === min) {
    h = 0;
  } else {
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }

  return { h: Math.round(h * 360), s: Math.round(s * 100), v: Math.round(v * 100) };
}

// Color scheme generators
function generateMonochromatic(baseHex, count) {
  const rgb = hexToRgb(baseHex);
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  const colors = [];
  
  for (let i = 0; i < count; i++) {
    const lightness = Math.max(10, Math.min(90, hsl.l + (i - Math.floor(count / 2)) * 15));
    const newRgb = hslToRgb(hsl.h, hsl.s, lightness);
    colors.push(rgbToHex(newRgb.r, newRgb.g, newRgb.b));
  }
  
  return colors;
}

function generateAnalogous(baseHex, count) {
  const rgb = hexToRgb(baseHex);
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  const colors = [];
  const step = 30;
  
  for (let i = 0; i < count; i++) {
    const hue = (hsl.h + (i - Math.floor(count / 2)) * step + 360) % 360;
    const newRgb = hslToRgb(hue, hsl.s, hsl.l);
    colors.push(rgbToHex(newRgb.r, newRgb.g, newRgb.b));
  }
  
  return colors;
}

function generateComplementary(baseHex) {
  const rgb = hexToRgb(baseHex);
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  const complementHue = (hsl.h + 180) % 360;
  const complementRgb = hslToRgb(complementHue, hsl.s, hsl.l);
  
  return [
    baseHex,
    rgbToHex(complementRgb.r, complementRgb.g, complementRgb.b)
  ];
}

function generateTriadic(baseHex) {
  const rgb = hexToRgb(baseHex);
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  const colors = [];
  
  for (let i = 0; i < 3; i++) {
    const hue = (hsl.h + i * 120) % 360;
    const newRgb = hslToRgb(hue, hsl.s, hsl.l);
    colors.push(rgbToHex(newRgb.r, newRgb.g, newRgb.b));
  }
  
  return colors;
}

function generateTetradic(baseHex) {
  const rgb = hexToRgb(baseHex);
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  const colors = [];
  
  for (let i = 0; i < 4; i++) {
    const hue = (hsl.h + i * 90) % 360;
    const newRgb = hslToRgb(hue, hsl.s, hsl.l);
    colors.push(rgbToHex(newRgb.r, newRgb.g, newRgb.b));
  }
  
  return colors;
}

function generateSplitComplementary(baseHex) {
  const rgb = hexToRgb(baseHex);
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  const complementHue = (hsl.h + 180) % 360;
  
  const colors = [baseHex];
  
  for (let offset of [-30, 30]) {
    const hue = (complementHue + offset + 360) % 360;
    const newRgb = hslToRgb(hue, hsl.s, hsl.l);
    colors.push(rgbToHex(newRgb.r, newRgb.g, newRgb.b));
  }
  
  return colors;
}

function generateRandomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return rgbToHex(r, g, b);
}

// Format outputs
function formatHex(colors) {
  return colors.join('\n');
}

function formatRgb(colors) {
  return colors.map(hex => {
    const rgb = hexToRgb(hex);
    return `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
  }).join('\n');
}

function formatHsl(colors) {
  return colors.map(hex => {
    const rgb = hexToRgb(hex);
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    return `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
  }).join('\n');
}

function formatHsv(colors) {
  return colors.map(hex => {
    const rgb = hexToRgb(hex);
    const hsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
    return `hsv(${hsv.h}, ${hsv.s}%, ${hsv.v}%)`;
  }).join('\n');
}

function formatJson(colors) {
  return JSON.stringify(colors, null, 2);
}

function formatCss(colors) {
  let css = ':root {\n';
  colors.forEach((color, i) => {
    css += `  --color-${i + 1}: ${color};\n`;
  });
  css += '}';
  return css;
}

function formatScss(colors) {
  let scss = '';
  colors.forEach((color, i) => {
    scss += `$color-${i + 1}: ${color};\n`;
  });
  return scss;
}

function formatTailwind(colors) {
  let config = 'module.exports = {\n  theme: {\n    extend: {\n      colors: {\n';
  colors.forEach((color, i) => {
    config += `        'palette-${i + 1}': '${color}',\n`;
  });
  config += '      }\n    }\n  }\n}';
  return config;
}

function previewColors(colors) {
  console.log('\nColor Preview:');
  colors.forEach((color, i) => {
    const rgb = hexToRgb(color);
    const ansi = `\x1b[48;2;${rgb.r};${rgb.g};${rgb.b}m`;
    const reset = '\x1b[0m';
    console.log(`${ansi}    ${reset} ${color}`);
  });
  console.log('');
}

function showAllFormats(colors) {
  console.log('=== HEX ===');
  console.log(formatHex(colors));
  console.log('\n=== RGB ===');
  console.log(formatRgb(colors));
  console.log('\n=== HSL ===');
  console.log(formatHsl(colors));
  console.log('\n=== HSV ===');
  console.log(formatHsv(colors));
  console.log('\n=== JSON ===');
  console.log(formatJson(colors));
  console.log('\n=== CSS ===');
  console.log(formatCss(colors));
  console.log('\n=== SCSS ===');
  console.log(formatScss(colors));
  console.log('\n=== Tailwind ===');
  console.log(formatTailwind(colors));
}

function showHelp() {
  console.log(`
Color Palette Generator v1.0.0

Usage: color-palette [options]

Options:
  -b, --base <color>        Base color in HEX format (e.g., "#3498db")
  -s, --scheme <type>       Color scheme: monochromatic, analogous, complementary,
                            triadic, tetradic, split-complementary
  -c, --count <number>      Number of colors to generate (default: 5)
  -f, --format <type>       Output format: hex, rgb, hsl, hsv, json, css, scss, tailwind
  -r, --random              Generate random base color
  -a, --all-formats         Show color in all formats
  --no-preview              Disable terminal color preview
  -h, --help                Show this help message
  --version                 Show version number

Examples:
  color-palette --base "#3498db" --scheme complementary
  color-palette --base "#e74c3c" --scheme analogous --count 5
  color-palette --base "#2ecc71" --scheme triadic --format css
  color-palette --random --scheme tetradic
`);
}

// Parse arguments
const args = process.argv.slice(2);
let baseColor = null;
let scheme = 'monochromatic';
let count = 5;
let format = 'hex';
let random = false;
let allFormats = false;
let preview = true;

for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  
  if (arg === '-h' || arg === '--help') {
    showHelp();
    process.exit(0);
  } else if (arg === '--version') {
    console.log('1.0.0');
    process.exit(0);
  } else if (arg === '-b' || arg === '--base') {
    baseColor = args[++i];
  } else if (arg === '-s' || arg === '--scheme') {
    scheme = args[++i];
  } else if (arg === '-c' || arg === '--count') {
    count = parseInt(args[++i], 10);
  } else if (arg === '-f' || arg === '--format') {
    format = args[++i];
  } else if (arg === '-r' || arg === '--random') {
    random = true;
  } else if (arg === '-a' || arg === '--all-formats') {
    allFormats = true;
  } else if (arg === '--no-preview') {
    preview = false;
  }
}

// Generate palette
if (random) {
  baseColor = generateRandomColor();
  console.log(`Random base color: ${baseColor}`);
}

if (!baseColor) {
  console.error('Error: Base color is required. Use --base or --random');
  process.exit(1);
}

let colors = [];

switch (scheme) {
  case 'monochromatic':
    colors = generateMonochromatic(baseColor, count);
    break;
  case 'analogous':
    colors = generateAnalogous(baseColor, count);
    break;
  case 'complementary':
    colors = generateComplementary(baseColor);
    break;
  case 'triadic':
    colors = generateTriadic(baseColor);
    break;
  case 'tetradic':
    colors = generateTetradic(baseColor);
    break;
  case 'split-complementary':
    colors = generateSplitComplementary(baseColor);
    break;
  default:
    console.error(`Error: Unknown scheme "${scheme}"`);
    process.exit(1);
}

if (preview) {
  previewColors(colors);
}

if (allFormats) {
  showAllFormats(colors);
} else {
  switch (format) {
    case 'hex':
      console.log(formatHex(colors));
      break;
    case 'rgb':
      console.log(formatRgb(colors));
      break;
    case 'hsl':
      console.log(formatHsl(colors));
      break;
    case 'hsv':
      console.log(formatHsv(colors));
      break;
    case 'json':
      console.log(formatJson(colors));
      break;
    case 'css':
      console.log(formatCss(colors));
      break;
    case 'scss':
      console.log(formatScss(colors));
      break;
    case 'tailwind':
      console.log(formatTailwind(colors));
      break;
    default:
      console.error(`Error: Unknown format "${format}"`);
      process.exit(1);
  }
}
