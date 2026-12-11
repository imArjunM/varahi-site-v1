'use client';

/**
 * Temple ornaments — original SVG artwork in the Varahi palette:
 * a mango-leaf & marigold toran, a ringable brass bell, diya lamps,
 * a gopuram skyline and small lotus / kolam ornaments.
 */

import { useEffect, useRef, useState } from 'react';
import { TORAN_STYLE } from '@/lib/data';
import { TORANS, ToranArt, type ToranId } from './torans';
import { useSound } from '@/lib/sound';

/* ---------- Toran (designs live in components/torans.tsx) ---------- */

export const TORAN_PREVIEW_KEY = 'varahi-toran-preview';

export function Toran() {
  const [style, setStyle] = useState<ToranId>(TORAN_STYLE);
  const [previewing, setPreviewing] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Try-on-site preview from /toran-options (stored only in this browser).
  useEffect(() => {
    try {
      const saved = localStorage.getItem(TORAN_PREVIEW_KEY) as ToranId | null;
      if (saved && TORANS.some((t) => t.id === saved)) {
        setStyle(saved);
        setPreviewing(saved !== TORAN_STYLE);
      }
    } catch {}
  }, []);

  // Pause the sway once the toran has scrolled out of view.
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => el.classList.toggle('is-paused', !entry.isIntersecting),
      { rootMargin: '120px 0px' },
    );
    observer.observe(el.firstElementChild ?? el);
    return () => observer.disconnect();
  }, [style]);

  return (
    <>
      <div className='toran' ref={ref} aria-hidden='true'>
        <ToranArt id={style} />
      </div>
      {previewing && (
        <div className='toran-preview-chip'>
          Previewing toran:{' '}
          <strong>{TORANS.find((t) => t.id === style)?.name}</strong>
          <a href='/toran-options'>Change</a>
          <button
            onClick={() => {
              try {
                localStorage.removeItem(TORAN_PREVIEW_KEY);
              } catch {}
              setStyle(TORAN_STYLE);
              setPreviewing(false);
            }}
          >
            Exit preview
          </button>
        </div>
      )}
    </>
  );
}

/* ---------- Hanging brass bell you can ring ---------- */

export function HangingBell({ className = '' }: { className?: string }) {
  const { ring } = useSound();
  const [swing, setSwing] = useState(0);

  return (
    <button
      className={`hanging-bell ${swing ? 'is-ringing' : ''} ${className}`}
      data-sound-control
      onClick={() => {
        ring('temple', true);
        setSwing((n) => n + 1);
      }}
      aria-label='Ring the temple bell'
      title='Ring the bell'
    >
      <svg
        viewBox='0 0 80 190'
        aria-hidden='true'
        key={swing}
        className='bell-svg'
      >
        <defs>
          <linearGradient id='brass' x1='0' x2='1'>
            <stop offset='0' stopColor='#7d5a2c' />
            <stop offset='.35' stopColor='#e2bd72' />
            <stop offset='.55' stopColor='#f3d79a' />
            <stop offset='1' stopColor='#8a6430' />
          </linearGradient>
          <linearGradient id='brass-dark' x1='0' x2='1'>
            <stop offset='0' stopColor='#6a4b22' />
            <stop offset='.5' stopColor='#c99d55' />
            <stop offset='1' stopColor='#6a4b22' />
          </linearGradient>
        </defs>
        {/* chain */}
        {Array.from({ length: 9 }, (_, i) => (
          <ellipse
            key={i}
            cx='40'
            cy={6 + i * 10}
            rx={i % 2 ? 2.2 : 3.4}
            ry='5.2'
            fill='none'
            stroke='url(#brass-dark)'
            strokeWidth='1.8'
          />
        ))}
        {/* crown */}
        <circle cx='40' cy='98' r='6' fill='url(#brass)' />
        <path d='M30 108 Q40 98 50 108 Z' fill='url(#brass-dark)' />
        {/* bell body */}
        <path
          d='M40 106 C24 106 22 122 21 140 C20 156 16 162 10 168 L70 168 C64 162 60 156 59 140 C58 122 56 106 40 106 Z'
          fill='url(#brass)'
        />
        <path
          d='M24 132 Q40 128 56 132'
          stroke='#7d5a2c'
          strokeWidth='1.2'
          fill='none'
          opacity='.7'
        />
        <path
          d='M22 146 Q40 142 58 146'
          stroke='#7d5a2c'
          strokeWidth='1.2'
          fill='none'
          opacity='.7'
        />
        <path
          d='M31 114 C28 124 27 142 26 156'
          stroke='#fff3d2'
          strokeWidth='2.4'
          fill='none'
          opacity='.55'
          strokeLinecap='round'
        />
        {/* lip and clapper */}
        <ellipse cx='40' cy='168' rx='30' ry='4.5' fill='url(#brass-dark)' />
        <g className='bell-clapper'>
          <line
            x1='40'
            y1='168'
            x2='40'
            y2='178'
            stroke='#6a4b22'
            strokeWidth='2'
          />
          <circle cx='40' cy='181' r='4.6' fill='url(#brass-dark)' />
        </g>
      </svg>
      <span className='hanging-bell-label'>Ring the bell</span>
    </button>
  );
}

