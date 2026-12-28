import React, { useState } from 'react';
import { IconX } from '@tabler/icons-react';

interface SnowmanSvgProps {
  className?: string;
  size?: number;
  variant?: 'santa' | 'tophat';
  animated?: boolean;
}

export const SnowmanSvg: React.FC<SnowmanSvgProps> = ({
  className = '',
  size = 110,
  variant = 'tophat',
  animated = true
}) => {
  const idPrefix = variant === 'santa' ? 'sm-santa' : 'sm-top';

  return (
    <svg
      width={size}
      height={size * 1.18}
      viewBox='0 0 140 165'
      fill='none'
      aria-hidden='true'
      className={`${animated ? 'seasonal-snowman-bob' : ''} ${className}`}
    >
      <defs>
        <radialGradient id={`${idPrefix}-body`} cx='36%' cy='28%' r='72%'>
          <stop offset='0%' stopColor='#ffffff' />
          <stop offset='64%' stopColor='#e0f2fe' />
          <stop offset='100%' stopColor='#93c5fd' stopOpacity='0.96' />
        </radialGradient>
        <radialGradient id={`${idPrefix}-rim`} cx='75%' cy='80%' r='65%'>
          <stop offset='0%' stopColor='#6366f1' stopOpacity='0.22' />
          <stop offset='100%' stopColor='#6366f1' stopOpacity='0' />
        </radialGradient>
        <radialGradient id={`${idPrefix}-shadow`} cx='50%' cy='50%' r='50%'>
          <stop offset='0%' stopColor='#020617' stopOpacity='0.58' />
          <stop offset='100%' stopColor='#020617' stopOpacity='0' />
        </radialGradient>
        <linearGradient
          id={`${idPrefix}-scarf`}
          x1='0%'
          y1='0%'
          x2='100%'
          y2='100%'
        >
          <stop offset='0%' stopColor='#f43f5e' />
          <stop offset='55%' stopColor='#dc2626' />
          <stop offset='100%' stopColor='#881337' />
        </linearGradient>
        <linearGradient
          id={`${idPrefix}-hat`}
          x1='0%'
          y1='0%'
          x2='100%'
          y2='100%'
        >
          <stop offset='0%' stopColor='#475569' />
          <stop offset='100%' stopColor='#0f172a' />
        </linearGradient>
      </defs>

      <ellipse
        cx='70'
        cy='154'
        rx='42'
        ry='7.5'
        fill={`url(#${idPrefix}-shadow)`}
      />

      <path
        d='M42 96 L18 82 M24 85 L16 74 M28 88 L14 91'
        stroke='#6b4423'
        strokeWidth='3.1'
        strokeLinecap='round'
      />

      <g className={animated ? 'seasonal-snowman-arm' : undefined}>
        <path
          d='M98 95 L122 72 M116 78 L128 76 M115 78 L119 64'
          stroke='#6b4423'
          strokeWidth='3.1'
          strokeLinecap='round'
        />
      </g>

      <circle cx='70' cy='125' r='31' fill={`url(#${idPrefix}-body)`} />
      <circle cx='70' cy='125' r='31' fill={`url(#${idPrefix}-rim)`} />

      <circle cx='70' cy='87' r='22' fill={`url(#${idPrefix}-body)`} />
      <circle cx='70' cy='87' r='22' fill={`url(#${idPrefix}-rim)`} />

      <circle cx='70' cy='83' r='2.5' fill='#1e293b' />
      <circle cx='70' cy='93' r='2.5' fill='#1e293b' />
      <circle cx='70' cy='115' r='2.7' fill='#1e293b' />
      <circle cx='70' cy='127' r='2.7' fill='#1e293b' />

      <g className={animated ? 'seasonal-scarf-tail' : undefined}>
        <path
          d='M82 68 Q95 82, 93 105 L81.5 102 Q82.5 85, 74 71 Z'
          fill={`url(#${idPrefix}-scarf)`}
        />
        <path
          d='M82 96 L92.5 99'
          stroke='#ffe4e6'
          strokeWidth='2.4'
          strokeLinecap='round'
        />
        <path
          d='M82 88 L91 90.5'
          stroke='#ffe4e6'
          strokeWidth='1.3'
          strokeLinecap='round'
          opacity='0.65'
        />
      </g>

      {/* Head */}
      <circle cx='70' cy='54' r='17.5' fill={`url(#${idPrefix}-body)`} />
      <circle cx='70' cy='54' r='17.5' fill={`url(#${idPrefix}-rim)`} />

      {/* Neck scarf wrap */}
      <rect
        x='51'
        y='65'
        width='38'
        height='9'
        rx='4.5'
        fill={`url(#${idPrefix}-scarf)`}
      />
      <rect
        x='57.5'
        y='67.5'
        width='4.2'
        height='4'
        rx='1'
        fill='#ffe4e6'
        opacity='0.82'
      />
      <rect
        x='67.8'
        y='67.5'
        width='4.2'
        height='4'
        rx='1'
        fill='#ffe4e6'
        opacity='0.82'
      />
      <rect
        x='78'
        y='67.5'
        width='4.2'
        height='4'
        rx='1'
        fill='#ffe4e6'
        opacity='0.82'
      />

      {/* Blinking eyes */}
      <g className={animated ? 'seasonal-eye-blink' : undefined}>
        <circle cx='64' cy='50' r='2.25' fill='#0f172a' />
        <circle cx='76' cy='50' r='2.25' fill='#0f172a' />
        <circle cx='64.8' cy='49.2' r='0.75' fill='#ffffff' />
        <circle cx='76.8' cy='49.2' r='0.75' fill='#ffffff' />
      </g>

      {/* Rosy cheeks */}
      <ellipse
        cx='58.2'
        cy='56.5'
        rx='3.3'
        ry='2'
        fill='#fb7185'
        opacity='0.44'
      />
      <ellipse
        cx='81.8'
        cy='56.5'
        rx='3.3'
        ry='2'
        fill='#fb7185'
        opacity='0.44'
      />

      {/* Carrot nose */}
      <path d='M70 53 L83.5 56.5 L70 58.3 Z' fill='#f97316' />
      <path
        d='M70 54.4 L79.5 56.5'
        stroke='#fdba74'
        strokeWidth='0.9'
        strokeLinecap='round'
      />

      {/* Coal smile */}
      <circle cx='63.5' cy='60.5' r='1.1' fill='#1e293b' />
      <circle cx='67' cy='62' r='1.1' fill='#1e293b' />
      <circle cx='71.2' cy='62' r='1.1' fill='#1e293b' />
      <circle cx='75' cy='60.8' r='1.1' fill='#1e293b' />

      {/* Hat */}
      {variant === 'tophat' ? (
        <g transform='rotate(-6 70 38)'>
          <rect
            x='47'
            y='36'
            width='46'
            height='5.5'
            rx='2.75'
            fill={`url(#${idPrefix}-hat)`}
          />
          <rect
            x='54'
            y='13'
            width='32'
            height='25'
            rx='4'
            fill={`url(#${idPrefix}-hat)`}
          />
          <rect x='54' y='30' width='32' height='5.5' fill='#dc2626' />
          <ellipse
            cx='79'
            cy='32.5'
            rx='5.5'
            ry='2.4'
            fill='#16a34a'
            transform='rotate(-20 79 32.5)'
          />
          <circle cx='76' cy='33' r='2' fill='#ef4444' />
          <circle cx='79' cy='34' r='1.7' fill='#f87171' />
        </g>
      ) : (
        <g transform='rotate(-8 70 38)'>
          <path
            d='M52 39 C54 16, 75 9, 92 22 C83 22, 83 34, 86 39 Z'
            fill='#dc2626'
          />
          <rect x='48' y='36' width='42' height='7' rx='3.5' fill='#f8fafc' />
          <circle cx='93' cy='23' r='5.4' fill='#f8fafc' />
        </g>
      )}

      {/* Ambient frost sparkles */}
      <path
        d='M108 32 L109.5 36.5 L114 38 L109.5 39.5 L108 44 L106.5 39.5 L102 38 L106.5 36.5 Z'
        fill='#e0f2fe'
        className={animated ? 'seasonal-sparkle' : undefined}
      />
      <path
        d='M28 44 L29 47 L32 48 L29 49 L28 52 L27 49 L24 48 L27 47 Z'
        fill='#ddd6fe'
        className={animated ? 'seasonal-sparkle' : undefined}
        style={{ animationDelay: '1.3s' }}
      />
    </svg>
  );
};

