import { useId } from "react";
import { Y_PATH } from "./YMark";
import { YCup } from "./YCup";
import { cupDesigns } from "@/content/cupDesigns";

/**
 * Concept illustration: a Y coffee cart at an evening mehendi.
 * Marigold and jasmine strings, champagne drapes, bokeh, rose urns and a floor reflection.
 * viewBox is 1600×1000; the cart sits right of centre (x≈1040) so copy can sit on the left.
 */

// Deterministic pseudo-random so server and client render identically
const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const BOKEH = Array.from({ length: 46 }, (_, i) => ({
  x: rnd(i) * 1600,
  y: rnd(i + 99) * 640,
  r: 6 + rnd(i + 7) * 34,
  c: ["#ffcf7a", "#ff9d4d", "#ffe2b8", "#ff8fb0", "#ffd27f"][i % 5],
  o: 0.12 + rnd(i + 3) * 0.38,
  blur: i % 3 !== 0,
}));

// Marigold strings: [x, length]
const STRINGS: [number, number][] = [
  [28, 760], [78, 640], [128, 820], [178, 560], [232, 700], [290, 470], [352, 330],
  [1452, 380], [1500, 560], [1546, 720], [1592, 600],
  [470, 130], [560, 90], [650, 150], [1330, 120], [1390, 170],
];

function Lari({ x, len, k }: { x: number; len: number; k: number }) {
  const beads = [];
  const step = 26;
  for (let y = 40; y < len; y += step) {
    const i = Math.round(y / step);
    const sway = Math.sin((y + k * 37) / 90) * 3;
    if (i % 4 === 3) {
      beads.push(
        <g key={y} transform={`translate(${x + sway} ${y})`}>
          <circle r="5.5" fill="#fff8ec" />
          <circle cx="-4" cy="5" r="3.5" fill="#f6ecd8" />
          <circle cx="4" cy="5" r="3.5" fill="#f6ecd8" />
        </g>
      );
    } else {
      const c = i % 4 === 1 ? "#ffb020" : "#ff7a14";
      beads.push(
        <g key={y} transform={`translate(${x + sway} ${y})`}>
          <circle r="12" fill={c} />
          <circle r="12" fill="none" stroke="#c4460a" strokeWidth="3" strokeDasharray="2 3" opacity=".55" />
          <circle r="6" fill="#ffd36b" opacity=".55" />
        </g>
      );
    }
  }
  return (
    <g>
      <line x1={x} y1="0" x2={x} y2={len} stroke="#d9a35a" strokeWidth="1.2" opacity=".6" />
      {beads}
      <path d={`M${x - 6} ${len + 4} l6 18 l6 -18 z`} fill="#d9a35a" opacity=".8" />
    </g>
  );
}

function Rose({ x, y, s = 1, c, d }: { x: number; y: number; s?: number; c: string; d: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="22" fill={c} />
      <path d="M-12 4 C -14 -12, 10 -16, 12 -2 C 13 8, -2 12, -6 4 C -9 -3, 2 -7, 5 -2" fill="none" stroke={d} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M-20 8 C -12 20, 12 22, 20 8" fill="none" stroke={d} strokeWidth="2" opacity=".6" />
    </g>
  );
}