/* ---------- Diya (oil lamp) with a flickering flame ---------- */

export function Diya({
  size = 46,
  delay = 0,
}: {
  size?: number;
  delay?: number;
}) {
  return (
    <svg
      className='diya'
      width={size}
      height={size}
      viewBox='0 0 60 60'
      aria-hidden='true'
      style={{ animationDelay: `${delay}s` }}
    >
      <defs>
        <radialGradient id='diya-glow'>
          <stop offset='0' stopColor='#ffd27a' stopOpacity='.55' />
          <stop offset='1' stopColor='#ffb347' stopOpacity='0' />
        </radialGradient>
        <linearGradient id='diya-flame' x1='0' y1='1' x2='0' y2='0'>
          <stop offset='0' stopColor='#e8691c' />
          <stop offset='.45' stopColor='#f7b733' />
          <stop offset='1' stopColor='#fff1c1' />
        </linearGradient>
        <linearGradient id='diya-clay' x1='0' x2='1'>
          <stop offset='0' stopColor='#8f3e1f' />
          <stop offset='.5' stopColor='#c2622f' />
          <stop offset='1' stopColor='#8f3e1f' />
        </linearGradient>
      </defs>
      <circle
        className='diya-glow'
        cx='30'
        cy='24'
        r='22'
        fill='url(#diya-glow)'
      />
      <g className='diya-flame' style={{ animationDelay: `${delay}s` }}>
        <path
          d='M30 8 C35 16 37 22 34 28 C32 31 28 31 26 28 C23 22 25 16 30 8 Z'
          fill='url(#diya-flame)'
        />
        <path
          d='M30 18 C32 22 32 25 30 28 C28 25 28 22 30 18 Z'
          fill='#fffaf0'
          opacity='.85'
        />
      </g>
      <path
        d='M6 34 Q30 58 54 34 Q46 30 40 31 L50 26 Q38 27 30 32 Q18 30 6 34 Z'
        fill='url(#diya-clay)'
      />
      <path
        d='M6 34 Q30 40 54 34'
        stroke='#e48a4f'
        strokeWidth='1.2'
        fill='none'
      />
      <path
        d='M14 42 Q30 50 46 42'
        stroke='#7a3318'
        strokeWidth='.8'
        fill='none'
        opacity='.6'
      />
    </svg>
  );
}

export function DiyaRow({
  count = 5,
  size = 40,
  className = '',
}: {
  count?: number;
  size?: number;
  className?: string;
}) {
  return (
    <div className={`diya-row ${className}`} aria-hidden='true'>
      {Array.from({ length: count }, (_, i) => (
        <Diya key={i} size={size} delay={(i * 0.37) % 1.3} />
      ))}
    </div>
  );
}

/* ---------- Lotus ornament + kolam divider ---------- */

export function Lotus({
  size = 26,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={`lotus ${className}`}
      width={size}
      height={size * 0.62}
      viewBox='0 0 52 32'
      aria-hidden='true'
    >
      <g
        fill='none'
        stroke='currentColor'
        strokeWidth='1.2'
        strokeLinejoin='round'
      >
        <path d='M26 3 C31 10 31 20 26 28 C21 20 21 10 26 3 Z' />
        <path d='M26 28 C20 24 14 17 13 9 C19 11 24 17 26 28 Z' />
        <path d='M26 28 C32 24 38 17 39 9 C33 11 28 17 26 28 Z' />
        <path d='M26 28 C17 28 8 24 3 17 C11 16 20 20 26 28 Z' />
        <path d='M26 28 C35 28 44 24 49 17 C41 16 32 20 26 28 Z' />
        <path d='M14 30 L38 30' />
      </g>
    </svg>
  );
}

