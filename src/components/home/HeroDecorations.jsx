import React, { useEffect, useId, useState } from 'react';
import cherryBranchImg from '../../assets/Cherry Blossom Branch with Falling Petals.png';
import cherryPetalImg from '../../assets/cherry_blosoom_petal.png';
import cherryShowerPetalImg from '../../assets/cherry_blosoom_petal_shower.webp';

const LEFT_FRAME = {
  auraBack:
    'M 0,0 C 174,8 250,96 296,170 C 362,262 462,276 452,404 C 440,516 254,538 0,540 Z',
  auraMid:
    'M 0,12 C 156,17 222,108 268,180 C 334,272 446,284 437,399 C 427,498 246,528 0,531 Z',
  clip:
    'M 0,24 C 138,26 196,120 242,190 C 304,282 430,290 422,394 C 414,484 238,518 0,522 Z',
  rim:
    'M -8,24 C 138,26 196,120 242,190 C 304,282 430,290 422,394 C 414,484 238,518 -8,522',
  sparkles: [
    { x1: 232, y1: 120, x2: 224, y2: 100 },
    { x1: 250, y1: 114, x2: 254, y2: 92 },
    { x1: 268, y1: 122, x2: 281, y2: 106 },
  ],
  imageRect: { x: 0, y: 18, width: 432, height: 508 },
};

const RIGHT_FRAME = {
  auraBack:
    'M 460,0 C 286,8 210,96 164,170 C 98,262 -2,276 8,404 C 20,516 206,538 460,540 Z',
  auraMid:
    'M 460,12 C 304,17 238,108 192,180 C 126,272 14,284 23,399 C 33,498 214,528 460,531 Z',
  clip:
    'M 460,24 C 322,26 264,120 218,190 C 156,282 30,290 38,394 C 46,484 222,518 460,522 Z',
  rim:
    'M 468,24 C 322,26 264,120 218,190 C 156,282 30,290 38,394 C 46,484 222,518 468,522',
  sparkles: [
    { x1: 192, y1: 122, x2: 179, y2: 106 },
    { x1: 210, y1: 114, x2: 206, y2: 92 },
    { x1: 228, y1: 120, x2: 236, y2: 100 },
  ],
  imageRect: { x: 12, y: 14, width: 525, height: 525 },
};

const FLOATING_PETALS = [
  { className: 'petal-1', alt: '' },
  { className: 'petal-2', alt: '' },
  { className: 'petal-3', alt: '' },
];

/**
 * Large border-connected organic curved frame showcasing a Foundation photo on left or right flank,
 * accented with cherry blossom branches & petals from src/assets.
 */
export function HeroSidePhoto({ side = 'left', imageSrc, alt }) {
  const uid = useId().replace(/:/g, '');
  const config = side === 'right' ? RIGHT_FRAME : LEFT_FRAME;
  const clipId = `hero-photo-clip-${uid}`;
  const rimGradId = `hero-rim-grad-${uid}`;

  return (
    <div className={`hero-side-frame hero-side-${side}`}>
      <svg
        className="hero-blob-svg"
        viewBox="0 0 460 540"
        role="img"
        aria-label={alt}
      >
        <defs>
          <clipPath id={clipId}>
            <path d={config.clip} />
          </clipPath>

          <linearGradient
            id={rimGradId}
            x1={side === 'right' ? '100%' : '0%'}
            y1="0%"
            x2={side === 'right' ? '0%' : '100%'}
            y2="100%"
          >
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="50%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#fef3c7" />
          </linearGradient>
        </defs>

        {/* Translucent outer emerald aura layers matching hero palette */}
        <path d={config.auraBack} fill="#0f766e" opacity="0.34" />
        <path d={config.auraMid} fill="#0d9488" opacity="0.42" />

        {/* Clipped photo filling 100% of the curved border */}
        <g clipPath={`url(#${clipId})`} className="hero-photo-clip-group">
          <image
            href={imageSrc}
            x={config.imageRect.x}
            y={config.imageRect.y}
            width={config.imageRect.width}
            height={config.imageRect.height}
            preserveAspectRatio="xMidYMid slice"
          />
        </g>

        {/* Smooth open cream-gold rim along inner curved edge */}
        <path
          d={config.rim}
          fill="none"
          stroke={`url(#${rimGradId})`}
          strokeWidth="10"
          strokeLinecap="round"
        />

        {/* Subtle golden sparkle trio */}
        <g aria-hidden="true">
          {config.sparkles.map((sp, i) => (
            <line
              key={i}
              x1={sp.x1}
              y1={sp.y1}
              x2={sp.x2}
              y2={sp.y2}
              stroke="#fbbf24"
              strokeWidth="4.6"
              strokeLinecap="round"
            />
          ))}
        </g>
      </svg>

      {/* Real Cherry Blossom Branch & Falling Petals from src/assets */}
      <div className={`hero-cherry-cluster cherry-cluster-${side}`} aria-hidden="true">
        <img
          src={cherryBranchImg}
          alt=""
          className="hero-cherry-branch-img"
        />
        {FLOATING_PETALS.map((p) => (
          <img
            key={p.className}
            src={cherryPetalImg}
            alt=""
            className={`hero-cherry-petal ${p.className}`}
          />
        ))}
      </div>
    </div>
  );
}

