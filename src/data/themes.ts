export type ThemeId = 'void' | 'chrome' | 'solar';

export interface ThemeMeta {
  id: ThemeId;
  label: string;
  title: string;
  bgHex: string;
  accentHex: string;
  themeColorMeta: string;
}

export const THEMES: ThemeMeta[] = [
  {
    id: 'void',
    label: 'VOID',
    title: 'Void — Dark Spatial Lab',
    bgHex: '#07080A',
    accentHex: '#C6FF3D',
    themeColorMeta: '#07080A',
  },
  {
    id: 'chrome',
    label: 'CHROME',
    title: 'Chrome — Silver Clean-Lab',
    bgHex: '#E9ECEF',
    accentHex: '#FF4B1F',
    themeColorMeta: '#E9ECEF',
  },
  {
    id: 'solar',
    label: 'SOLAR',
    title: 'Solar — Warm Amber Mission',
    bgHex: '#0C0907',
    accentHex: '#FFB020',
    themeColorMeta: '#0C0907',
  },
];

export const THEME_STORAGE_KEY = 'orvilo-theme';
export const REDUCE_MOTION_KEY = 'orvilo-reduce-motion';
export const SOUND_ENABLED_KEY = 'orvilo-sound-enabled';
export const DEBUG_FPS_KEY = 'orvilo-debug-fps';
