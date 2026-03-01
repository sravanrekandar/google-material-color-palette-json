import { writeFileSync, mkdirSync } from 'fs';
import { resolve, dirname } from 'path';
import { palette } from '../src/palette';

function camelToKebab(str: string): string {
  return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
}

function formatShade(shade: string): string {
  return shade.replace('shade_', '').toLowerCase();
}

const outputPath = resolve(import.meta.dirname, '../dist/_palette.scss');

const lines: string[] = [
  '// Google Material Design Color Palette — Sass Variables',
  '// Auto-generated. Do not edit manually.',
  '',
];

for (const [colorName, value] of Object.entries(palette)) {
  const kebabName = camelToKebab(colorName);

  if (typeof value === 'string') {
    // standalone color (black, white)
    lines.push(`$md-${kebabName}: ${value.toLowerCase()};`);
    continue;
  }

  lines.push(`// ${kebabName}`);
  for (const [shade, hex] of Object.entries(value)) {
    const shadeKey = formatShade(shade);
    lines.push(`$md-${kebabName}-${shadeKey}: ${(hex as string).toLowerCase()};`);
  }
  lines.push('');
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, lines.join('\n') + '\n');
console.log('Successfully created: dist/_palette.scss');
