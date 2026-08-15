import type { CSSProperties } from "react";

type Bubble = {
  left: number;
  size: number;
  color: string;
  opacity: number;
  duration: number;
  delay: number;
  drift: number;
  /** Resting height (as % up from the bottom) shown when motion is off. */
  rest: number;
};

// Pink + yellow only — the brand's warm accent pair — sized down from the
// homepage hero's full bubble field to suit a shorter secondary-page band.
const BUBBLES: Bubble[] = [
  { left: 6, size: 14, color: "#F69CA6", opacity: 0.5, duration: 12, delay: -2, drift: 8, rest: 55 },
  { left: 16, size: 9, color: "#FFC600", opacity: 0.65, duration: 9, delay: -6, drift: -6, rest: 70 },
  { left: 27, size: 20, color: "#EF3F6C", opacity: 0.35, duration: 16, delay: -1, drift: 10, rest: 20 },
  { left: 40, size: 11, color: "#FFE066", opacity: 0.55, duration: 11, delay: -8, drift: -8, rest: 60 },
  { left: 58, size: 16, color: "#F69CA6", opacity: 0.4, duration: 14, delay: -4, drift: 6, rest: 35 },
  { left: 71, size: 8, color: "#FFC600", opacity: 0.6, duration: 8, delay: -10, drift: -5, rest: 78 },
  { left: 83, size: 18, color: "#EF3F6C", opacity: 0.3, duration: 17, delay: -3, drift: 9, rest: 15 },
  { left: 92, size: 12, color: "#FFE066", opacity: 0.5, duration: 13, delay: -7, drift: -7, rest: 48 },
];

/**
 * Continuously rising pink & yellow bubbles for secondary-page hero bands —
 * the same `pool-anim-bubble` motion (and reduced-motion handling) as the
 * homepage hero's PoolBackground, just a smaller, lighter accent set.
 */
export function FloatingBubbles({ className }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ""}`}>
      {BUBBLES.map((b, i) => (
        <span
          key={i}
          className="pool-anim-bubble absolute rounded-full"
          style={
            {
              left: `${b.left}%`,
              bottom: `${b.rest}%`,
              width: b.size,
              height: b.size,
              background: b.color,
              opacity: b.opacity,
              "--bubble-opacity": b.opacity,
              "--bubble-drift": `${b.drift}px`,
              "--bubble-duration": `${b.duration}s`,
              "--bubble-delay": `${b.delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
