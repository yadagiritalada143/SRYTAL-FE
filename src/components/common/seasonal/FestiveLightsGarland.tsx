import React from 'react';

interface FestiveLightsGarlandProps {
  className?: string;
  compact?: boolean;
}

const BULBS = [
  {
    x: 42,
    y: 15,
    core: '#fffbeb',
    color: '#fde68a',
    glow: 'rgba(253, 230, 138, 0.72)',
    cls: 'seasonal-light-a',
    delay: '0s'
  },
  {
    x: 112,
    y: 24,
    core: '#f0f9ff',
    color: '#7dd3fc',
    glow: 'rgba(125, 211, 252, 0.72)',
    cls: 'seasonal-light-b',
    delay: '0.45s'
  },
  {
    x: 184,
    y: 20,
    core: '#f5f3ff',
    color: '#c4b5fd',
    glow: 'rgba(196, 181, 253, 0.72)',
    cls: 'seasonal-light-a',
    delay: '0.9s'
  },
  {
    x: 256,
    y: 10,
    core: '#fffbeb',
    color: '#fef08a',
    glow: 'rgba(254, 240, 138, 0.72)',
    cls: 'seasonal-light-b',
    delay: '1.25s'
  },
  {
    x: 328,
    y: 21,
    core: '#f0f9ff',
    color: '#bae6fd',
    glow: 'rgba(186, 230, 253, 0.7)',
    cls: 'seasonal-light-a',
    delay: '1.6s'
  },
  {
    x: 400,
    y: 25,
    core: '#fff1f2',
    color: '#fecdd3',
    glow: 'rgba(254, 205, 211, 0.65)',
    cls: 'seasonal-light-b',
    delay: '0.25s'
  },
  {
    x: 472,
    y: 17,
    core: '#f5f3ff',
    color: '#ddd6fe',
    glow: 'rgba(221, 214, 254, 0.72)',
    cls: 'seasonal-light-a',
    delay: '0.8s'
  },
  {
    x: 544,
    y: 10,
    core: '#fffbeb',
    color: '#fde68a',
    glow: 'rgba(253, 230, 138, 0.75)',
    cls: 'seasonal-light-b',
    delay: '1.35s'
  },
  {
    x: 616,
    y: 21,
    core: '#f0f9ff',
    color: '#7dd3fc',
    glow: 'rgba(125, 211, 252, 0.72)',
    cls: 'seasonal-light-a',
    delay: '0.15s'
  },
  {
    x: 688,
    y: 25,
    core: '#f5f3ff',
    color: '#c4b5fd',
    glow: 'rgba(196, 181, 253, 0.7)',
    cls: 'seasonal-light-b',
    delay: '0.7s'
  },
  {
    x: 760,
    y: 18,
    core: '#fffbeb',
    color: '#fef08a',
    glow: 'rgba(254, 240, 138, 0.7)',
    cls: 'seasonal-light-a',
    delay: '1.15s'
  },
  {
    x: 832,
    y: 10,
    core: '#fff1f2',
    color: '#fecdd3',
    glow: 'rgba(254, 205, 211, 0.65)',
    cls: 'seasonal-light-b',
    delay: '0.55s'
  },
  {
    x: 904,
    y: 20,
    core: '#f0f9ff',
    color: '#bae6fd',
    glow: 'rgba(186, 230, 253, 0.72)',
    cls: 'seasonal-light-a',
    delay: '1.5s'
  },
  {
    x: 976,
    y: 25,
    core: '#fffbeb',
    color: '#fde68a',
    glow: 'rgba(253, 230, 138, 0.72)',
    cls: 'seasonal-light-b',
    delay: '0.4s'
  },
  {
    x: 1048,
    y: 17,
    core: '#f5f3ff',
    color: '#c4b5fd',
    glow: 'rgba(196, 181, 253, 0.72)',
    cls: 'seasonal-light-a',
    delay: '1.0s'
  },
  {
    x: 1120,
    y: 11,
    core: '#f0f9ff',
    color: '#7dd3fc',
    glow: 'rgba(125, 211, 252, 0.72)',
    cls: 'seasonal-light-b',
    delay: '1.3s'
  },
  {
    x: 1172,
    y: 18,
    core: '#fffbeb',
    color: '#fef08a',
    glow: 'rgba(254, 240, 138, 0.7)',
    cls: 'seasonal-light-a',
    delay: '0.65s'
  }
];