const SHOWER_LIFETIME_MS = 3050;

const FALLING_PETALS = [
  { id: 1, startX: '6%', startY: '12%', size: 34, fallY: '42vh', sway1: '20px', sway2: '34px', sway3: '18px', driftX: '40px', rot0: '-18deg', rot1: '18deg', rot2: '52deg', rot3: '82deg', rotEnd: '115deg', opacity: 0.9 },
  { id: 2, startX: '12%', startY: '26%', size: 29, fallY: '38vh', sway1: '-18px', sway2: '-28px', sway3: '-10px', driftX: '-26px', rot0: '24deg', rot1: '-10deg', rot2: '-42deg', rot3: '-68deg', rotEnd: '-96deg', opacity: 0.86, desktopOnly: true },
  { id: 3, startX: '18%', startY: '15%', size: 40, fallY: '45vh', sway1: '24px', sway2: '40px', sway3: '22px', driftX: '48px', rot0: '10deg', rot1: '45deg', rot2: '82deg', rot3: '115deg', rotEnd: '148deg', opacity: 0.92 },
  { id: 4, startX: '25%', startY: '32%', size: 30, fallY: '36vh', sway1: '-16px', sway2: '-30px', sway3: '-14px', driftX: '-32px', rot0: '-35deg', rot1: '0deg', rot2: '36deg', rot3: '66deg', rotEnd: '95deg', opacity: 0.84, desktopOnly: true },
  { id: 5, startX: '32%', startY: '19%', size: 33, fallY: '41vh', sway1: '18px', sway2: '30px', sway3: '14px', driftX: '32px', rot0: '42deg', rot1: '74deg', rot2: '108deg', rot3: '138deg', rotEnd: '168deg', opacity: 0.8 },
  { id: 6, startX: '39%', startY: '11%', size: 28, fallY: '44vh', sway1: '-18px', sway2: '-32px', sway3: '-16px', driftX: '-28px', rot0: '-12deg', rot1: '-44deg', rot2: '-78deg', rot3: '-106deg', rotEnd: '-136deg', opacity: 0.74, desktopOnly: true },
  { id: 7, startX: '47%', startY: '14%', size: 31, fallY: '40vh', sway1: '16px', sway2: '28px', sway3: '12px', driftX: '26px', rot0: '18deg', rot1: '48deg', rot2: '80deg', rot3: '108deg', rotEnd: '138deg', opacity: 0.72 },
  { id: 8, startX: '54%', startY: '28%', size: 29, fallY: '37vh', sway1: '-16px', sway2: '-26px', sway3: '-8px', driftX: '-22px', rot0: '64deg', rot1: '32deg', rot2: '-4deg', rot3: '-32deg', rotEnd: '-62deg', opacity: 0.74, desktopOnly: true },
  { id: 9, startX: '61%', startY: '16%', size: 35, fallY: '43vh', sway1: '20px', sway2: '34px', sway3: '16px', driftX: '38px', rot0: '-28deg', rot1: '6deg', rot2: '42deg', rot3: '72deg', rotEnd: '102deg', opacity: 0.78 },
  { id: 10, startX: '68%', startY: '31%', size: 32, fallY: '36vh', sway1: '-20px', sway2: '-34px', sway3: '-18px', driftX: '-34px', rot0: '15deg', rot1: '-18deg', rot2: '-52deg', rot3: '-80deg', rotEnd: '-110deg', opacity: 0.85, desktopOnly: true },
  { id: 11, startX: '74%', startY: '13%', size: 39, fallY: '46vh', sway1: '22px', sway2: '38px', sway3: '20px', driftX: '42px', rot0: '-45deg', rot1: '-10deg', rot2: '26deg', rot3: '58deg', rotEnd: '90deg', opacity: 0.9 },
  { id: 12, startX: '80%', startY: '24%', size: 30, fallY: '39vh', sway1: '-18px', sway2: '-30px', sway3: '-14px', driftX: '-30px', rot0: '36deg', rot1: '68deg', rot2: '102deg', rot3: '132deg', rotEnd: '164deg', opacity: 0.88, desktopOnly: true },
  { id: 13, startX: '85%', startY: '17%', size: 38, fallY: '42vh', sway1: '-22px', sway2: '-36px', sway3: '-18px', driftX: '-38px', rot0: '8deg', rot1: '-26deg', rot2: '-62deg', rot3: '-92deg', rotEnd: '-124deg', opacity: 0.92 },
  { id: 14, startX: '90%', startY: '29%', size: 32, fallY: '37vh', sway1: '16px', sway2: '28px', sway3: '12px', driftX: '28px', rot0: '-22deg', rot1: '12deg', rot2: '48deg', rot3: '78deg', rotEnd: '110deg', opacity: 0.88 },
  { id: 15, startX: '93%', startY: '11%', size: 29, fallY: '43vh', sway1: '-18px', sway2: '-30px', sway3: '-14px', driftX: '-32px', rot0: '52deg', rot1: '86deg', rot2: '120deg', rot3: '150deg', rotEnd: '182deg', opacity: 0.86, desktopOnly: true },
  { id: 16, startX: '10%', startY: '21%', size: 31, fallY: '40vh', sway1: '16px', sway2: '28px', sway3: '14px', driftX: '30px', rot0: '-38deg', rot1: '-4deg', rot2: '32deg', rot3: '64deg', rotEnd: '96deg', opacity: 0.88 },
];

