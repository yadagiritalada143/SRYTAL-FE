import React, { CSSProperties, useEffect, useState } from 'react';
import { useSeasonalTheme } from './SeasonalThemeCore';

interface BrandLogoProps {
  fallbackSrc: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  surface?: 'dark' | 'light';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  fallbackSrc,
  alt,
  className = '',
  style,
  surface = 'dark'
}) => {
  const { isSnowActive, resolveLogo } = useSeasonalTheme();
  const [loadFailed, setLoadFailed] = useState(false);

  const seasonalSrc = resolveLogo(fallbackSrc);
  const src = loadFailed ? fallbackSrc : seasonalSrc;
  const usingSeasonal = isSnowActive && !loadFailed;

  useEffect(() => {
    setLoadFailed(false);
  }, [seasonalSrc]);

  const seasonalStyle: CSSProperties | undefined = usingSeasonal
    ? {
        backgroundColor: '#000000',
        border:
          surface === 'light'
            ? '1px solid rgba(139, 92, 246, 0.35)'
            : '1px solid rgba(196, 181, 253, 0.28)',
        padding: 0,
        borderRadius: style?.borderRadius ?? 10,
        objectFit: 'contain'
      }
    : undefined;

  return (
    <img
      src={src}
      alt={alt}
      onError={() => {
        if (isSnowActive && !loadFailed) {
          setLoadFailed(true);
        }
      }}
      className={`${className} ${usingSeasonal ? 'seasonal-logo-glow' : ''}`}
      style={{
        ...style,
        ...seasonalStyle
      }}
    />
  );
};

export default BrandLogo;