const ICICLES = [
  { x: 148, y: 23, len: 12 },
  { x: 365, y: 23, len: 10 },
  { x: 652, y: 23, len: 13 },
  { x: 940, y: 22, len: 11 }
];

export const FestiveLightsGarland: React.FC<FestiveLightsGarlandProps> = ({
  className = '',
  compact = false
}) => {
  return (
    <div
      aria-hidden='true'
      className={`pointer-events-none select-none w-full overflow-hidden ${className}`}
      style={{ height: compact ? 28 : 40 }}
    >
      <svg
        viewBox='0 0 1200 42'
        preserveAspectRatio='none'
        className='w-full h-full'
      >
        <defs>
          <filter
            id='seasonal-bulb-blur'
            x='-180%'
            y='-180%'
            width='460%'
            height='460%'
          >
            <feGaussianBlur stdDeviation='3.8' result='blur' />
            <feMerge>
              <feMergeNode in='blur' />
              <feMergeNode in='SourceGraphic' />
            </feMerge>
          </filter>
          <linearGradient
            id='seasonal-wire-grad'
            x1='0%'
            y1='0%'
            x2='100%'
            y2='0%'
          >
            <stop offset='0%' stopColor='rgba(148, 163, 184, 0.18)' />
            <stop offset='50%' stopColor='rgba(203, 213, 225, 0.45)' />
            <stop offset='100%' stopColor='rgba(148, 163, 184, 0.18)' />
          </linearGradient>
          <linearGradient
            id='seasonal-icicle-grad'
            x1='0%'
            y1='0%'
            x2='0%'
            y2='100%'
          >
            <stop offset='0%' stopColor='rgba(240, 249, 255, 0.72)' />
            <stop offset='100%' stopColor='rgba(125, 211, 252, 0.08)' />
          </linearGradient>
        </defs>

        <path
          d='M 0 4 Q 145 36, 290 4 Q 435 36, 580 4 Q 725 36, 870 4 Q 1015 36, 1200 4'
          fill='none'
          stroke='url(#seasonal-wire-grad)'
          strokeWidth='1.1'
        />

        {ICICLES.map((ic, idx) => (
          <path
            key={idx}
            d={`M ${ic.x - 2.2} ${ic.y} L ${ic.x} ${ic.y + ic.len} L ${ic.x + 2.2} ${ic.y} Z`}
            fill='url(#seasonal-icicle-grad)'
          />
        ))}

        {BULBS.map((bulb, idx) => (
          <g key={idx}>
            <rect
              x={bulb.x - 1.4}
              y={bulb.y - 4.5}
              width='2.8'
              height='4'
              rx='0.8'
              fill='#64748b'
              opacity='0.8'
            />
            <circle
              cx={bulb.x}
              cy={bulb.y + 3.5}
              r={compact ? 5.8 : 7.8}
              fill={bulb.glow}
              opacity='0.34'
              className={bulb.cls}
              style={{ animationDelay: bulb.delay }}
            />
            <path
              d={`M ${bulb.x} ${bulb.y - 0.5} C ${bulb.x - 2.8} ${bulb.y + 2}, ${bulb.x - 2.6} ${bulb.y + 6.5}, ${bulb.x} ${bulb.y + 7.2} C ${bulb.x + 2.6} ${bulb.y + 6.5}, ${bulb.x + 2.8} ${bulb.y + 2}, ${bulb.x} ${bulb.y - 0.5} Z`}
              fill={bulb.color}
              filter='url(#seasonal-bulb-blur)'
              className={bulb.cls}
              style={{ animationDelay: bulb.delay }}
            />
            <circle
              cx={bulb.x}
              cy={bulb.y + 3.2}
              r={compact ? 1 : 1.3}
              fill={bulb.core}
              opacity='0.95'
            />
          </g>
        ))}
      </svg>
    </div>
  );
};

export default FestiveLightsGarland;