interface FrostedTreeProps {
  x: number;
  y: number;
  scale?: number;
}

const FrostedTree: React.FC<FrostedTreeProps> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <rect x='-3.5' y='46' width='7' height='12' rx='1.5' fill='#2b2429' />
    <path d='M-24 47 L0 16 L24 47 Z' fill='#172554' />
    <path
      d='M-11 30 L0 16 L11 30 Q0 27 -11 30 Z'
      fill='#dbeafe'
      opacity='0.94'
    />
    <path d='M-19 32 L0 5 L19 32 Z' fill='#1e3a8a' opacity='0.9' />
    <path d='M-9 18 L0 5 L9 18 Q0 15 -9 18 Z' fill='#eff6ff' opacity='0.96' />
    <path d='M-13 18 L0 -5 L13 18 Z' fill='#312e81' opacity='0.9' />
    <path d='M-6.5 7 L0 -5 L6.5 7 Q0 5 -6.5 7 Z' fill='#ffffff' />
    {/* Delicate warm-gold & glacier fairy lights */}
    <circle
      cx='-7'
      cy='25'
      r='1.7'
      fill='#fde68a'
      className='seasonal-light-a'
    />
    <circle
      cx='9'
      cy='38'
      r='1.7'
      fill='#7dd3fc'
      className='seasonal-light-b'
    />
    <circle
      cx='-10'
      cy='41'
      r='1.5'
      fill='#fecdd3'
      className='seasonal-light-a'
    />
    <circle
      cx='5'
      cy='15'
      r='1.5'
      fill='#c4b5fd'
      className='seasonal-light-b'
    />
  </g>
);

