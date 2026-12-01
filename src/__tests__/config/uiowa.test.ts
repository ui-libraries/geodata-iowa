import { afterEach, describe, expect, it } from 'vitest';
import {
  DEFAULT_ACCENT_PALETTE,
  DEFAULT_MAP_COLORS,
  THEME_ACCENT_SHADES,
  applyThemeToDom,
  getActiveAccentColor,
  getActiveMapColors,
  getThemeColorScheme,
  getThemeConfig,
} from '../../config/institution';

describe('GeoData @ Iowa theme', () => {
  afterEach(() => {
    // Return the document to the reference starter used by other tests.
    applyThemeToDom('opengeometadata');
  });

  it('scopes every API request to University of Iowa records', () => {
    const { api } = getThemeConfig('uiowa');
    expect(api.default_query_params).toEqual([
      'include_filters[schema_provider_s][]=University of Iowa',
    ]);
  });

  it('uses the dark scheme with a complete gold accent and map palette', () => {
    const theme = getThemeConfig('uiowa');
    expect(getThemeColorScheme('uiowa')).toBe('dark');
    for (const shade of THEME_ACCENT_SHADES) {
      expect(theme.branding?.accent_palette?.[shade]).toMatch(
        /^#[0-9A-F]{6}$/i
      );
    }
    expect(theme.map?.colors?.hex_ramp).toHaveLength(10);
  });

  it('writes the accent palette as Tailwind blue variables and clears them for other themes', () => {
    const root = document.documentElement;
    applyThemeToDom('uiowa');
    expect(root.dataset.accent).toBe('custom');
    expect(root.style.getPropertyValue('--tw-blue-600')).toBe('255 205 0');
    expect(root.style.getPropertyValue('--tw-blue-600-solid')).toBe(
      '255 205 0'
    );
    expect(root.style.getPropertyValue('--map-pin-bg')).toBe('#FFCD00');

    applyThemeToDom('opengeometadata');
    expect(root.dataset.accent).toBeUndefined();
    expect(root.style.getPropertyValue('--tw-blue-600')).toBe('');
  });
});

describe('theme color helpers', () => {
  it('fall back to the shipped blue defaults for themes without colors', () => {
    // Unit tests run with the OpenGeoMetadata starter as the active theme.
    expect(getActiveMapColors()).toEqual(DEFAULT_MAP_COLORS);
    expect(getActiveAccentColor('600')).toBe(DEFAULT_ACCENT_PALETTE['600']);
  });
});
