/**
 * Toran designs — original SVG artwork. Pick the one used on the site with
 * TORAN_STYLE in lib/data.ts (preview them all at /toran-options).
 *
 * Every design is drawn as a long strip of repeating units that is centred
 * under the header, so it fills any screen width.
 */

import type { ReactNode } from 'react';

/** Round SVG coordinates so server and browser render identical numbers (avoids hydration mismatches). */
const r2 = (n: number) => Math.round(n * 100) / 100;

export type ToranId =
  | 'mango-marigold'
  | 'marigold-strands'
  | 'jasmine-swag'
  | 'brass-bells'
  | 'temple-cloth'
  | 'festival-mix'
  | 'lotus-kalasam';

type ToranDesign = {
  id: ToranId;
  name: string;
  description: string;
  height: number;
  render: () => ReactNode;
};

const sway = (i: number) => ({ animationDelay: `${((i * 37) % 23) / 10}s` });

/* ---------- shared pieces ---------- */

function MangoLeaf({
  x,
  y = 6,
  len = 44,
  fill,
  vein = '#b9c27a',
}: {
  x: number;
  y?: number;
  len?: number;
  fill: string;
  vein?: string;
}) {
  const w = len * 0.2;
  return (
    <>
      <path
        d={`M${x},${y} C${x + w},${y + len * 0.22} ${x + w},${y + len * 0.68} ${x},${y + len} C${x - w},${y + len * 0.68} ${x - w},${y + len * 0.22} ${x},${y} Z`}
        fill={fill}
      />
      <path
        d={`M${x},${y + 2} L${x},${y + len - 3}`}
        stroke={vein}
        strokeWidth='.7'
        opacity='.7'
      />
    </>
  );
}

function Marigold({
  x,
  y,
  r,
  fill,
  edge = '#a9520c',
}: {
  x: number;
  y: number;
  r: number;
  fill: string;
  edge?: string;
}) {
  return (
    <>
      <circle cx={x} cy={y} r={r} fill={fill} />
      <circle
        cx={x}
        cy={y}
        r={r}
        fill='none'
        stroke={edge}
        strokeWidth='.6'
        strokeDasharray='1.6 1.4'
      />
    </>
  );
}

function JasmineBud({
  x,
  y,
  angle = 0,
  size = 4.2,
}: {
  x: number;
  y: number;
  angle?: number;
  size?: number;
}) {
  return (
    <ellipse
      cx={x}
      cy={y}
      rx={size}
      ry={size * 0.45}
      transform={`rotate(${angle} ${x} ${y})`}
      fill='#fbf8ef'
      stroke='#d9d3bf'
      strokeWidth='.5'
    />
  );
}

function Rose({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} fill='#9e1b32' />
      <circle
        cx={x}
        cy={y}
        r={r * 0.66}
        fill='#b8243e'
        stroke='#6e0f22'
        strokeWidth='.6'
      />
      <circle cx={x} cy={y} r={r * 0.3} fill='#7d1428' />
    </>
  );
}

function BrassBell({
  x,
  y,
  s = 1,
  id,
}: {
  x: number;
  y: number;
  s?: number;
  id: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx='0' cy='0' r='2' fill={`url(#${id}-brass)`} />
      <path
        d='M0 1.5 C-5 1.5 -5.5 6 -6 10 C-6.3 12.5 -7.5 13.5 -8.5 14.5 L8.5 14.5 C7.5 13.5 6.3 12.5 6 10 C5.5 6 5 1.5 0 1.5 Z'
        fill={`url(#${id}-brass)`}
      />
      <ellipse cx='0' cy='14.5' rx='8.5' ry='1.4' fill='#6a4b22' />
      <circle cx='0' cy='17' r='1.6' fill='#8a6430' />
    </g>
  );
}

function BrassDefs({ id }: { id: string }) {
  return (
    <linearGradient id={`${id}-brass`} x1='0' x2='1'>
      <stop offset='0' stopColor='#7d5a2c' />
      <stop offset='.4' stopColor='#e2bd72' />
      <stop offset='.6' stopColor='#f3d79a' />
      <stop offset='1' stopColor='#8a6430' />
    </linearGradient>
  );
}