interface WinterLandscapeDividerProps {
  showSnowman?: boolean;
  compact?: boolean;
  className?: string;
}

export const WinterLandscapeDivider: React.FC<WinterLandscapeDividerProps> = ({
  showSnowman = true,
  compact = false,
  className = ''
}) => {
  return (
    <div
      aria-hidden='true'
      className={`pointer-events-none select-none relative w-full overflow-hidden ${className}`}
      style={{ height: compact ? 116 : 182 }}
    >
      {/* Moonlit atmospheric horizon glow */}
      <div
        className='absolute inset-x-0 bottom-0 h-full'
        style={{
          background:
            'radial-gradient(ellipse 68% 85% at 50% 100%, rgba(125, 211, 252, 0.2), rgba(129, 140, 248, 0.08) 42%, transparent 74%)'
        }}
      />

      {/* Soft drifting valley mist */}
      <div
        className='seasonal-mist absolute inset-x-0 bottom-10 h-16'
        style={{
          background:
            'radial-gradient(ellipse 55% 100% at 50% 50%, rgba(224, 242, 254, 0.16), transparent 75%)'
        }}
      />

      {/* Landscape SVG */}
      <svg
        viewBox='0 0 1440 190'
        preserveAspectRatio='xMidYMax slice'
        className='absolute inset-x-0 bottom-0 w-full h-full'
      >
        <defs>
          <linearGradient id='wl-hill-far' x1='0' y1='0' x2='0' y2='1'>
            <stop offset='0%' stopColor='#312e81' stopOpacity='0.52' />
            <stop offset='100%' stopColor='#020617' />
          </linearGradient>
          <linearGradient id='wl-hill-back' x1='0' y1='0' x2='0' y2='1'>
            <stop offset='0%' stopColor='#475569' stopOpacity='0.78' />
            <stop offset='100%' stopColor='#0f172a' />
          </linearGradient>
          <linearGradient id='wl-hill-mid' x1='0' y1='0' x2='0' y2='1'>
            <stop offset='0%' stopColor='#cbd5e1' stopOpacity='0.58' />
            <stop offset='100%' stopColor='#0f172a' stopOpacity='0.96' />
          </linearGradient>
          <linearGradient id='wl-hill-front' x1='0' y1='0' x2='0' y2='1'>
            <stop offset='0%' stopColor='#f0f9ff' stopOpacity='0.94' />
            <stop offset='28%' stopColor='#93c5fd' stopOpacity='0.48' />
            <stop offset='100%' stopColor='#020617' />
          </linearGradient>
        </defs>

        {/* Distant alpine silhouette */}
        <path
          d='M0 120 L160 66 L320 112 L520 58 L710 106 L910 54 L1120 108 L1295 62 L1440 108 L1440 190 L0 190 Z'
          fill='url(#wl-hill-far)'
        />

        {/* Back mountain drift */}
        <path
          d='M0 138 Q220 74, 480 124 T980 102 T1440 132 L1440 190 L0 190 Z'
          fill='url(#wl-hill-back)'
        />

        {/* Frosted pine forest */}
        <FrostedTree x={92} y={76} scale={0.9} />
        <FrostedTree x={152} y={90} scale={0.7} />
        <FrostedTree x={338} y={84} scale={0.82} />
        <FrostedTree x={392} y={96} scale={0.62} />
        <FrostedTree x={1060} y={82} scale={0.86} />
        <FrostedTree x={1112} y={94} scale={0.66} />
        <FrostedTree x={1282} y={72} scale={0.98} />
        <FrostedTree x={1350} y={88} scale={0.74} />

        {/* Middle snow drift */}
        <path
          d='M0 150 Q320 102, 680 144 T1440 126 L1440 190 L0 190 Z'
          fill='url(#wl-hill-mid)'
        />

        {/* Foreground sparkling snow bank */}
        <path
          d='M0 162 Q240 134, 520 156 T1080 148 T1440 158 L1440 190 L0 190 Z'
          fill='url(#wl-hill-front)'
        />
        <path
          d='M0 162 Q240 134, 520 156 T1080 148 T1440 158'
          fill='none'
          stroke='rgba(255, 255, 255, 0.72)'
          strokeWidth='1.5'
        />

        {/* Subtle crystalline snow bank glints */}
        {[240, 480, 720, 960, 1210].map((gx, i) => (
          <circle
            key={gx}
            cx={gx}
            cy={158 + (i % 2 === 0 ? -4 : 3)}
            r={2}
            fill='#ffffff'
            className='seasonal-sparkle'
            style={{ animationDelay: `${i * 0.55}s` }}
          />
        ))}
      </svg>

      {/* Crafted Snowmen standing on the snow drift */}
      {showSnowman && (
        <>
          <div
            className='absolute bottom-2 left-[10%] sm:left-[16%] md:left-[18%]'
            style={{ zIndex: 2 }}
          >
            <SnowmanSvg size={compact ? 58 : 92} variant='tophat' animated />
          </div>
          <div
            className='hidden sm:block absolute bottom-3 right-[12%] md:right-[18%]'
            style={{ zIndex: 2 }}
          >
            <SnowmanSvg size={compact ? 48 : 78} variant='santa' animated />
          </div>
        </>
      )}
    </div>
  );
};

