import type { CSSProperties } from "react";
import { BeachBallDoodle, DuckDoodle, SwimRingDoodle } from "./pool-doodles";

const RAY_COUNT = 14;

function Sunburst() {
  const rays = Array.from({ length: RAY_COUNT }, (_, i) => (360 / RAY_COUNT) * i);

  return (
    <div
      aria-hidden
      className="absolute -right-20 -top-20 h-64 w-64 sm:-right-24 sm:-top-28 sm:h-[30rem] sm:w-[30rem] lg:-right-16 lg:-top-32 lg:h-[38rem] lg:w-[38rem]"
    >
      <div className="absolute inset-0 rounded-full bg-gold-500/25 blur-3xl" />
      <svg viewBox="-160 -160 320 320" className="pool-anim-sun absolute inset-0 h-full w-full">
        <g>
          {rays.map((angle) => (
            <rect
              key={angle}
              x="-6"
              y="-150"
              width="12"
              height="52"
              rx="6"
              fill="#FFC600"
              fillOpacity="0.55"
              transform={`rotate(${angle})`}
            />
          ))}
        </g>
        <circle r="72" fill="#FFC600" fillOpacity="0.92" />
        <circle r="72" fill="none" stroke="#FFF3C4" strokeOpacity="0.6" strokeWidth="3" />
      </svg>
    </div>
  );
}

function WaveRibbon({
  d,
  color,
  opacity,
  duration,
  reverse,
  className,
}: {
  d: string;
  color: string;
  opacity: number;
  duration: number;
  reverse?: boolean;
  className?: string;
}) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-x-0 overflow-hidden ${className ?? ""}`}>
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className={`h-16 w-[200%] sm:h-24 ${reverse ? "pool-anim-wave-r" : "pool-anim-wave-l"}`}
        style={{ "--wave-dur": `${duration}s` } as CSSProperties}
      >
        <path d={d} fill="none" stroke={color} strokeOpacity={opacity} strokeWidth="6" strokeLinecap="round" />
      </svg>
    </div>
  );
}

const WAVE_D =
  "M0,60 C120,20 240,100 360,60 C480,20 600,100 720,60 C840,20 960,100 1080,60 C1200,20 1320,100 1440,60 " +
  "C1560,20 1680,100 1800,60 C1920,20 2040,100 2160,60 C2280,20 2400,100 2520,60 C2640,20 2760,100 2880,60";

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

const BUBBLES: Bubble[] = [
  { left: 4, size: 11, color: "#FFFFFF", opacity: 0.55, duration: 13, delay: -2, drift: 10, rest: 62 },
  { left: 9, size: 24, color: "#6ACFF6", opacity: 0.45, duration: 17, delay: -9, drift: -14, rest: 24 },
  { left: 14, size: 9, color: "#FFC600", opacity: 0.7, duration: 11, delay: -5, drift: 8, rest: 80 },
  { left: 19, size: 18, color: "#F69CA6", opacity: 0.5, duration: 15, delay: -1, drift: -10, rest: 40 },
  { left: 24, size: 32, color: "#00AEEF", opacity: 0.35, duration: 20, delay: -12, drift: 16, rest: 15 },
  { left: 29, size: 13, color: "#FFFFFF", opacity: 0.6, duration: 12, delay: -6, drift: -8, rest: 70 },
  { left: 34, size: 20, color: "#EF3F6C", opacity: 0.4, duration: 16, delay: -3, drift: 12, rest: 32 },
  { left: 39, size: 10, color: "#FFDB4D", opacity: 0.65, duration: 10, delay: -8, drift: -6, rest: 55 },
  { left: 44, size: 28, color: "#6ACFF6", opacity: 0.35, duration: 19, delay: -14, drift: 14, rest: 20 },
  { left: 49, size: 15, color: "#FFFFFF", opacity: 0.5, duration: 14, delay: -4, drift: -12, rest: 75 },
  { left: 54, size: 22, color: "#F69CA6", opacity: 0.45, duration: 17, delay: -10, drift: 10, rest: 45 },
  { left: 59, size: 9, color: "#FFC600", opacity: 0.7, duration: 9, delay: -2, drift: -8, rest: 65 },
  { left: 64, size: 26, color: "#00AEEF", opacity: 0.38, duration: 18, delay: -7, drift: 14, rest: 28 },
  { left: 69, size: 12, color: "#FFFFFF", opacity: 0.55, duration: 12, delay: -13, drift: -10, rest: 58 },
  { left: 74, size: 18, color: "#EF3F6C", opacity: 0.4, duration: 15, delay: -5, drift: 8, rest: 37 },
  { left: 79, size: 30, color: "#6ACFF6", opacity: 0.32, duration: 21, delay: -1, drift: -16, rest: 18 },
  { left: 84, size: 11, color: "#FFDB4D", opacity: 0.65, duration: 11, delay: -9, drift: 10, rest: 72 },
  { left: 89, size: 21, color: "#F69CA6", opacity: 0.42, duration: 16, delay: -6, drift: -12, rest: 42 },
  { left: 94, size: 14, color: "#FFFFFF", opacity: 0.5, duration: 13, delay: -11, drift: 8, rest: 60 },
  { left: 6, size: 36, color: "#00AEEF", opacity: 0.3, duration: 23, delay: -16, drift: -18, rest: 12 },
  { left: 51, size: 8, color: "#FFC600", opacity: 0.7, duration: 8, delay: -3, drift: 6, rest: 85 },
  { left: 96, size: 24, color: "#EF3F6C", opacity: 0.38, duration: 18, delay: -8, drift: 12, rest: 30 },
];

export function PoolBackground() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_-10%,_#0a4a86_0%,_#003568_45%,_#001d3d_100%)]" />

      <Sunburst />

      <WaveRibbon d={WAVE_D} color="#6ACFF6" opacity={0.3} duration={30} className="top-[38%]" />
      <WaveRibbon d={WAVE_D} color="#F69CA6" opacity={0.22} duration={40} reverse className="top-[55%]" />
      <WaveRibbon d={WAVE_D} color="#FFC600" opacity={0.18} duration={50} className="top-[71%]" />

      <div className="absolute inset-0">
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

      <BeachBallDoodle
        className="pool-anim-toy absolute bottom-24 left-4 hidden h-20 w-20 drop-shadow-lg sm:bottom-28 sm:left-8 sm:h-24 sm:w-24 lg:block"
        style={{ "--toy-dur": "6s", "--toy-rot-a": "-6deg", "--toy-rot-b": "3deg" } as CSSProperties}
      />
      <DuckDoodle
        className="pool-anim-toy absolute bottom-24 right-6 hidden h-20 w-20 drop-shadow-lg sm:bottom-28 sm:right-12 sm:h-24 sm:w-24 lg:block"
        style={{ "--toy-dur": "7s", "--toy-delay": "-2s", "--toy-rot-a": "3deg", "--toy-rot-b": "-5deg" } as CSSProperties}
      />
      <SwimRingDoodle
        className="pool-anim-toy absolute left-[6%] top-[44%] hidden h-16 w-16 opacity-85 drop-shadow-lg xl:block"
        style={{ "--toy-dur": "8s", "--toy-delay": "-4s", "--toy-rot-a": "-8deg", "--toy-rot-b": "8deg" } as CSSProperties}
      />
    </div>
  );
}
