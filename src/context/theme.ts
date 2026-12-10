import { createContext, useContext } from 'react';

export interface AlpineThemeConfig {
  bgPage: string;
  bgSection: string;
  bgSurface: string;
  accentHex: string;
  accentHoverHex: string;
  espressoHex: string;
  espressoLightHex: string;
  spotlightRgba: string;
}

export const ALPINE_THEME: AlpineThemeConfig = {
  bgPage: '#0F1413',
  bgSection: '#131918',
  bgSurface: '#192120',
  accentHex: '#4A7C6F',
  accentHoverHex: '#5E9E8E',
  espressoHex: '#9C7A5B',
  espressoLightHex: '#B58E6B',
  spotlightRgba: 'rgba(74, 124, 111, 0.14)',
};

export const ThemeContext = createContext<AlpineThemeConfig>(ALPINE_THEME);

export function useTheme() {
  return { theme: useContext(ThemeContext) };
}