interface FloatingSnowmanCompanionProps {
  className?: string;
}

const SNOWMAN_DISMISS_KEY = 'srytal_snowman_companion_dismissed';

export const FloatingSnowmanCompanion: React.FC<
  FloatingSnowmanCompanionProps
> = ({ className = '' }) => {
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SNOWMAN_DISMISS_KEY) === '1';
    } catch {
      return false;
    }
  });

  if (dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(SNOWMAN_DISMISS_KEY, '1');
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div
      className={`seasonal-enter-up hidden md:flex fixed bottom-3 left-4 z-30 flex-col items-start group ${className}`}
    >
      {/* Frosted glass hover greeting pill */}
      <div className='mb-1 ml-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-sky-200/35 text-[11px] font-semibold text-sky-50 backdrop-blur-xl shadow-[0_8px_24px_-6px_rgba(56,189,248,0.45)] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 whitespace-nowrap'>
        Wishing you a joyful Winter &amp; New Year!
      </div>

      <div className='relative transition-transform duration-300 group-hover:scale-105'>
        <button
          type='button'
          onClick={handleDismiss}
          aria-label='Hide snowman companion'
          className='absolute -top-1 -right-1 z-10 w-5 h-5 rounded-full bg-slate-900/90 border border-slate-600/70 text-slate-300 hover:text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer'
        >
          <IconX size={11} />
        </button>
        <div className='drop-shadow-[0_14px_24px_rgba(15,23,42,0.72)]'>
          <SnowmanSvg size={72} variant='santa' animated />
        </div>
      </div>
    </div>
  );
};
