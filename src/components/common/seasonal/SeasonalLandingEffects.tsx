import React, { useEffect, useState } from 'react';
import {
  IconSnowflake,
  IconPlayerPause,
  IconPlayerPlay
} from '@tabler/icons-react';
import { useSeasonalTheme } from './SeasonalThemeContext';
import SnowfallCanvas from './SnowfallCanvas';
import FestiveLightsGarland from './FestiveLightsGarland';
import { FloatingSnowmanCompanion } from './WinterScene';

export const SeasonalLandingEffects: React.FC = () => {
  const { config, isSnowActive } = useSeasonalTheme();
  const [snowPaused, setSnowPaused] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (!isSnowActive) return;

    const handleScroll = () => {
      const scrollTop =
        window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(ratio * 100);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isSnowActive]);

  if (!isSnowActive) return null;

  const isSnowfallEnabled = config.showSnowfall ?? true;

  return (
    <>
      {config.showFrost && (
        <div
          aria-hidden='true'
          className='pointer-events-none fixed top-0 left-0 z-[60] h-[2px] bg-gradient-to-r from-sky-300 via-indigo-300 to-violet-400 shadow-[0_0_12px_rgba(125,211,252,0.75)] transition-[width] duration-75'
          style={{ width: `${scrollProgress}%` }}
        />
      )}

      {config.showFrost && (
        <div
          aria-hidden='true'
          className='seasonal-aurora-overlay pointer-events-none fixed inset-x-0 top-0 h-[62vh] z-10'
        />
      )}

      {isSnowfallEnabled && (
        <SnowfallCanvas
          intensity={config.intensity}
          zIndex={40}
          interactive
          celestial
          paused={snowPaused}
        />
      )}

      {config.showLights && (
        <div className='pointer-events-none fixed inset-x-0 top-0 z-50'>
          <FestiveLightsGarland />
        </div>
      )}

      {config.showSnowman && <FloatingSnowmanCompanion />}

      {isSnowfallEnabled && (
        <button
          type='button'
          onClick={() => setSnowPaused(prev => !prev)}
          aria-label={
            snowPaused ? 'Resume snow animation' : 'Pause snow animation'
          }
          title={snowPaused ? 'Resume snow' : 'Pause snow'}
          className='fixed bottom-6 left-4 md:left-auto md:right-[84px] sm:bottom-8 z-40 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-slate-900/75 hover:bg-slate-800/90 border border-sky-200/25 hover:border-sky-200/50 text-sky-100/85 hover:text-white text-[11px] font-medium backdrop-blur-md shadow-lg transition-all duration-200 cursor-pointer'
        >
          <IconSnowflake
            size={13}
            className={`text-sky-300 ${snowPaused ? '' : 'animate-spin'}`}
            style={{ animationDuration: '9s' }}
          />
          {snowPaused ? (
            <IconPlayerPlay size={12} />
          ) : (
            <IconPlayerPause size={12} />
          )}
        </button>
      )}
    </>
  );
};

export default SeasonalLandingEffects;