function Urn({ x, u, flip = false }: { x: number; u: string; flip?: boolean }) {
  const roses: [number, number, number, string, string][] = [
    [-60, -40, 1.05, "#fff3e6", "#e2c5a8"], [-18, -70, 1.2, "#ffb3c4", "#e0708e"], [30, -48, 1.1, "#fff3e6", "#e2c5a8"],
    [68, -18, 0.95, "#ffd2a8", "#e09a64"], [-80, 0, 0.9, "#ffb3c4", "#e0708e"], [-30, -14, 1, "#ffd2a8", "#e09a64"],
    [16, -6, 1.05, "#ffb3c4", "#e0708e"], [52, -84, 0.85, "#ffd2a8", "#e09a64"], [-52, -86, 0.8, "#fff3e6", "#e2c5a8"],
  ];
  return (
    <g transform={`translate(${x} 0) scale(${flip ? -1 : 1} 1)`}>
      {/* leaves */}
      {[[-96, -30, -30], [92, -40, 30], [-70, -100, -60], [80, -96, 55], [0, -118, 0], [-104, 14, -10], [104, 6, 14]].map(([lx, ly, r], i) => (
        <ellipse key={i} cx={lx} cy={ly + 700} rx="30" ry="11" fill={i % 2 ? "#4f6b3a" : "#6b8a4a"} transform={`rotate(${r} ${lx} ${ly + 700})`} />
      ))}
      <g transform="translate(0 700)">
        {roses.map(([rx, ry, s, c, d], i) => (
          <Rose key={i} x={rx} y={ry} s={s} c={c} d={d} />
        ))}
      </g>
      {/* brass urn */}
      <path d="M-62 720 C -70 770, -40 790, -30 810 L -34 850 H 34 L 30 810 C 40 790, 70 770, 62 720 Z" fill={`url(#${u}-brass)`} />
      <rect x="-70" y="712" width="140" height="14" rx="7" fill={`url(#${u}-brass)`} />
      <rect x="-44" y="846" width="88" height="14" rx="4" fill="#7a4e1a" />
      <path d="M-40 740 C -44 770, -20 786, -14 800" fill="none" stroke="#fff1c4" strokeWidth="4" opacity=".45" strokeLinecap="round" />
    </g>
  );
}