function MarigoldDefs({ id }: { id: string }) {
  return (
    <>
      <radialGradient id={`${id}-mg`} cx='.4' cy='.35' r='.7'>
        <stop offset='0' stopColor='#ffc552' />
        <stop offset='.55' stopColor='#ef9a22' />
        <stop offset='1' stopColor='#c8650f' />
      </radialGradient>
      <radialGradient id={`${id}-my`} cx='.4' cy='.35' r='.7'>
        <stop offset='0' stopColor='#fff0a8' />
        <stop offset='.55' stopColor='#f7c531' />
        <stop offset='1' stopColor='#d89a12' />
      </radialGradient>
      <linearGradient id={`${id}-leaf`} x1='0' x2='1'>
        <stop offset='0' stopColor='#4d5a2a' />
        <stop offset='1' stopColor='#7a8840' />
      </linearGradient>
    </>
  );
}

/** Points along a quadratic curve, evenly spaced in t. */
function along(
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
  n: number,
) {
  return Array.from({ length: n }, (_, k) => {
    const t = (k + 0.5) / n;
    const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t ** 2 * x1;
    const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t ** 2 * y1;
    const dx = 2 * (1 - t) * (cx - x0) + 2 * t * (x1 - cx);
    const dy = 2 * (1 - t) * (cy - y0) + 2 * t * (y1 - cy);
    return { x: r2(x), y: r2(y), angle: r2((Math.atan2(dy, dx) * 180) / Math.PI) };
  });
}

/* ---------- designs ---------- */

const W = 2880; // strip width; wider than any screen, centred.

