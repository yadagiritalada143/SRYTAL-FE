import React, { useEffect, useMemo } from 'react';
import {
  DEFAULT_SEASONAL_THEME,
  SEASONAL_LOGO_PATH,
  SEASONAL_THEME_STORAGE_KEY,
  SeasonalThemeConfig
} from '@interfaces/seasonal-theme';
import { useGetSeasonalTheme } from '@hooks/queries/useCommonQueries';
import {
  SeasonalThemeContext,
  SeasonalThemeContextValue,
  useSeasonalTheme
} from './SeasonalThemeCore';
import './seasonal.css';

const readCachedTheme = (): SeasonalThemeConfig | null => {
  try {
    const raw = localStorage.getItem(SEASONAL_THEME_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SeasonalThemeConfig>;
    if (typeof parsed.enabled !== 'boolean') return null;
    return {
      ...DEFAULT_SEASONAL_THEME,
      ...parsed
    };
  } catch {
    return null;
  }
};

export const SeasonalThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children
}) => {
  const { data, isLoading } = useGetSeasonalTheme();
  const cached = useMemo(() => readCachedTheme(), []);

  const config: SeasonalThemeConfig = useMemo(() => {
    if (data) {
      return {
        ...DEFAULT_SEASONAL_THEME,
        ...data,
        seasonalLogo: data.seasonalLogo || SEASONAL_LOGO_PATH
      };
    }
    return cached ?? DEFAULT_SEASONAL_THEME;
  }, [data, cached]);

  useEffect(() => {
    if (!data) return;
    try {
      localStorage.setItem(
        SEASONAL_THEME_STORAGE_KEY,
        JSON.stringify({
          ...DEFAULT_SEASONAL_THEME,
          ...data,
          seasonalLogo: data.seasonalLogo || SEASONAL_LOGO_PATH
        })
      );
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [data]);

  const value = useMemo<SeasonalThemeContextValue>(() => {
    const isSnowActive = Boolean(config.enabled);
    return {
      config,
      isSnowActive,
      isLoading,
      resolveLogo: (fallbackLogo: string) =>
        isSnowActive ? config.seasonalLogo || SEASONAL_LOGO_PATH : fallbackLogo
    };
  }, [config, isLoading]);

  return (
    <SeasonalThemeContext.Provider value={value}>
      {children}
    </SeasonalThemeContext.Provider>
  );
};

export { useSeasonalTheme };
