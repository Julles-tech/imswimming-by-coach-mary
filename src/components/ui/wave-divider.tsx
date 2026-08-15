import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type WaveDividerProps = {
  className?: string;
  color?: string;
  flip?: boolean;
};

const WAVE_D =
  "M0,45 C120,85 240,5 360,45 C480,85 600,5 720,45 C840,85 960,5 1080,45 C1200,85 1320,5 1440,45 " +
  "C1560,85 1680,5 1800,45 C1920,85 2040,5 2160,45 C2280,85 2400,5 2520,45 C2640,85 2760,5 2880,45 " +
  "L2880,90 L0,90 Z";

/** Signature lane-line wave used between section bands — drifts continuously, echoing real water. */
export function WaveDivider({ className, color = "var(--surface)", flip }: WaveDividerProps) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none w-full overflow-hidden leading-none", className, flip && "rotate-180")}
    >
      <svg
        viewBox="0 0 2880 90"
        preserveAspectRatio="none"
        className="pool-anim-wave-l h-[50px] w-[200%] sm:h-[70px] md:h-[90px]"
        style={{ "--wave-dur": "22s" } as CSSProperties}
      >
        <path d={WAVE_D} fill={color} />
      </svg>
    </div>
  );
}
