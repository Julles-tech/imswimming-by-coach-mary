import { cn } from "@/lib/utils";

type WaveDividerProps = {
  className?: string;
  color?: string;
  flip?: boolean;
};

/** Signature lane-line wave used between section bands, echoing pool lane ropes. */
export function WaveDivider({ className, color = "var(--surface)", flip }: WaveDividerProps) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none w-full overflow-hidden leading-none", className, flip && "rotate-180")}
    >
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="h-[50px] w-full sm:h-[70px] md:h-[90px]"
      >
        <path
          d="M0 45 C 180 90, 360 0, 540 40 C 720 80, 900 5, 1080 40 C 1260 75, 1350 20, 1440 45 L1440 90 L0 90 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}
