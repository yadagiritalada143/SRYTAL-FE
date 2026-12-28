import React, { useState } from 'react';
import { IconSnowflake, IconStar, IconX } from '@tabler/icons-react';
import { getDefaultBannerText } from '@interfaces/seasonal-theme';

interface WinterBannerProps {
  text?: string;
  dismissible?: boolean;
  className?: string;
}

const SESSION_KEY = 'srytal_winter_banner_dismissed';

export const WinterBanner: React.FC<WinterBannerProps> = ({
  text,
  dismissible = true,
  className = ''
}) => {
  const [dismissed, setDismissed] = useState<boolean>(() => {
    if (!dismissible) return false;
    try {
      return sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });

  if (dismissed) return null;

  const message = text?.trim() || getDefaultBannerText();

  const handleDismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div
      role='status'
      aria-live='polite'
      className={`seasonal-shimmer relative z-20 inline-flex items-center justify-center gap-2 sm:gap-2.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border border-sky-200/40 bg-slate-950/75 backdrop-blur-xl text-white shadow-[0_10px_32px_-8px_rgba(56,189,248,0.45)] max-w-[92vw] sm:max-w-2xl ${className}`}
    >
      <IconSnowflake
        size={16}
        className='text-sky-300 shrink-0 animate-spin'
        style={{ animationDuration: '12s' }}
      />
      <span className='text-xs sm:text-sm font-semibold tracking-wide text-sky-50 text-center leading-snug'>
        {message}
      </span>
      <IconStar size={14} className='text-amber-300 shrink-0' />
      {dismissible && (
        <button
          type='button'
          onClick={handleDismiss}
          aria-label='Dismiss seasonal greeting'
          className='ml-0.5 p-1 rounded-full text-sky-200/75 hover:text-white hover:bg-white/15 transition-colors cursor-pointer shrink-0'
        >
          <IconX size={13} />
        </button>
      )}
    </div>
  );
};

export default WinterBanner;