export const TORANS: ToranDesign[] = [
  {
    id: 'mango-marigold',
    name: 'Mango leaf & marigold',
    description:
      'The classic doorway thoranam — fresh mango leaves with marigold and rose drops.',
    height: 58,
    render: () => {
      const U = 64;
      const n = W / U;
      return (
        <>
          <defs>
            <MarigoldDefs id='t1' />
          </defs>
          <path
            d={`M0,3 ${Array.from({ length: n }, (_, i) => `Q${i * U + 32},9 ${(i + 1) * U},3`).join(' ')}`}
            fill='none'
            stroke='#b58b55'
            strokeWidth='1.4'
          />
          {Array.from({ length: n }, (_, i) => {
            const x = i * U;
            return (
              <g key={i}>
                <g className='toran-leaf' style={sway(i)}>
                  <MangoLeaf
                    x={x + 16}
                    fill={i % 2 ? 'url(#t1-leaf)' : '#62703a'}
                  />
                </g>
                <g className='toran-flower' style={sway(i)}>
                  <line
                    x1={x + 48}
                    y1='7'
                    x2={x + 48}
                    y2='15'
                    stroke='#b58b55'
                    strokeWidth='.9'
                  />
                  <Marigold x={x + 48} y={22} r={7.5} fill='url(#t1-mg)' />
                  <circle
                    cx={x + 48}
                    cy='33'
                    r='3.2'
                    fill={i % 3 === 0 ? '#f7f3eb' : '#d8402f'}
                  />
                </g>
              </g>
            );
          })}
        </>
      );
    },
  },
  {
    id: 'marigold-strands',
    name: 'Marigold strands',
    description:
      'A curtain of saffron and yellow marigold strings in gentle scallops, tipped with jasmine and rose.',
    height: 84,
    render: () => {
      const U = 22;
      const n = W / U;
      return (
        <>
          <defs>
            <MarigoldDefs id='t2' />
          </defs>
          <rect x='0' y='1' width={W} height='5' fill='#c8761a' />
          <rect
            x='0'
            y='1'
            width={W}
            height='5'
            fill='none'
            stroke='#8f4f10'
            strokeWidth='.6'
            strokeDasharray='3 2'
          />
          {Array.from({ length: n }, (_, i) => {
            const x = i * U + U / 2;
            const beads =
              3 +
              Math.round(3 * (0.5 + 0.5 * Math.cos((2 * Math.PI * i) / 12)));
            return (
              <g key={i} className='toran-leaf' style={sway(i)}>
                <line
                  x1={x}
                  y1='5'
                  x2={x}
                  y2={8 + beads * 10}
                  stroke='#a77a3f'
                  strokeWidth='.7'
                />
                {Array.from({ length: beads }, (_, b) => (
                  <Marigold
                    key={b}
                    x={x}
                    y={12 + b * 10}
                    r={5.6}
                    fill={(b + i) % 3 === 0 ? 'url(#t2-my)' : 'url(#t2-mg)'}
                  />
                ))}
                {i % 2 ? (
                  <Rose x={x} y={13 + beads * 10} r={3.6} />
                ) : (
                  <JasmineBud x={x} y={14 + beads * 10} angle={90} size={4.4} />
                )}
              </g>
            );
          })}
        </>
      );
    },
  },
  {
    id: 'jasmine-swag',
    name: 'Jasmine & rose swag',
    description:
      'Festoons of fresh jasmine buds caught up with roses, with marigold tassels — a wedding-mandapam feel.',
    height: 70,
    render: () => {
      const U = 120;
      const n = W / U;
      return (
        <>
          <defs>
            <MarigoldDefs id='t3' />
          </defs>
          {Array.from({ length: n }, (_, i) => {
            const x = i * U;
            const pts = along(x, 6, x + U / 2, 52, x + U, 6, 26);
            return (
              <g key={i}>
                <path
                  d={`M${x},6 Q${x + U / 2},52 ${x + U},6`}
                  fill='none'
                  stroke='#8a8a5a'
                  strokeWidth='1'
                />
                {pts.map((p, k) => (
                  <JasmineBud
                    key={k}
                    x={p.x}
                    y={p.y + (k % 2 ? 2 : -2)}
                    angle={p.angle + (k % 2 ? 40 : -40)}
                  />
                ))}
                <g className='toran-flower' style={sway(i)}>
                  <line
                    x1={x}
                    y1='10'
                    x2={x}
                    y2='44'
                    stroke='#8a8a5a'
                    strokeWidth='.8'
                  />
                  <Marigold x={x} y={40} r={5} fill='url(#t3-mg)' />
                  <JasmineBud x={x - 2} y={50} angle={70} />
                  <JasmineBud x={x + 2} y={50} angle={110} />
                  <circle cx={x} cy={57} r='2.2' fill='#d8402f' />
                </g>
                <Rose x={x} y={8} r={7} />
              </g>
            );
          })}
        </>
      );
    },
  },
  {
    id: 'brass-bells',
    name: 'Brass bells & mango leaves',
    description:
      'A temple-gate toran of brass bells on a beaded chain, alternating with mango leaves.',
    height: 66,
    render: () => {
      const U = 56;
      const n = W / U;
      return (
        <>
          <defs>
            <BrassDefs id='t4' />
            <MarigoldDefs id='t4' />
          </defs>
          {Array.from({ length: W / 6 }, (_, k) => (
            <circle
              key={k}
              cx={k * 6 + 3}
              cy={r2(4 + Math.sin((k * 6 * Math.PI) / U) * 1.2)}
              r='2.1'
              fill='url(#t4-brass)'
            />
          ))}
          {Array.from({ length: n }, (_, i) => {
            const x = i * U;
            const drop = i % 2 ? 14 : 26;
            return (
              <g key={i}>
                <g className='toran-leaf' style={sway(i)}>
                  <MangoLeaf
                    x={x + 14}
                    y={6}
                    len={38}
                    fill={i % 2 ? 'url(#t4-leaf)' : '#62703a'}
                  />
                </g>
                <g className='toran-flower' style={sway(i + 3)}>
                  <line
                    x1={x + 42}
                    y1='6'
                    x2={x + 42}
                    y2={6 + drop}
                    stroke='#a77a3f'
                    strokeWidth='1'
                    strokeDasharray='2 1.2'
                  />
                  <BrassBell x={x + 42} y={6 + drop} s={1.1} id='t4' />
                </g>
              </g>
            );
          })}
        </>
      );
    },
  },
  {
    id: 'temple-cloth',
    name: 'Temple cloth thoranam',
    description:
      'A woven cloth band printed with gold gopurams, with pointed flaps, mirror work and tassels.',
    height: 66,
    render: () => {
      const U = 48;
      const n = W / U;
      const colours = ['#6b2433', '#34382d', '#9a4a1f'];
      return (
        <>
          <defs>
            <BrassDefs id='t5' />
          </defs>
          <rect x='0' y='0' width={W} height='20' fill='#5a1f2b' />
          <line
            x1='0'
            y1='2.5'
            x2={W}
            y2='2.5'
            stroke='#c9a062'
            strokeWidth='1'
          />
          <line
            x1='0'
            y1='17.5'
            x2={W}
            y2='17.5'
            stroke='#c9a062'
            strokeWidth='1'
          />
          {Array.from({ length: n }, (_, i) => {
            const x = i * U;
            const c = x + U / 2;
            return (
              <g key={i}>
                {/* gopuram motif on the band */}
                <path
                  d={`M${c - 7},15 L${c - 5.5},11 L${c + 5.5},11 L${c + 7},15 Z M${c - 5},11 L${c - 3.8},8 L${c + 3.8},8 L${c + 5},11 Z M${c - 3.4},8 L${c - 2.4},6 L${c + 2.4},6 L${c + 3.4},8 Z`}
                  fill='none'
                  stroke='#d8b06a'
                  strokeWidth='.8'
                />
                <circle cx={c} cy='4.8' r='.9' fill='#d8b06a' />
                <circle cx={x} cy='10' r='1.3' fill='#d8b06a' />
                {/* flap */}
                <path
                  d={`M${x + 2},20 L${x + U - 2},20 L${c},50 Z`}
                  fill={colours[i % 3]}
                  stroke='#c9a062'
                  strokeWidth='1'
                />
                <path
                  d={`M${x + 8},23 L${x + U - 8},23 L${c},43 Z`}
                  fill='none'
                  stroke='#c9a062'
                  strokeWidth='.6'
                  strokeDasharray='2 1.5'
                />
                <circle
                  cx={c}
                  cy='29'
                  r='3.6'
                  fill='#f3e6c8'
                  stroke='#c9a062'
                  strokeWidth='1'
                />
                <g className='toran-flower' style={sway(i)}>
                  <line
                    x1={c}
                    y1='50'
                    x2={c}
                    y2='56'
                    stroke='#c9a062'
                    strokeWidth='1'
                  />
                  <path
                    d={`M${c},55 C${c + 3},58 ${c + 3},62 ${c},64 C${c - 3},62 ${c - 3},58 ${c},55 Z`}
                    fill='url(#t5-brass)'
                  />
                </g>
              </g>
            );
          })}
        </>
      );
    },
  },
  {
    id: 'festival-mix',
    name: 'Grand festival toran',
    description:
      'Layered mango leaves, marigold festoons and jasmine strands ending in tiny brass bells.',
    height: 80,
    render: () => {
      const U = 96;
      const n = W / U;
      return (
        <>
          <defs>
            <BrassDefs id='t6' />
            <MarigoldDefs id='t6' />
          </defs>
          <rect x='0' y='1' width={W} height='3' fill='#b58b55' />
          {Array.from({ length: n }, (_, i) => {
            const x = i * U;
            const swag = along(x, 8, x + U / 2, 46, x + U, 8, 13);
            return (
              <g key={i}>
                {Array.from({ length: 4 }, (_, k) => (
                  <g key={k} className='toran-leaf' style={sway(i * 4 + k)}>
                    <MangoLeaf
                      x={x + 12 + k * 24}
                      y={3}
                      len={30}
                      fill={k % 2 ? 'url(#t6-leaf)' : '#62703a'}
                    />
                  </g>
                ))}
                {swag.map((p, k) => (
                  <Marigold
                    key={k}
                    x={p.x}
                    y={p.y}
                    r={4.6}
                    fill={k % 2 ? 'url(#t6-my)' : 'url(#t6-mg)'}
                  />
                ))}
                <g className='toran-flower' style={sway(i)}>
                  <line
                    x1={x}
                    y1='4'
                    x2={x}
                    y2='56'
                    stroke='#a77a3f'
                    strokeWidth='.7'
                  />
                  {[16, 24, 32, 40, 48].map((y, k) => (
                    <JasmineBud key={k} x={x} y={y} angle={90} size={3.8} />
                  ))}
                  <BrassBell x={x} y={56} s={0.9} id='t6' />
                </g>
              </g>
            );
          })}
        </>
      );
    },
  },
  {
    id: 'lotus-kalasam',
    name: 'Gold lotus & kalasam',
    description:
      'A gilded temple toran — twisted gold cord with lotuses and poorna-kumbham kalasam pendants.',
    height: 70,
    render: () => {
      const U = 60;
      const n = W / U;
      const cord = (phase: number) =>
        `M0,5 ${Array.from({ length: W / 10 }, (_, k) => `L${(k + 1) * 10},${r2(5 + Math.sin((k + phase) * 1.3) * 1.6)}`).join(' ')}`;
      return (
        <>
          <defs>
            <BrassDefs id='t7' />
            <linearGradient id='t7-pot' x1='0' x2='1'>
              <stop offset='0' stopColor='#8a6430' />
              <stop offset='.45' stopColor='#f0cf8a' />
              <stop offset='1' stopColor='#7d5a2c' />
            </linearGradient>
          </defs>
          <path d={cord(0)} fill='none' stroke='#c9a062' strokeWidth='1.6' />
          <path d={cord(1.6)} fill='none' stroke='#8a6430' strokeWidth='1.2' />
          {Array.from({ length: n }, (_, i) => {
            const x = i * U;
            const l = x + 15;
            const k = x + 45;
            return (
              <g key={i}>
                {/* lotus */}
                <g
                  transform={`translate(${l - 10} 7)`}
                  fill='url(#t7-brass)'
                  stroke='#6a4b22'
                  strokeWidth='.5'
                >
                  <path d='M10 0 C13 5 13 10 10 15 C7 10 7 5 10 0 Z' />
                  <path d='M10 15 C6 13 3 9 2 4 C6 6 9 10 10 15 Z' />
                  <path d='M10 15 C14 13 17 9 18 4 C14 6 11 10 10 15 Z' />
                  <path d='M10 15 C5 15 1 13 -1 10 C3 9 7 11 10 15 Z' />
                  <path d='M10 15 C15 15 19 13 21 10 C17 9 13 11 10 15 Z' />
                </g>
                {/* kalasam pendant */}
                <g className='toran-flower' style={sway(i)}>
                  <line
                    x1={k}
                    y1='6'
                    x2={k}
                    y2='22'
                    stroke='#a77a3f'
                    strokeWidth='1'
                    strokeDasharray='2 1.2'
                  />
                  <path
                    d={`M${k},22 l-4,4 M${k},22 l4,4 M${k},22 l0,4`}
                    stroke='#5d6b31'
                    strokeWidth='2'
                    strokeLinecap='round'
                  />
                  <ellipse cx={k} cy='29' rx='4.2' ry='4.6' fill='#8a5a2e' />
                  <rect
                    x={k - 4.5}
                    y='32'
                    width='9'
                    height='2.6'
                    rx='1'
                    fill='url(#t7-pot)'
                  />
                  <path
                    d={`M${k - 3.2},34.6 C${k - 9},37 ${k - 10},46 ${k - 6},51 L${k + 6},51 C${k + 10},46 ${k + 9},37 ${k + 3.2},34.6 Z`}
                    fill='url(#t7-pot)'
                    stroke='#6a4b22'
                    strokeWidth='.5'
                  />
                  <path
                    d={`M${k - 7.5},42 Q${k},44.5 ${k + 7.5},42`}
                    stroke='#9e1b32'
                    strokeWidth='1.4'
                    fill='none'
                  />
                  <circle cx={k} cy='55' r='2' fill='url(#t7-brass)' />
                </g>
              </g>
            );
          })}
        </>
      );
    },
  },
];

export function ToranArt({
  id,
  className = '',
}: {
  id: ToranId;
  className?: string;
}) {
  const design = TORANS.find((t) => t.id === id) ?? TORANS[0];
  return (
    <svg
      className={`toran-svg ${className}`}
      width={W}
      height={design.height}
      viewBox={`0 0 ${W} ${design.height}`}
      aria-hidden='true'
    >
      {design.render()}
    </svg>
  );
}
