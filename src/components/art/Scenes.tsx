"use client";
import { useId } from "react";
import { cupDesigns } from "@/content/cupDesigns";
import { YCup } from "./YCup";
import { MatchaCup } from "./MatchaCup";
import { Fries } from "./Fries";
import { Y_PATH, CharmShape } from "./YMark";

export type SceneKind = "cup" | "matcha" | "fries" | "mahjong" | "music" | "cheers" | "charm" | "arch";

function Mahjong() {
  const tiles = [
    { x: 40, y: 120, r: -8, g: "竹" }, { x: 130, y: 104, r: 4, g: "中" }, { x: 222, y: 118, r: 10, g: "發" },
    { x: 84, y: 214, r: 14, g: "東" }, { x: 178, y: 220, r: -6, g: "Y" },
  ];
  return (
    <svg viewBox="0 0 400 400" aria-hidden className="scene-svg">
      {tiles.map((t, i) => (
        <g key={i} transform={`translate(${t.x} ${t.y}) rotate(${t.r} 40 52)`}>
          <rect x="4" y="8" width="80" height="104" rx="12" fill="#2F6B4F" />
          <rect width="80" height="100" rx="12" fill="#FFFAF1" />
          <rect x="6" y="6" width="68" height="88" rx="8" fill="none" stroke="#E9DFC9" strokeWidth="2" />
          {t.g === "Y" ? (
            <g transform="translate(18 26) scale(.44)">
              <path d={Y_PATH} fill="#FF571B" />
            </g>
          ) : (
            <text x="40" y="66" textAnchor="middle" fontSize="42" fill={i % 2 ? "#C8331B" : "#2F6B4F"} style={{ fontFamily: "serif" }}>
              {t.g}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

function Music() {
  return (
    <svg viewBox="0 0 400 400" aria-hidden className="scene-svg">
      <g className="spin-slow" style={{ transformOrigin: "200px 200px" }}>
        <circle cx="200" cy="200" r="150" fill="#191715" />
        {[130, 112, 94, 76].map((r) => (
          <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="#3A3330" strokeWidth="1.5" />
        ))}
        <circle cx="200" cy="200" r="54" fill="#FF571B" />
        <g transform="translate(182 182) scale(.36)">
          <path d={Y_PATH} fill="#FFF3DF" />
        </g>
        <path d="M110 120 A 130 130 0 0 1 200 70" stroke="#fff" strokeOpacity=".2" strokeWidth="10" fill="none" />
      </g>
      <path d="M330 60 L300 230" stroke="#FFDC75" strokeWidth="8" strokeLinecap="round" />
      <rect x="284" y="222" width="34" height="24" rx="6" fill="#FFDC75" transform="rotate(10 300 234)" />
    </svg>
  );
}

function Arch() {
  return (
    <svg viewBox="0 0 400 400" aria-hidden className="scene-svg">
      <path d="M70 400 V190 A130 130 0 0 1 330 190 V400 Z" fill="#FF7A45" />
      <path d="M110 400 V200 A90 90 0 0 1 290 200 V400 Z" fill="#FFF3DF" />
      <path d="M110 400 V200 A90 90 0 0 1 290 200 V400 Z" fill="#FFDC75" opacity=".35" />
      <g transform="translate(160 150) scale(.8)">
        <path d={Y_PATH} fill="#FF571B" />
      </g>
      <rect x="150" y="300" width="100" height="16" rx="8" fill="#B45839" />
      <path d="M150 316 L160 400 M250 316 L240 400" stroke="#B45839" strokeWidth="8" />
    </svg>
  );
}

function Charm() {
  const raw = useId();
  const u = `s${raw.replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg viewBox="0 0 400 400" aria-hidden className="scene-svg">
      <g transform="translate(200 30) scale(2.6)">
        <CharmShape color="#FF571B" uid={u} cord={34} />
      </g>
      <text x="200" y="360" textAnchor="middle" fontSize="28" fill="#301A13" style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}>
        who owes you a coffee?
      </text>
    </svg>
  );
}

export function Scene({ kind }: { kind: SceneKind }) {
  switch (kind) {
    case "cup":
      return <YCup design={cupDesigns[1]} className="scene-svg" />;
    case "matcha":
      return <MatchaCup className="scene-svg" />;
    case "fries":
      return <Fries className="scene-svg" detail />;
    case "mahjong":
      return <Mahjong />;
    case "music":
      return <Music />;
    case "charm":
      return <Charm />;
    case "arch":
      return <Arch />;
    case "cheers":
      return (
        <div className="scene-cheers">
          <YCup design={cupDesigns[0]} charm={false} className="scene-svg cheers-l" />
          <YCup design={cupDesigns[2]} charm={false} className="scene-svg cheers-r" />
        </div>
      );
  }
}

/** Evening wedding coffee-cart scene. Original illustration, not a photo of a real event. */
export function CoffeeCart({ className }: { className?: string }) {
  const raw = useId();
  const u = `k${raw.replace(/[^a-zA-Z0-9]/g, "")}`;
  const bulbs = Array.from({ length: 15 });
  return (
    <svg viewBox="0 0 900 620" className={className} role="img" aria-label="Illustration of a Y coffee cart dressed with marigolds and string lights at an evening celebration">
      <defs>
        <radialGradient id={`${u}-glow`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#FFC97A" stopOpacity=".55" />
          <stop offset="1" stopColor="#FFC97A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${u}-wood`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF3DF" />
          <stop offset="1" stopColor="#F1DCC0" />
        </linearGradient>
        <filter id={`${u}-blur`}>
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      <ellipse cx="450" cy="300" rx="420" ry="260" fill={`url(#${u}-glow)`} />

      {/* string lights */}
      <path d="M0 70 Q 225 160 450 90 T 900 80" stroke="#5A3B2E" strokeWidth="2" fill="none" />
      {bulbs.map((_, i) => {
        const t = i / (bulbs.length - 1);
        const x = t * 900;
        const y = t < 0.5 ? 70 + Math.sin(t * 2 * Math.PI) * 70 * (1 - t) + t * 40 : 90 + Math.sin((t - 0.5) * 2 * Math.PI) * 30;
        return (
          <g key={i} className="bulb" style={{ animationDelay: `${(i % 5) * 0.6}s` }}>
            <circle cx={x} cy={y + 14} r="14" fill="#FFD58A" opacity=".35" filter={`url(#${u}-blur)`} />
            <circle cx={x} cy={y + 14} r="5.5" fill="#FFE6B0" />
          </g>
        );
      })}

      {/* florals behind */}
      {[[120, 470, 1.1], [780, 470, 1.2], [70, 400, 0.8], [840, 390, 0.9]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M0 140 C -10 80 10 40 0 0" stroke="#4E6B35" strokeWidth="5" fill="none" />
          <path d="M0 90 q -40 -10 -50 -40 q 34 4 50 40Z M0 70 q 40 -14 52 -44 q -36 6 -52 44Z" fill="#6E8F45" />
          {[[0, -10], [-26, 20], [26, 14], [-12, 44], [16, 50]].map(([fx, fy], j) => (
            <g key={j}>
              <circle cx={fx} cy={fy} r="22" fill={j % 2 ? "#FFA5B9" : "#FFFAF1"} />
              <circle cx={fx} cy={fy} r="9" fill={j % 2 ? "#F27A97" : "#FFE2B8"} />
            </g>
          ))}
        </g>
      ))}

      {/* cart */}
      <g transform="translate(250 140)">
        {/* awning */}
        <path d="M-20 60 L420 60 L400 0 L0 0 Z" fill="#FFF3DF" />
        {Array.from({ length: 8 }).map((_, i) => (
          <path key={i} d={`M${i * 55 - 20 + 2} 60 L${i * 55 + 35} 60 L${i * 50 + 50} 0 L${i * 50} 0Z`} fill={i % 2 ? "#FFF3DF" : "#FF571B"} />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <path key={`s${i}`} d={`M${i * 55 - 20} 60 q 27.5 30 55 0`} fill={i % 2 ? "#FFF3DF" : "#FF571B"} />
        ))}
        {/* poles */}
        <rect x="6" y="60" width="10" height="170" fill="#B45839" />
        <rect x="384" y="60" width="10" height="170" fill="#B45839" />
        {/* counter */}
        <rect x="-10" y="220" width="420" height="22" rx="6" fill="#301A13" />
        <rect x="0" y="242" width="400" height="170" rx="10" fill={`url(#${u}-wood)`} />
        <rect x="0" y="304" width="400" height="14" fill="#FF571B" />
        <g transform="translate(160 326) scale(.8)">
          <path d={Y_PATH} fill="#FF571B" />
        </g>
        <text x="200" y="290" textAnchor="middle" fontSize="26" fill="#301A13" style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}>
          coffee by Y
        </text>
        {/* marigold garland */}
        <path d="M0 246 Q 100 290 200 250 T 400 246" stroke="none" fill="none" id={`${u}-gar`} />
        {Array.from({ length: 22 }).map((_, i) => {
          const t = i / 21;
          const x = t * 400;
          const y = 238 + Math.abs(Math.sin(t * Math.PI * 2)) * 14;
          return <circle key={i} cx={x} cy={y} r="9" fill={i % 3 === 0 ? "#FFB020" : "#FF8A1E"} stroke="#E46A0A" strokeWidth="1.5" />;
        })}
        {/* machine + cups */}
        <rect x="40" y="150" width="120" height="70" rx="10" fill="#C8C2BA" />
        <rect x="48" y="158" width="104" height="22" rx="6" fill="#E9E4DE" />
        <rect x="70" y="190" width="14" height="22" fill="#5C5650" />
        <rect x="112" y="190" width="14" height="22" fill="#5C5650" />
        {[cupDesigns[0], cupDesigns[2], cupDesigns[6], cupDesigns[7]].map((d, i) => (
          <g key={d.id} transform={`translate(${196 + i * 46} 140)`}>
            <YCup design={d} charm={false} width={56} height={80} />
          </g>
        ))}
        {/* wheels */}
        <circle cx="60" cy="420" r="34" fill="#301A13" />
        <circle cx="60" cy="420" r="14" fill="#FF571B" />
        <circle cx="340" cy="420" r="34" fill="#301A13" />
        <circle cx="340" cy="420" r="14" fill="#FF571B" />
      </g>
      {/* petals */}
      {[[200, 560], [260, 590], [640, 570], [700, 596], [480, 604], [560, 588]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="9" ry="5" fill={i % 2 ? "#FF8A1E" : "#FFA5B9"} transform={`rotate(${i * 40} ${x} ${y})`} />
      ))}
    </svg>
  );
}
