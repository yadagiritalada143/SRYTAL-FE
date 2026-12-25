import { createContext, useContext } from 'react';
import {
  DEFAULT_SEASONAL_THEME,
  SeasonalThemeConfig
} from '@interfaces/seasonal-theme';

export interface SeasonalThemeContextValue {
  config: SeasonalThemeConfig;
  isSnowActive: boolean;
  isLoading: boolean;
  resolveLogo: (fallbackLogo: string) => string;
}

export const defaultSeasonalContextValue: SeasonalThemeContextValue = {
  config: DEFAULT_SEASONAL_THEME,
  isSnowActive: false,
  isLoading: false,
  resolveLogo: (fallbackLogo: string) => fallbackLogo
};

export const SeasonalThemeContext = createContext<SeasonalThemeContextValue>(
  defaultSeasonalContextValue
);

export const useSeasonalTheme = (): SeasonalThemeContextValue =>
  useContext(SeasonalThemeContext);
