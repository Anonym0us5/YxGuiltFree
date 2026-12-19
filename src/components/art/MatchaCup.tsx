"use client";
import { useId } from "react";
import { CharmShape, Y_PATH } from "./YMark";

const BODY = "M40 96 L260 96 L226 430 Q150 442 74 430 Z";

/** Clear cup of strawberry matcha. Layer groups carry classes for the assembly animation. */
export function MatchaCup({ className, title, charm = true }: { className?: string; title?: string; charm?: boolean }) {
  const raw = useId();
  const u = `m${raw.replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg viewBox="-20 -60 360 520" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <defs>
        <clipPath id={`${u}-in`}>
          <path d="M46 104 L254 104 L222 424 Q150 435 78 424 Z" />
        </clipPath>
        <linearGradient id={`${u}-straw`} x1="0" y1="330" x2="0" y2="440" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FF8DA6" stopOpacity="0" />
          <stop offset=".18" stopColor="#F2557A" />
          <stop offset="1" stopColor="#C81E4A" />
        </linearGradient>
        <linearGradient id={`${u}-milk`} x1="0" y1="226" x2="0" y2="352" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#F4F1DF" stopOpacity="0" />
          <stop offset=".22" stopColor="#FFF8EC" />
          <stop offset=".8" stopColor="#FFF1EA" />
          <stop offset="1" stopColor="#FFD3DC" />
        </linearGradient>
        <linearGradient id={`${u}-mat`} x1="0" y1="120" x2="0" y2="262" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#9DBE5A" />
          <stop offset=".75" stopColor="#B7D07F" />
          <stop offset="1" stopColor="#E3ECC4" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${u}-glass`} x1="40" y1="0" x2="260" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".08" stopColor="#fff" stopOpacity=".12" />
          <stop offset=".22" stopColor="#fff" stopOpacity=".5" />
          <stop offset=".3" stopColor="#fff" stopOpacity="0" />
          <stop offset=".85" stopColor="#000" stopOpacity=".06" />
          <stop offset=".95" stopColor="#fff" stopOpacity=".35" />
          <stop offset="1" stopColor="#000" stopOpacity=".12" />
        </linearGradient>
        <pattern id={`${u}-seeds`} width="22" height="18" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="6" r="1.6" fill="#7A0E2A" opacity=".55" />
          <circle cx="15" cy="13" r="1.2" fill="#FFE2A0" opacity=".6" />
        </pattern>
      </defs>

      {/* straw */}
      <g className="m-strawstick">
        <rect x="178" y="-52" width="20" height="300" rx="9" fill="#ADC873" transform="rotate(10 188 100)" />
        <rect x="181" y="-52" width="5" height="300" rx="2.5" fill="#fff" opacity=".45" transform="rotate(10 188 100)" />
      </g>

      {/* contents */}
      <g clipPath={`url(#${u}-in)`}>
        <rect x="0" y="96" width="300" height="350" fill="#FFF8EF" opacity=".35" />
        <g className="m-matcha">
          <rect x="0" y="118" width="300" height="146" fill={`url(#${u}-mat)`} />
          <path d="M0 122 q 40 -10 80 0 t 80 0 t 80 0 t 80 0 V140 H0Z" fill="#C9DC97" opacity=".7" />
        </g>
        <g className="m-milk">
          <rect x="0" y="226" width="300" height="128" fill={`url(#${u}-milk)`} />
        </g>
        <g className="m-straw">
          <rect x="0" y="328" width="300" height="120" fill={`url(#${u}-straw)`} />
          <rect x="0" y="352" width="300" height="90" fill={`url(#${u}-seeds)`} />
          <path d="M0 352 q 30 -14 60 -2 t 60 4 t 60 -6 t 60 4 t 60 -2" stroke="#FF9BB0" strokeWidth="6" fill="none" opacity=".7" />
        </g>
        <g className="m-ice">
          {[
            [70, 132, -12], [138, 116, 8], [196, 140, 18], [96, 196, 24], [170, 206, -16], [120, 262, 10],
          ].map(([x, y, r], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
              <rect x="0" y="0" width="56" height="54" rx="12" fill="#fff" fillOpacity=".34" stroke="#fff" strokeOpacity=".9" strokeWidth="2" />
              <rect x="8" y="7" width="22" height="7" rx="3.5" fill="#fff" opacity=".9" />
              <path d="M6 44 Q 28 52 50 42" stroke="#fff" strokeOpacity=".7" strokeWidth="2" fill="none" />
            </g>
          ))}
        </g>
      </g>

      {/* glass */}
      <path d={BODY} fill={`url(#${u}-glass)`} stroke="#fff" strokeOpacity=".85" strokeWidth="3" />
      {/* condensation */}
      <g fill="#fff" className="m-drops">
        {[
          [64, 160, 3], [72, 230, 2.4], [84, 300, 3.2], [90, 380, 2], [226, 170, 2.6], [218, 250, 3.4], [212, 330, 2.2], [206, 396, 3],
          [110, 140, 1.6], [196, 120, 1.8], [100, 352, 1.8], [194, 290, 1.6], [150, 410, 2], [130, 190, 1.2],
        ].map(([x, y, r], i) => (
          <g key={i} opacity=".75">
            <ellipse cx={x} cy={y} rx={r} ry={r * 1.4} />
            <ellipse cx={x - r * 0.3} cy={y - r * 0.4} rx={r * 0.35} ry={r * 0.45} fill="#fff" />
          </g>
        ))}
      </g>
      {/* label band */}
      <g>
        <rect x="104" y="276" width="92" height="54" rx="27" fill="#FFFAF1" opacity=".94" />
        <g transform="translate(118 284) scale(.38)">
          <path d={Y_PATH} fill="#FF571B" />
        </g>
        <text x="174" y="310" textAnchor="middle" fontSize="15" fill="#301A13" style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}>
          matcha
        </text>
      </g>
      {/* flat lid */}
      <path d="M28 84 Q28 76 36 76 H264 Q272 76 272 84 V94 Q272 102 264 102 H36 Q28 102 28 94Z" fill="#fff" fillOpacity=".7" stroke="#fff" strokeWidth="2" />
      <rect x="36" y="80" width="228" height="3" rx="1.5" fill="#fff" />
      {charm && (
        <g className="cup-charm" style={{ transformOrigin: "60px 100px", transformBox: "view-box" }}>
          <g transform="translate(60 100)">
            <CharmShape color="#FF571B" uid={u} cord={58} />
          </g>
        </g>
      )}
    </svg>
  );
}
