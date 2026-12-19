/** Wavy black-and-cream checkerboard band, lifted from the floor in the brand's logo art. */
export function CheckerWave({ className, uid, flip = false, light = "#FBEFD8", dark = "#160F0C" }: { className?: string; uid: string; flip?: boolean; light?: string; dark?: string }) {
  const top = "M0 46 C 160 10, 320 10, 480 40 S 800 76, 960 44 S 1280 6, 1440 36";
  const bot = "L1440 104 C 1280 132, 1120 132, 960 106 S 640 70, 480 100 S 160 140, 0 112 Z";
  return (
    <svg className={className} viewBox="0 0 1440 140" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false" style={flip ? { transform: "scaleY(-1)" } : undefined}>
      <defs>
        <pattern id={`${uid}-ck`} width="56" height="56" patternUnits="userSpaceOnUse" patternTransform="rotate(-8) skewX(-12)">
          <rect width="56" height="56" fill={light} />
          <rect width="28" height="28" fill={dark} />
          <rect x="28" y="28" width="28" height="28" fill={dark} />
        </pattern>
      </defs>
      <path d={top + bot} fill={`url(#${uid}-ck)`} />
      <path d={top} fill="none" stroke={dark} strokeWidth="5" />
      <path d={"M1440 104 C 1280 132, 1120 132, 960 106 S 640 70, 480 100 S 160 140, 0 112"} fill="none" stroke={dark} strokeWidth="5" />
    </svg>
  );
}

/** Organic cobalt blob, as in the logo backdrop. */
export function Blob({ className, d = 0, color = "#1F47D6" }: { className?: string; d?: 0 | 1 | 2; color?: string }) {
  const paths = [
    "M141 18c52-14 112 6 140 50s22 98-10 132-92 52-140 40S38 186 22 142 6 54 40 32s49-5 101-14z",
    "M60 40c40-38 120-44 168-12s64 96 36 140-96 70-152 56S6 168 4 120s16-42 56-80z",
    "M120 6c60 6 132 40 150 96s-20 116-78 140-128 4-164-44S-6 92 26 52 60 0 120 6z",
  ];
  return (
    <svg className={className} viewBox="0 0 300 260" aria-hidden focusable="false">
      <path d={paths[d]} fill={color} />
    </svg>
  );
}

/** Small cartoon sparkle, used sparingly as an accent. */
export function Sparkle({ className, color = "#FFD23F" }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden focusable="false">
      <path d="M20 2 C 22 14, 26 18, 38 20 C 26 22, 22 26, 20 38 C 18 26, 14 22, 2 20 C 14 18, 18 14, 20 2 Z" fill={color} stroke="#160F0C" strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
  );
}