export function KolamDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`kolam-divider ${className}`} aria-hidden='true'>
      <span className='kolam-line' />
      <svg width='120' height='34' viewBox='0 0 120 34'>
        <g fill='currentColor'>
          {[10, 24, 38, 82, 96, 110].map((x) => (
            <circle key={x} cx={x} cy='17' r='1.6' />
          ))}
          {[48, 60, 72].map((x) => (
            <circle key={x} cx={x} cy='17' r='1.8' />
          ))}
          <circle cx='60' cy='5' r='1.8' />
          <circle cx='60' cy='29' r='1.8' />
        </g>
        <g fill='none' stroke='currentColor' strokeWidth='1.1'>
          <path d='M60 1 C70 9 70 25 60 33 C50 25 50 9 60 1 Z' />
          <path d='M44 17 C52 7 68 7 76 17 C68 27 52 27 44 17 Z' />
          <path d='M17 17 C20 12 28 12 31 17 C28 22 20 22 17 17 Z' />
          <path d='M89 17 C92 12 100 12 103 17 C100 22 92 22 89 17 Z' />
        </g>
      </svg>
      <span className='kolam-line' />
    </div>
  );
}

/* ---------- Gopuram skyline (footer) ---------- */

function gopuram(
  cx: number,
  base: number,
  tiers: number,
  tierH: number,
  ground: number,
) {
  const parts: string[] = [];
  const wallH = tierH * 2.2;
  let w = base;
  // stone base with a doorway
  parts.push(
    `M${cx - w / 2},${ground} L${cx - w / 2},${ground - wallH} L${cx + w / 2},${ground - wallH} L${cx + w / 2},${ground} Z`,
  );
  const door = Math.max(10, base * 0.16);
  const doorway = `M${cx - door / 2},${ground} L${cx - door / 2},${ground - wallH * 0.55} Q${cx},${ground - wallH * 0.95} ${cx + door / 2},${ground - wallH * 0.55} L${cx + door / 2},${ground} Z`;
  let y = ground - wallH;
  // tapering tiers, each with a small ledge
  for (let i = 0; i < tiers; i++) {
    const top = w * 0.86;
    parts.push(
      `M${cx - w / 2 - 2},${y} L${cx + w / 2 + 2},${y} L${cx + w / 2 + 2},${y - 2} L${cx - w / 2 - 2},${y - 2} Z`,
    );
    parts.push(
      `M${cx - w / 2},${y - 2} L${cx - top / 2},${y - tierH} L${cx + top / 2},${y - tierH} L${cx + w / 2},${y - 2} Z`,
    );
    y -= tierH;
    w = top;
  }
  // barrel-vault crown (shala) with curled ends
  const r = tierH * 1.3;
  parts.push(
    `M${cx - w / 2 - 4},${y} C${cx - w / 2 - 8},${y - r * 0.5} ${cx - w / 2},${y - r * 1.2} ${cx - w / 2 + 6},${y - r * 0.9} Q${cx},${y - r * 1.9} ${cx + w / 2 - 6},${y - r * 0.9} C${cx + w / 2},${y - r * 1.2} ${cx + w / 2 + 8},${y - r * 0.5} ${cx + w / 2 + 4},${y} Z`,
  );
  return { d: parts.join(' '), doorway, top: y - r * 1.45, w };
}

export function GopuramSkyline() {
  const ground = 200;
  const towers = [
    { cx: 120, base: 104, tiers: 6, h: 15 },
    { cx: 330, base: 70, tiers: 4, h: 13 },
    { cx: 600, base: 150, tiers: 8, h: 17 },
    { cx: 900, base: 92, tiers: 5, h: 15 },
    { cx: 1140, base: 128, tiers: 7, h: 16 },
    { cx: 1355, base: 74, tiers: 4, h: 13 },
  ].map((t) => ({ ...gopuram(t.cx, t.base, t.tiers, t.h, ground), cx: t.cx }));

  return (
    <div className='gopuram-skyline' aria-hidden='true'>
      <svg viewBox='0 0 1440 200' preserveAspectRatio='xMidYMax slice'>
        {/* mandapam wall with pillars */}
        <path
          d={`M0,${ground} L0,176 L1440,176 L1440,${ground} Z`}
          className='sky-wall'
        />
        {Array.from({ length: 48 }, (_, i) => (
          <rect
            key={i}
            x={i * 30 + 12}
            y='180'
            width='5'
            height='20'
            className='sky-pillar'
          />
        ))}
        {towers.map((t) => (
          <g key={t.cx}>
            <path d={t.d} className='sky-tower' />
            <path d={t.doorway} className='sky-door' />
            {/* kalasam finials */}
            {[-1, 0, 1].map((k) => (
              <g key={k}>
                <line
                  x1={t.cx + k * t.w * 0.28}
                  y1={t.top + 6}
                  x2={t.cx + k * t.w * 0.28}
                  y2={t.top - 4}
                  className='sky-line'
                />
                <circle
                  cx={t.cx + k * t.w * 0.28}
                  cy={t.top + 8}
                  r='2.4'
                  className='sky-kalasam'
                />
              </g>
            ))}
          </g>
        ))}
      </svg>
    </div>
  );
}
