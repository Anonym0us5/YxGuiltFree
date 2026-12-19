"use client";
import { useId } from "react";
import { Y_PATH } from "./YMark";

/** Each fry: [x, y, length, rotation, width]. Baingan skin edge on one side. */
const FRIES: [number, number, number, number, number][] = [
  [104, 60, 230, -24, 30], [150, 30, 250, -10, 32], [196, 44, 238, 4, 30], [240, 34, 250, 16, 32],
  [286, 70, 220, 28, 30], [128, 96, 210, -16, 28], [218, 86, 220, 8, 30], [262, 104, 200, 22, 28],
  [172, 80, 226, -4, 30], [90, 130, 180, -34, 26], [308, 128, 176, 38, 26],
];

export function Fries({ className, title, detail = false }: { className?: string; title?: string; detail?: boolean }) {
  const raw = useId();
  const u = `f${raw.replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg viewBox="0 0 420 470" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <defs>
        <linearGradient id={`${u}-fry`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#B8651B" />
          <stop offset=".22" stopColor="#E9A140" />
          <stop offset=".5" stopColor="#F6C566" />
          <stop offset=".78" stopColor="#E29A36" />
          <stop offset="1" stopColor="#A85718" />
        </linearGradient>
        <pattern id={`${u}-crumb`} width="14" height="12" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.6" fill="#8E4612" opacity=".55" />
          <circle cx="10" cy="8" r="1.3" fill="#FFE3A0" opacity=".75" />
          <circle cx="7" cy="1" r=".9" fill="#7A3A0E" opacity=".5" />
        </pattern>
        <linearGradient id={`${u}-tray`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#C93E08" />
          <stop offset=".3" stopColor="#FF6A30" />
          <stop offset=".55" stopColor="#FF571B" />
          <stop offset="1" stopColor="#B8380A" />
        </linearGradient>
        <radialGradient id={`${u}-dip`} cx=".45" cy=".4" r=".6">
          <stop offset="0" stopColor="#FFB26B" />
          <stop offset="1" stopColor="#E0601E" />
        </radialGradient>
        <filter id={`${u}-soft`}>
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      <ellipse cx="210" cy="448" rx="170" ry="16" fill="#301A13" opacity=".28" filter={`url(#${u}-soft)`} />

      <g className="fries-sticks">
        {FRIES.map(([x, y, len, rot, w], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${rot} ${w / 2} ${len})`}>
            <rect width={w} height={len} rx={w * 0.42} fill={`url(#${u}-fry)`} />
            <rect width={w} height={len} rx={w * 0.42} fill={`url(#${u}-crumb)`} />
            <rect x={w - 7} y="6" width="6" height={len - 12} rx="3" fill="#4B2340" opacity=".85" />
            <rect x="5" y="10" width="4" height={len * 0.5} rx="2" fill="#FFF1C9" opacity=".55" />
          </g>
        ))}
      </g>

      {/* paper tray */}
      <path d="M58 250 L362 250 L330 440 Q210 456 90 440 Z" fill={`url(#${u}-tray)`} />
      <path d="M50 240 H370 Q376 240 375 248 L372 262 H48 L45 248 Q44 240 50 240Z" fill="#FF7A45" />
      <rect x="52" y="244" width="316" height="4" rx="2" fill="#fff" opacity=".35" />
      <g transform="translate(166 300) scale(.88)">
        <path d={Y_PATH} fill="#FFF3DF" />
      </g>
      <text x="210" y="418" textAnchor="middle" fontSize="22" fill="#FFF3DF" style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}>
        guiltfree
      </text>

      {detail && (
        <g className="fries-flakes" fill="#3E7A2E">
          {[[140, 230], [230, 210], [300, 236], [180, 176], [260, 160], [120, 190]].map(([x, y], i) => (
            <path key={i} d={`M${x} ${y} l6 -3 l2 5 z`} />
          ))}
          {[[150, 210], [214, 236], [276, 196], [196, 150]].map(([x, y], i) => (
            <circle key={`r${i}`} cx={x} cy={y} r="2.4" fill="#C42F12" />
          ))}
        </g>
      )}
    </svg>
  );
}

/** Small dip ramekin used as a supporting object. */
export function Dip({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 110" className={className} aria-hidden>
      <ellipse cx="80" cy="98" rx="62" ry="9" fill="#301A13" opacity=".25" />
      <path d="M16 36 L144 36 L130 92 Q80 104 30 92Z" fill="#FFFAF1" />
      <path d="M16 36 L144 36 L130 92 Q80 104 30 92Z" fill="#000" opacity=".05" />
      <ellipse cx="80" cy="36" rx="64" ry="16" fill="#FFF3DF" />
      <ellipse cx="80" cy="38" rx="54" ry="11" fill="#E66A28" />
      <ellipse cx="68" cy="35" rx="20" ry="4" fill="#FFC38A" opacity=".8" />
    </svg>
  );
}
