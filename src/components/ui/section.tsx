import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionProps = {
  children: ReactNode;
  className?: string;
  tone?: "cream" | "surface" | "navy" | "aqua";
  id?: string;
};

const toneStyles: Record<NonNullable<SectionProps["tone"]>, string> = {
  cream: "bg-cream-100 text-ink-900",
  surface: "bg-surface text-ink-900",
  navy: "bg-navy-900 text-white",
  aqua: "bg-aqua-100 text-ink-900",
};

export function Section({ children, className, tone = "surface", id }: SectionProps) {
  return (
    <section id={id} className={cn("relative", toneStyles[tone], className)}>
      {children}
    </section>
  );
}

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>{children}</div>;
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "font-display text-sm font-bold uppercase tracking-[0.2em] text-blue-500",
        className
      )}
    >
      {children}
    </p>
  );
}