/**
 * Plays an immediate 3-second slow cherry blossom petal shower across the hero
 * with zero delay, then unmounts cleanly and respects reduced-motion preferences.
 */
export function CherryPetalShower() {
  const [isActive, setIsActive] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!isActive) return undefined;
    const timerId = window.setTimeout(() => {
      setIsActive(false);
    }, SHOWER_LIFETIME_MS);
    return () => window.clearTimeout(timerId);
  }, [isActive]);

  if (!isActive) return null;

  return (
    <div className="hero-petal-shower" aria-hidden="true">
      {FALLING_PETALS.map((petal) => (
        <img
          key={petal.id}
          src={cherryShowerPetalImg}
          alt=""
          decoding="sync"
          fetchPriority="high"
          className={
            petal.desktopOnly
              ? 'falling-cherry-petal petal-desktop-only'
              : 'falling-cherry-petal'
          }
          style={{
            '--start-x': petal.startX,
            '--start-y': petal.startY,
            '--petal-size': `${petal.size}px`,
            '--fall-y': petal.fallY,
            '--sway-1': petal.sway1,
            '--sway-2': petal.sway2,
            '--sway-3': petal.sway3,
            '--drift-x': petal.driftX,
            '--rot-0': petal.rot0,
            '--rot-1': petal.rot1,
            '--rot-2': petal.rot2,
            '--rot-3': petal.rot3,
            '--rot-end': petal.rotEnd,
            '--start-opacity': Number((petal.opacity * 0.65).toFixed(2)),
            '--petal-opacity': petal.opacity,
          }}
        />
      ))}
    </div>
  );
}

/**
 * Subtle corner wave accents along the lower left and right edges,
 * fading cleanly toward center & bottom so Initiation stays seamless.
 */
export function HeroCornerWaves() {
  return (
    <div className="hero-corner-waves" aria-hidden="true">
      <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="hero-waves-svg">
        <defs>
          <linearGradient id="wave-fade-left" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.62" />
            <stop offset="32%" stopColor="#fde68a" stopOpacity="0.34" />
            <stop offset="72%" stopColor="#5eead4" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#134e4a" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="wave-fade-right" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.62" />
            <stop offset="32%" stopColor="#fde68a" stopOpacity="0.34" />
            <stop offset="72%" stopColor="#5eead4" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#134e4a" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="wave-vertical-mask" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="white" stopOpacity="0.95" />
            <stop offset="68%" stopColor="white" stopOpacity="0.58" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id="bottom-seamless-mask">
            <rect x="0" y="0" width="1440" height="160" fill="url(#wave-vertical-mask)" />
          </mask>
        </defs>

        <g mask="url(#bottom-seamless-mask)">
          <path
            d="M 0,44 C 195,28 360,114 640,156 L 0,160 Z"
            fill="url(#wave-fade-left)"
          />
          <path
            d="M 1440,34 C 1220,40 1055,122 790,158 L 1440,160 Z"
            fill="url(#wave-fade-right)"
          />
        </g>
      </svg>
    </div>
  );
}
