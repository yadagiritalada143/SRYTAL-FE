export type SnowIntensity = 'light' | 'medium' | 'heavy';

export interface SeasonalThemeConfig {
  scope?: string;
  enabled: boolean;
  theme: 'winter-snow';
  intensity: SnowIntensity;
  showSnowfall: boolean;
  showSnowman: boolean;
  showLights: boolean;
  showBanner: boolean;
  showFrost: boolean;
  bannerText: string;
  seasonalLogo: string;
  createdAt?: string;
  updatedAt?: string;
}

export const SEASONAL_LOGO_PATH = '/logosnow.png';

export const DEFAULT_SEASONAL_THEME: SeasonalThemeConfig = {
  scope: 'global',
  enabled: false,
  theme: 'winter-snow',
  intensity: 'medium',
  showSnowfall: true,
  showSnowman: true,
  showLights: true,
  showBanner: true,
  showFrost: true,
  bannerText: '',
  seasonalLogo: SEASONAL_LOGO_PATH
};

export const SEASONAL_THEME_STORAGE_KEY = 'srytal_seasonal_theme_cache_v1';

export const getDefaultBannerText = (): string => {
  const now = new Date();
  const nextYear =
    now.getMonth() >= 9 ? now.getFullYear() + 1 : now.getFullYear();
  return `Season's Greetings & Happy New Year ${nextYear}!`;
};
