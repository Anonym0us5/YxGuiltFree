"use client";
import { useId } from "react";
import type { CupDesign } from "@/content/cupDesigns";
import { cupDesigns } from "@/content/cupDesigns";
import { CharmShape, Y_PATH } from "./YMark";

/** Takeaway cup geometry, viewBox -20 0 360 470 */
const BODY = "M34 100 L266 100 L229 424 Q150 438 71 424 Z";

function Pattern({ d, uid }: { d: CupDesign; uid: string }) {
  switch (d.pattern) {
    case "type":
      return (
        <g fill={d.ink} opacity=".1" style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}>
          {Array.from({ length: 9 }).map((_, i) => (
            <text key={i} x={i % 2 ? -40 : -10} y={140 + i * 36} fontSize="38" letterSpacing="-1">
              Y NOT? Y NOT? Y NOT?
            </text>
          ))}
        </g>
      );
    case "stripes":
      return (
        <g>
          {[0, 1, 2].map((i) => (
            <rect key={i} x="0" y={128 + i * 18} width="300" height="8" fill={i === 1 ? d.accent : d.ink} />
          ))}
          {[0, 1, 2].map((i) => (
            <rect key={`b${i}`} x="0" y={360 + i * 18} width="300" height="8" fill={i === 1 ? d.accent : d.ink} />
          ))}
        </g>
      );
    case "checker":
      return (
        <g>
          <defs>
            <pattern id={`${uid}-chk`} width="36" height="36" patternUnits="userSpaceOnUse">
              <rect width="18" height="18" fill={d.ink} />
              <rect x="18" y="18" width="18" height="18" fill={d.ink} />
            </pattern>
          </defs>
          <rect x="0" y="100" width="300" height="54" fill={`url(#${uid}-chk)`} />
          <rect x="0" y="352" width="300" height="90" fill={`url(#${uid}-chk)`} />
        </g>
      );
    case "beans":
      return (
        <g fill={d.ink} opacity=".22">
          {[
            [60, 140, 20], [130, 125, -30], [210, 150, 40], [250, 210, -10], [50, 220, 60], [90, 330, -40],
            [200, 340, 25], [150, 395, 80], [240, 300, -60], [110, 385, 10], [70, 280, 30], [230, 400, -20],
          ].map(([x, y, r], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
              <ellipse rx="9" ry="13" />
              <path d="M0 -12 C -5 -3, 5 3, 0 12" stroke={d.body} strokeWidth="2.4" fill="none" />
            </g>
          ))}
        </g>
      );
    case "dots":
      return (
        <g fill={d.accent}>
          {Array.from({ length: 48 }).map((_, i) => {
            const col = i % 8;
            const row = Math.floor(i / 8);
            return <circle key={i} cx={20 + col * 38 + (row % 2) * 19} cy={130 + row * 56} r="7" />;
          })}
        </g>
      );
    case "wave":
      return (
        <g fill="none" stroke={d.accent} strokeWidth="7" strokeLinecap="round">
          {[140, 175, 370, 405].map((y) => (
            <path key={y} d={`M-10 ${y} q 20 -14 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0`} />
          ))}
        </g>
      );
    default:
      return (
        <g>
          <rect x="0" y="380" width="300" height="10" fill={d.accent} />
          <rect x="0" y="396" width="300" height="4" fill={d.accent} />
        </g>
      );
  }
}

export interface YCupProps {
  design?: CupDesign;
  charm?: boolean;
  className?: string;
  title?: string;
  /** label shown under the Y mark */
  label?: string;
  width?: number;
  height?: number;
}

export function YCup({ design = cupDesigns[0], charm = true, className, title, label = "guiltfree", width, height }: YCupProps) {
  const raw = useId();
  const uid = `c${raw.replace(/[^a-zA-Z0-9]/g, "")}`;
  const d = design;
  return (
    <svg
      viewBox="-20 0 360 470"
      width={width}
      height={height}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <clipPath id={`${uid}-body`}>
          <path d={BODY} />
        </clipPath>
        <linearGradient id={`${uid}-shade`} x1="34" y1="0" x2="266" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#000" stopOpacity=".34" />
          <stop offset=".1" stopColor="#000" stopOpacity=".1" />
          <stop offset=".26" stopColor="#fff" stopOpacity=".34" />
          <stop offset=".34" stopColor="#fff" stopOpacity=".06" />
          <stop offset=".62" stopColor="#000" stopOpacity="0" />
          <stop offset=".86" stopColor="#000" stopOpacity=".16" />
          <stop offset="1" stopColor="#000" stopOpacity=".42" />
        </linearGradient>
        <linearGradient id={`${uid}-lid`} x1="20" y1="0" x2="280" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#000" stopOpacity=".28" />
          <stop offset=".25" stopColor="#fff" stopOpacity=".45" />
          <stop offset=".4" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".32" />
        </linearGradient>
        <linearGradient id={`${uid}-top`} x1="0" y1="100" x2="0" y2="130" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#000" stopOpacity=".35" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </linearGradient>
        <filter id={`${uid}-paper`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="table" tableValues="0 .09" />
          </feComponentTransfer>
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>

      {/* body */}
      <path d={BODY} fill={d.body} />
      <g clipPath={`url(#${uid}-body)`}>
        <Pattern d={d} uid={uid} />
        {/* Y label */}
        <g transform="translate(96 196) scale(1.08)">
          <path d={Y_PATH} fill={d.ink} />
        </g>
        <text
          x="150"
          y="338"
          textAnchor="middle"
          fill={d.ink}
          fontSize="26"
          style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}
        >
          {label}
        </text>
        <rect x="0" y="100" width="300" height="40" fill={`url(#${uid}-top)`} />
        <path d={BODY} fill={`url(#${uid}-shade)`} />
        <rect x="0" y="0" width="300" height="470" filter={`url(#${uid}-paper)`} fill="#fff" />
        {/* rolled base */}
        <path d="M60 414 Q150 430 240 414 L229 424 Q150 438 71 424 Z" fill="#000" opacity=".18" />
      </g>

      {/* lid */}
      <path d="M40 72 C 44 50 76 40 150 40 C 224 40 256 50 260 72 Z" fill={d.lid} />
      <path d="M40 72 C 44 50 76 40 150 40 C 224 40 256 50 260 72 Z" fill={`url(#${uid}-lid)`} />
      <ellipse cx="196" cy="52" rx="16" ry="4.5" fill="#000" opacity=".28" />
      <path d="M22 80 Q22 72 30 72 H270 Q278 72 278 80 V94 Q278 102 270 102 H30 Q22 102 22 94 Z" fill={d.lid} />
      <path d="M22 80 Q22 72 30 72 H270 Q278 72 278 80 V94 Q278 102 270 102 H30 Q22 102 22 94 Z" fill={`url(#${uid}-lid)`} />
      <rect x="30" y="76" width="240" height="3" rx="1.5" fill="#fff" opacity=".45" />
      <rect x="30" y="96" width="240" height="2" rx="1" fill="#000" opacity=".15" />

      {charm && (
        <g className="cup-charm" style={{ transformOrigin: "262px 100px", transformBox: "view-box" }}>
          <g transform="translate(262 100)">
            <CharmShape color={d.charm} uid={uid} cord={64} />
          </g>
        </g>
      )}
    </svg>
  );
}