function Cart({ u, cupScale = 1 }: { u: string; cupScale?: number }) {
  const cups = [cupDesigns[0], cupDesigns[2], cupDesigns[6], cupDesigns[7]];
  return (
    <g>
      {/* brass poles */}
      <rect x="806" y="318" width="10" height="276" fill={`url(#${u}-brass)`} />
      <rect x="1264" y="318" width="10" height="276" fill={`url(#${u}-brass)`} />
      {/* canopy roof + scalloped valance */}
      <path d="M770 318 L 812 262 H 1268 L 1310 318 Z" fill="#fff4e2" />
      <path d="M812 262 H 1268 L 1290 290 H 790 Z" fill="#f2dcbc" opacity=".7" />
      <g>
        {Array.from({ length: 12 }, (_, i) => {
          const x = 770 + i * 45;
          return (
            <g key={i}>
              <path d={`M${x} 318 H ${x + 45} V 352 A 22.5 22.5 0 0 1 ${x} 352 Z`} fill={i % 2 ? "#fff4e2" : "#ff571b"} />
            </g>
          );
        })}
        <path d="M770 318 H 1310" stroke="#d9a35a" strokeWidth="4" />
        {Array.from({ length: 12 }, (_, i) => (
          <circle key={i} cx={792.5 + i * 45} cy="378" r="4" fill="#ffd27f" />
        ))}
      </g>

      {/* espresso machine */}
      <g>
        <rect x="830" y="470" width="176" height="114" rx="12" fill={`url(#${u}-chrome)`} />
        <rect x="830" y="458" width="176" height="16" rx="6" fill="#d9d2ca" />
        <rect x="846" y="446" width="144" height="10" rx="5" fill="none" stroke="#bdb5ad" strokeWidth="3" />
        <rect x="830" y="492" width="176" height="22" fill="#ff571b" />
        <text x="918" y="508" textAnchor="middle" fontSize="13" fontStyle="italic" fill="#fff4e2" style={{ fontFamily: "var(--font-serif)" }}>
          Y
        </text>
        <circle cx="918" cy="534" r="11" fill="#fffaf1" stroke="#8d857e" strokeWidth="3" />
        <path d="M918 534 L 924 528" stroke="#301a13" strokeWidth="2" strokeLinecap="round" />
        {[868, 968].map((gx) => (
          <g key={gx}>
            <path d={`M${gx - 14} 548 H ${gx + 14} L ${gx + 10} 562 H ${gx - 10} Z`} fill="#3a3330" />
            <rect x={gx - 4} y="560" width="40" height="6" rx="3" fill="#191715" transform={`rotate(14 ${gx} 563)`} />
          </g>
        ))}
        <rect x="838" y="572" width="160" height="10" rx="3" fill="#5e5853" />
        <path d="M1006 486 C 1022 490, 1020 530, 1014 560" stroke="#a8a19a" strokeWidth="5" fill="none" strokeLinecap="round" />
        <rect x="846" y="476" width="6" height="96" rx="3" fill="#fff" opacity=".45" />
      </g>

      {/* cups */}
      {cups.map((d, i) => (
        <g key={d.id} transform={`translate(${1046 + i * 54} ${500 + (1 - cupScale) * 40}) scale(${cupScale})`}>
          <YCup design={d} charm={false} width={50} height={74} />
        </g>
      ))}

      {/* counter */}
      <rect x="776" y="584" width="528" height="22" rx="6" fill="#3d2116" />
      <rect x="776" y="584" width="528" height="5" rx="2" fill="#6b3d2a" />
      {/* body */}
      <rect x="796" y="604" width="488" height="200" rx="20" fill={`url(#${u}-cream)`} />
      <rect x="796" y="604" width="488" height="200" rx="20" fill="none" stroke="#d9a35a" strokeWidth="3" />
      <rect x="812" y="622" width="456" height="164" rx="12" fill="none" stroke="#d9a35a" strokeWidth="1.5" opacity=".7" />
      <text x="1040" y="684" textAnchor="middle" fontSize="40" fontStyle="italic" fill="#301a13" style={{ fontFamily: "var(--font-serif)" }}>
        coffee by
      </text>
      <g transform="translate(1001 698) scale(.78)">
        <path d={Y_PATH} fill="#ff571b" />
      </g>
      <path d="M812 786 H 1268" stroke="#ff571b" strokeWidth="6" opacity=".9" />
      {/* marigold garland swag on the counter front */}
      {Array.from({ length: 23 }, (_, i) => {
        const t = i / 22;
        const x = 800 + t * 480;
        const y = 612 + Math.sin(t * Math.PI) * 26;
        return <circle key={i} cx={x} cy={y} r="9" fill={i % 3 === 1 ? "#ffb020" : "#ff7a14"} stroke="#c4460a" strokeWidth="2" strokeDasharray="2 3" />;
      })}
      {/* wheels */}
      {[880, 1200].map((wx) => (
        <g key={wx}>
          <circle cx={wx} cy="812" r="46" fill="#2a1710" />
          <circle cx={wx} cy="812" r="38" fill="none" stroke={`url(#${u}-brass)`} strokeWidth="6" />
          {[0, 45, 90, 135].map((a) => (
            <line key={a} x1={wx - 36} y1="812" x2={wx + 36} y2="812" stroke="#d9a35a" strokeWidth="3" transform={`rotate(${a} ${wx} 812)`} />
          ))}
          <circle cx={wx} cy="812" r="8" fill="#ffd27f" />
        </g>
      ))}
    </g>
  );
}

