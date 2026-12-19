import { Y_PATH } from "@/components/art/YMark";

/**
 * Logo lockup following the brand's published artwork: brush-script orange "y",
 * a small "x", and GUILT / FREE set in a soft serif. Interim vector rebuilt from
 * public brand material; swap for the official logo file when it is supplied.
 */
export function Wordmark({ className, tone = "ink" }: { className?: string; tone?: "ink" | "cream" }) {
  return (
    <span className={`wordmark wordmark-${tone} ${className ?? ""}`}>
      <svg className="wordmark-svg" viewBox="0 0 172 62" aria-hidden focusable="false">
        <g transform="translate(-4 -1) scale(.64)">
          <path d={Y_PATH} fill="#FF5A0A" />
        </g>
        <text x="57" y="47" className="wm-x">x</text>
        <text x="72" y="27" className="wm-t">GUILT</text>
        <text x="72" y="54" className="wm-t">FREE</text>
      </svg>
      <span className="sr-only">Y × GuiltFree</span>
    </span>
  );
}
