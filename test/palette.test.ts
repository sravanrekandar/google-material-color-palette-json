import { readFileSync } from 'fs';
import { resolve } from 'path';
import { describe, it, expect } from 'vitest';
import palette, {
  type MaterialColorPalette,
  type BaseShade,
  type AccentShade,
} from '../src/index';

const COLOR_NAMES_WITH_ACCENTS = [
  'red', 'pink', 'purple', 'deepPurple',
  'indigo', 'blue', 'lightBlue', 'cyan',
  'teal', 'green', 'lightGreen', 'lime',
  'yellow', 'amber', 'orange', 'deepOrange',
] as const;

const COLOR_NAMES_WITHOUT_ACCENTS = [
  'brown', 'grey', 'blueGrey',
] as const;

const BASE_SHADES: BaseShade[] = [
  'shade_50', 'shade_100', 'shade_200', 'shade_300', 'shade_400',
  'shade_500', 'shade_600', 'shade_700', 'shade_800', 'shade_900',
];

const ACCENT_SHADES: AccentShade[] = [
  'shade_A100', 'shade_A200', 'shade_A400', 'shade_A700',
];

const HEX_COLOR_REGEX = /^#[0-9a-fA-F]{6}$/;

describe('Material Color Palette', () => {
  describe('structure', () => {
    it('exports a default palette object', () => {
      expect(palette).toBeDefined();
      expect(typeof palette).toBe('object');
    });

    it('has 21 keys (19 color groups + black + white)', () => {
      expect(Object.keys(palette)).toHaveLength(21);
    });

    it('has black and white as standalone hex strings', () => {
      expect(palette.black).toBe('#000000');
      expect(palette.white).toBe('#FFFFFF');
    });
  });

  describe('color groups with accent shades', () => {
    it.each(COLOR_NAMES_WITH_ACCENTS)(
      '%s has 14 shades (10 base + 4 accent)',
      (colorName) => {
        const group = palette[colorName];
        expect(Object.keys(group)).toHaveLength(14);
      },
    );

    it.each(COLOR_NAMES_WITH_ACCENTS)(
      '%s has all base shades as valid hex colors',
      (colorName) => {
        const group = palette[colorName];
        for (const shade of BASE_SHADES) {
          expect(group[shade]).toMatch(HEX_COLOR_REGEX);
        }
      },
    );

    it.each(COLOR_NAMES_WITH_ACCENTS)(
      '%s has all accent shades as valid hex colors',
      (colorName) => {
        const group = palette[colorName];
        for (const shade of ACCENT_SHADES) {
          expect(group[shade]).toMatch(HEX_COLOR_REGEX);
        }
      },
    );
  });

  describe('color groups without accent shades', () => {
    it.each(COLOR_NAMES_WITHOUT_ACCENTS)(
      '%s has 10 base shades only',
      (colorName) => {
        const group = palette[colorName];
        expect(Object.keys(group)).toHaveLength(10);
      },
    );

    it.each(COLOR_NAMES_WITHOUT_ACCENTS)(
      '%s has all base shades as valid hex colors',
      (colorName) => {
        const group = palette[colorName];
        for (const shade of BASE_SHADES) {
          expect(group[shade]).toMatch(HEX_COLOR_REGEX);
        }
      },
    );

    it.each(COLOR_NAMES_WITHOUT_ACCENTS)(
      '%s does NOT have accent shades',
      (colorName) => {
        const group = palette[colorName] as Record<string, string>;
        for (const shade of ACCENT_SHADES) {
          expect(group[shade]).toBeUndefined();
        }
      },
    );
  });

  describe('specific known values (regression)', () => {
    it('palette.red.shade_500 === #f44336', () => {
      expect(palette.red.shade_500).toBe('#f44336');
    });

    it('palette.deepPurple.shade_A200 === #7c4dff', () => {
      expect(palette.deepPurple.shade_A200).toBe('#7c4dff');
    });

    it('palette.blue.shade_500 === #2196f3', () => {
      expect(palette.blue.shade_500).toBe('#2196f3');
    });

    it('palette.grey.shade_500 === #9e9e9e', () => {
      expect(palette.grey.shade_500).toBe('#9e9e9e');
    });

    it('palette.amber.shade_A700 === #ffab00', () => {
      expect(palette.amber.shade_A700).toBe('#ffab00');
    });
  });

  describe('type safety', () => {
    it('palette satisfies MaterialColorPalette', () => {
      const _check: MaterialColorPalette = palette;
      expect(_check).toBe(palette);
    });
  });
});

describe('SCSS Variables', () => {
  const scssPath = resolve(import.meta.dirname, '../dist/_palette.scss');
  let scss: string;

  try {
    scss = readFileSync(scssPath, 'utf-8');
  } catch {
    scss = '';
  }

  it('dist/_palette.scss exists and is non-empty', () => {
    expect(scss.length).toBeGreaterThan(0);
  });

  it('contains the header comment', () => {
    expect(scss).toContain('// Google Material Design Color Palette');
  });

  it('contains 256 Sass variable declarations', () => {
    const matches = scss.match(/^\$md-/gm);
    expect(matches).toHaveLength(256);
  });

  it('contains expected red-500 variable', () => {
    expect(scss).toContain('$md-red-500: #f44336;');
  });

  it('contains expected deep-purple-a200 variable', () => {
    expect(scss).toContain('$md-deep-purple-a200: #7c4dff;');
  });

  it('contains black and white variables', () => {
    expect(scss).toContain('$md-black: #000000;');
    expect(scss).toContain('$md-white: #ffffff;');
  });

  it('uses kebab-case for multi-word color names', () => {
    expect(scss).toContain('$md-light-blue-500:');
    expect(scss).toContain('$md-deep-orange-500:');
    expect(scss).toContain('$md-blue-grey-500:');
    expect(scss).toContain('$md-light-green-500:');
  });
});
