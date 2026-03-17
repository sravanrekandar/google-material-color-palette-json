import { writeFileSync, mkdirSync } from 'fs';
import { resolve, dirname } from 'path';
import { palette } from '../src/palette';

function camelToKebab(str: string): string {
  return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
}

function formatShade(shade: string): string {
  return shade.replace('shade_', '').toLowerCase();
}

const scssPath = resolve(import.meta.dirname, '../dist/_palette.scss');
const cssPath = resolve(import.meta.dirname, '../dist/palette.css');

const scssLines: string[] = [
  '// Google Material Design Color Palette — Sass Variables',
  '// Auto-generated. Do not edit manually.',
  '',
];

const cssLines: string[] = [
  '/* Google Material Design Color Palette — CSS Utility Classes */',
  '/* Auto-generated. Do not edit manually. */',
  '',
];

for (const [colorName, value] of Object.entries(palette)) {
  const kebabName = camelToKebab(colorName);

  if (typeof value === 'string') {
    // standalone color (black, white)
    scssLines.push(`$md-${kebabName}: ${value.toLowerCase()};`);
    cssLines.push(`.palette-${kebabName} { color: ${value.toLowerCase()}; }`);
    cssLines.push(`.palette-${kebabName}-bg { background-color: ${value.toLowerCase()}; }`);
    continue;
  }

  scssLines.push(`// ${kebabName}`);
  cssLines.push(`/* ${kebabName} */`);
  for (const [shade, hex] of Object.entries(value)) {
    const shadeKey = formatShade(shade);
    scssLines.push(`$md-${kebabName}-${shadeKey}: ${(hex as string).toLowerCase()};`);
    cssLines.push(`.palette-${kebabName}-${shadeKey} { color: ${(hex as string).toLowerCase()}; }`);
    cssLines.push(`.palette-${kebabName}-${shadeKey}-bg { background-color: ${(hex as string).toLowerCase()}; }`);
  }
  scssLines.push('');
  cssLines.push('');
}

mkdirSync(dirname(scssPath), { recursive: true });
writeFileSync(scssPath, scssLines.join('\n') + '\n');
writeFileSync(cssPath, cssLines.join('\n') + '\n');
console.log('Successfully created: dist/_palette.scss');
console.log('Successfully created: dist/palette.css');
