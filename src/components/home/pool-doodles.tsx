import type { SVGProps } from "react";

/** Flat, chunky pool-toy illustrations for the hero background — kept simple and geometric on purpose. */

export function BeachBallDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 80 80" fill="none" {...props}>
      <g>
        <path d="M40 40 L40 0 A40 40 0 0 1 74.64 20 Z" fill="#EF3F6C" />
        <path d="M40 40 L74.64 20 A40 40 0 0 1 74.64 60 Z" fill="#FFC600" />
        <path d="M40 40 L74.64 60 A40 40 0 0 1 40 80 Z" fill="#00AEEF" />
        <path d="M40 40 L40 80 A40 40 0 0 1 5.36 60 Z" fill="#F69CA6" />
        <path d="M40 40 L5.36 60 A40 40 0 0 1 5.36 20 Z" fill="#FFFFFF" />
        <path d="M40 40 L5.36 20 A40 40 0 0 1 40 0 Z" fill="#6ACFF6" />
      </g>
      <circle cx="40" cy="40" r="39" stroke="#003568" strokeOpacity="0.18" strokeWidth="2" />
      <ellipse
        cx="27"
        cy="24"
        rx="12"
        ry="7"
        fill="#FFFFFF"
        fillOpacity="0.35"
        transform="rotate(-30 27 24)"
      />
    </svg>
  );
}

export function DuckDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 90 80" fill="none" {...props}>
      <ellipse cx="48" cy="56" rx="34" ry="22" fill="#FFC600" />
      <circle cx="30" cy="30" r="17" fill="#FFC600" />
      <path d="M14 28 Q0 28 2 34 Q10 38 17 32 Z" fill="#EF3F6C" />
      <circle cx="25" cy="26" r="3.2" fill="#003568" />
      <path d="M60 40 Q74 34 78 44 Q68 48 58 46 Z" fill="#FFDB4D" />
    </svg>
  );
}

export function SwimRingDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 80 80" fill="none" {...props}>
      <circle cx="40" cy="40" r="27" fill="none" stroke="#F69CA6" strokeWidth="20" />
      <circle
        cx="40"
        cy="40"
        r="27"
        fill="none"
        stroke="#FFC600"
        strokeWidth="20"
        strokeDasharray="28 28.6"
      />
      <circle cx="40" cy="40" r="37" stroke="#003568" strokeOpacity="0.15" strokeWidth="2" fill="none" />
      <circle cx="40" cy="40" r="17" stroke="#003568" strokeOpacity="0.15" strokeWidth="2" fill="none" />
    </svg>
  );
}
