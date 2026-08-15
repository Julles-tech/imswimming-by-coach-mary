import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Stand-in for real photography. Swap for an actual next/image once
 * client photos are supplied — see CLAUDE.md placeholders list.
 */
export function PhotoPlaceholder({
  className,
  gradient = "linear-gradient(155deg, #3fa9e0 0%, #0a2c47 100%)",
  label,
  icon,
}: {
  className?: string;
  gradient?: string;
  label?: string;
  icon?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-[var(--radius-lg)]",
        className
      )}
      style={{ background: gradient }}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_20%,white,transparent_35%),radial-gradient(circle_at_80%_75%,white,transparent_30%)]"
      />
      {icon && <div className="relative text-white/85">{icon}</div>}
      {label && (
        <span className="absolute bottom-4 left-4 right-4 text-xs font-medium text-white/70">
          {label}
        </span>
      )}
    </div>
  );
}