export function WeddingScene({ className }: { className?: string }) {
  const u = useId().replace(/:/g, "");
  // fairy-light catenary
  const bulbs = Array.from({ length: 25 }, (_, i) => {
    const t = i / 24;
    return { x: 380 + t * 1080, y: 180 + Math.sin(t * Math.PI) * 90 };
  });
  return (
    <svg className={className} viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Concept illustration: a Y coffee cart at an evening mehendi with marigold strings, drapes and roses">
      <defs>
        <linearGradient id={`${u}-night`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#170a07" />
          <stop offset=".6" stopColor="#3a1a10" />
          <stop offset="1" stopColor="#24130f" />
        </linearGradient>
        <radialGradient id={`${u}-glow`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#ffb36b" stopOpacity=".55" />
          <stop offset=".55" stopColor="#c2541f" stopOpacity=".18" />
          <stop offset="1" stopColor="#c2541f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${u}-chrome`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6d6762" />
          <stop offset=".18" stopColor="#f4efe9" />
          <stop offset=".45" stopColor="#a8a19a" />
          <stop offset=".75" stopColor="#ece6df" />
          <stop offset="1" stopColor="#5e5853" />
        </linearGradient>
        <linearGradient id={`${u}-cream`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff8ec" />
          <stop offset="1" stopColor="#ecd4b2" />
        </linearGradient>
        <linearGradient id={`${u}-brass`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a5a1f" />
          <stop offset=".45" stopColor="#f3cf7a" />
          <stop offset="1" stopColor="#a8742a" />
        </linearGradient>
        <linearGradient id={`${u}-drape`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6e2bd" />
          <stop offset="1" stopColor="#c08c58" />
        </linearGradient>
        <linearGradient id={`${u}-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#331a10" />
          <stop offset="1" stopColor="#120806" />
        </linearGradient>
        <linearGradient id={`${u}-fade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".35" />
          <stop offset=".35" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${u}-refl`}>
          <rect x="0" y="860" width="1600" height="140" fill={`url(#${u}-fade)`} />
        </mask>
        <filter id={`${u}-b1`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id={`${u}-b2`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>

      <rect width="1600" height="1000" fill={`url(#${u}-night)`} />
      <ellipse cx="1040" cy="540" rx="720" ry="520" fill={`url(#${u}-glow)`} />

      {/* bokeh depth */}
      <g>
        {BOKEH.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r={b.r} fill={b.c} opacity={b.o} filter={b.blur ? `url(#${u}-b1)` : undefined} />
        ))}
      </g>

      {/* fairy lights */}
      <path d={`M380 180 Q 920 360 1460 180`} fill="none" stroke="#a87a4a" strokeWidth="1.5" opacity=".6" />
      {bulbs.map((b, i) => (
        <g key={i} className="bulb" style={{ animationDelay: `${(i % 6) * 0.4}s` }}>
          <circle cx={b.x} cy={b.y + 6} r="14" fill="#ffd27f" opacity=".35" filter={`url(#${u}-b1)`} />
          <circle cx={b.x} cy={b.y + 6} r="4" fill="#fff1c4" />
        </g>
      ))}

      {/* back drapes */}
      {[0, 1, 2, 3].map((i) => {
        const x0 = -40 + i * 420;
        const x1 = x0 + 420;
        const xm = (x0 + x1) / 2;
        return (
          <g key={i}>
            <path d={`M${x0} -10 H ${x1} V 14 Q ${xm} 190 ${x0} 14 Z`} fill={`url(#${u}-drape)`} opacity=".92" />
            <path d={`M${x0 + 30} 18 Q ${xm} 150 ${x1 - 30} 18`} fill="none" stroke="#fff4dc" strokeWidth="3" opacity=".45" />
            <path d={`M${x0 + 60} 16 Q ${xm} 112 ${x1 - 60} 16`} fill="none" stroke="#9a6a3e" strokeWidth="2" opacity=".35" />
            <circle cx={x1} cy="16" r="16" fill="#ff7a14" />
            <circle cx={x1} cy="16" r="9" fill="#ffd36b" opacity=".6" />
          </g>
        );
      })}

      {/* marigold strings */}
      {STRINGS.map(([x, len], k) => (
        <Lari key={k} x={x} len={len} k={k} />
      ))}

      {/* floor */}
      <rect x="0" y="860" width="1600" height="140" fill={`url(#${u}-floor)`} />
      <ellipse cx="1040" cy="868" rx="420" ry="26" fill="#000" opacity=".35" filter={`url(#${u}-b2)`} />

      {/* reflection */}
      <g mask={`url(#${u}-refl)`}>
        <g transform="translate(0 1724) scale(1 -1)">
          <Cart u={u} />
        </g>
      </g>

      <Urn x={680} u={u} />
      <Urn x={1400} u={u} flip />
      <Cart u={u} />

      {/* petals */}
      {Array.from({ length: 18 }, (_, i) => (
        <ellipse
          key={i}
          cx={560 + rnd(i + 40) * 1000}
          cy={880 + rnd(i + 60) * 100}
          rx="7"
          ry="3.5"
          fill={i % 3 ? "#ff8a2a" : "#ff9fb6"}
          opacity=".85"
          transform={`rotate(${rnd(i) * 180} ${560 + rnd(i + 40) * 1000} ${880 + rnd(i + 60) * 100})`}
        />
      ))}
    </svg>
  );
}
