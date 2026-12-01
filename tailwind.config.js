/** @type {import('tailwindcss').Config} */
const defaultColors = require('tailwindcss/colors');

/*
 * Color-scheme support.
 *
 * Every palette color is emitted as `rgb(var(--tw-<family>-<shade>, <default>))`
 * so light themes render the stock Tailwind values with no extra CSS. When a
 * theme sets `branding.color_scheme: dark`, `applyThemeToDom` writes
 * `data-color-scheme="dark"` on <html> and the base layer below swaps in an
 * inverted ramp (50 <-> 950, 100 <-> 900, ...). Neutral families share a
 * charcoal ramp tuned for dark surfaces.
 *
 * Solid backgrounds (500+) keep their original values in dark mode so
 * `bg-blue-600 text-white` buttons and `bg-slate-900` overlays stay legible.
 */

const SHADES = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'];
const NEUTRAL_FAMILIES = ['slate', 'gray', 'zinc', 'neutral', 'stone'];
const CHROMATIC_FAMILIES = [
  'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal',
  'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose',
];
const FAMILIES = [...NEUTRAL_FAMILIES, ...CHROMATIC_FAMILIES];

// Charcoal ramp used for every neutral family in dark mode (index = shade).
const DARK_NEUTRAL_RAMP = {
  50: '#202020',
  100: '#2a2a2a',
  200: '#383838',
  300: '#4a4a4a',
  400: '#8c8c8c',
  500: '#a8a8a8',
  600: '#c4c4c4',
  700: '#d6d6d6',
  800: '#e6e6e6',
  900: '#f2f2f2',
  950: '#fafafa',
};

function hexToChannels(hex) {
  const value = hex.replace('#', '');
  const full = value.length === 3 ? value.split('').map((c) => c + c).join('') : value;
  const int = parseInt(full, 16);
  return `${(int >> 16) & 255} ${(int >> 8) & 255} ${int & 255}`;
}

function varColor(name, fallbackHex) {
  return `rgb(var(${name}, ${hexToChannels(fallbackHex)}) / <alpha-value>)`;
}

function paletteFor(family, { solidBackgrounds = false } = {}) {
  const palette = {};
  SHADES.forEach((shade, index) => {
    const fallback = defaultColors[family][shade];
    const solid = solidBackgrounds && index >= SHADES.indexOf('500');
    palette[shade] = varColor(
      solid ? `--tw-${family}-${shade}-solid` : `--tw-${family}-${shade}`,
      fallback
    );
  });
  return palette;
}

function buildPalettes(options) {
  return Object.fromEntries(FAMILIES.map((family) => [family, paletteFor(family, options)]));
}

function darkSchemeVariables() {
  const vars = {};
  NEUTRAL_FAMILIES.forEach((family) => {
    SHADES.forEach((shade) => {
      vars[`--tw-${family}-${shade}`] = hexToChannels(DARK_NEUTRAL_RAMP[shade]);
    });
  });
  CHROMATIC_FAMILIES.forEach((family) => {
    SHADES.forEach((shade, index) => {
      const mirrored = SHADES[SHADES.length - 1 - index];
      vars[`--tw-${family}-${shade}`] = hexToChannels(defaultColors[family][mirrored]);
    });
  });
  // Opaque white panels follow the theme surface. Translucent white overlays
  // on dark chrome (bg-white/10, bg-white/20) are restored in theme.css.
  vars['--tw-white-surface'] = 'var(--color-surface-rgb, 26 26 26)';
  return vars;
}

const textPalettes = buildPalettes();
const backgroundPalettes = buildPalettes({ solidBackgrounds: true });

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}', './app/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ...textPalettes,
        brand: 'rgb(var(--color-primary) / <alpha-value>)',
        'brand-active': 'rgb(var(--color-active) / <alpha-value>)',
        'on-brand': 'rgb(var(--color-on-primary, 255 255 255) / <alpha-value>)',
      },
      ringOffsetColor: {
        DEFAULT: 'rgb(var(--tw-white-surface, 255 255 255))',
      },
      backgroundColor: {
        ...backgroundPalettes,
        white: 'rgb(var(--tw-white-surface, 255 255 255) / <alpha-value>)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    function colorSchemePlugin({ addBase }) {
      addBase({
        ':root[data-color-scheme="dark"]': {
          ...darkSchemeVariables(),
          colorScheme: 'dark',
        },
      });
    },
  ],
};
