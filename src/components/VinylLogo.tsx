import type { SVGProps } from "react";

interface VinylLogoProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

/**
 * Replay signature vinyl disc mark:
 * dark vinyl disc (#1A1512), concentric grooves, tomato center label (#D9482B),
 * and paper spindle hole (#F3E9D7).
 */
export function VinylLogo({ size = 80, className = "", ...props }: VinylLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Replay vinyl record logo"
      className={className}
      {...props}
    >
      {/* Outer vinyl disc */}
      <circle cx="50" cy="50" r="48" fill="#1A1512" stroke="#2B1E16" strokeWidth="2" />

      {/* Concentric record grooves */}
      <circle cx="50" cy="50" r="41" stroke="#2B1E16" strokeWidth="1" />
      <circle cx="50" cy="50" r="35" stroke="#2B1E16" strokeWidth="1" />
      <circle cx="50" cy="50" r="29" stroke="#2B1E16" strokeWidth="1" />
      <circle cx="50" cy="50" r="23" stroke="#2B1E16" strokeWidth="1" />

      {/* Tomato center label */}
      <circle cx="50" cy="50" r="17" fill="#D9482B" stroke="#2B1E16" strokeWidth="2" />

      {/* Inner label ring */}
      <circle cx="50" cy="50" r="11" stroke="#F3E9D7" strokeWidth="1" strokeDasharray="3 3" />

      {/* Spindle hole */}
      <circle cx="50" cy="50" r="4" fill="#F3E9D7" stroke="#2B1E16" strokeWidth="1.5" />
    </svg>
  );
}
