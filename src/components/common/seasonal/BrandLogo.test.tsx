import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrandLogo } from './BrandLogo';
import { SeasonalThemeContext } from './SeasonalThemeCore';
import {
  DEFAULT_SEASONAL_THEME,
  SEASONAL_LOGO_PATH
} from '@interfaces/seasonal-theme';

describe('BrandLogo', () => {
  it('renders fallbackSrc when seasonal theme provider is absent', () => {
    render(<BrandLogo fallbackSrc='/logo.jpg' alt='SRYTAL Logo' />);
    const img = screen.getByAltText('SRYTAL Logo');
    expect(img).toHaveAttribute('src', '/logo.jpg');
    expect(img).not.toHaveClass('seasonal-logo-glow');
  });

  it('switches to /logosnow.png when seasonal snow mode is active', () => {
    render(
      <SeasonalThemeContext.Provider
        value={{
          config: { ...DEFAULT_SEASONAL_THEME, enabled: true },
          isSnowActive: true,
          isLoading: false,
          resolveLogo: () => SEASONAL_LOGO_PATH
        }}
      >
        <BrandLogo fallbackSrc='/logo.jpg' alt='SRYTAL Logo' surface='light' />
      </SeasonalThemeContext.Provider>
    );

    const img = screen.getByAltText('SRYTAL Logo');
    expect(img).toHaveAttribute('src', '/logosnow.png');
    expect(img).toHaveClass('seasonal-logo-glow');
  });

  it('falls back to fallbackSrc if the seasonal logo fails to load', () => {
    render(
      <SeasonalThemeContext.Provider
        value={{
          config: { ...DEFAULT_SEASONAL_THEME, enabled: true },
          isSnowActive: true,
          isLoading: false,
          resolveLogo: () => '/missing-logo.png'
        }}
      >
        <BrandLogo fallbackSrc='/logo.jpg' alt='SRYTAL Logo' />
      </SeasonalThemeContext.Provider>
    );

    const img = screen.getByAltText('SRYTAL Logo');
    expect(img).toHaveAttribute('src', '/missing-logo.png');

    fireEvent.error(img);
    expect(img).toHaveAttribute('src', '/logo.jpg');
    expect(img).not.toHaveClass('seasonal-logo-glow');
  });
});
