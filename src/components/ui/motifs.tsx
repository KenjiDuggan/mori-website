/** Brand marks and decorative shapes. All inline SVG, no image requests. */

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <SealMark className="h-7 w-7" />
      <span className="font-display text-[1.15rem] leading-none tracking-tight">
        Mori<span className="sr-only"> Technologies</span>
        <span aria-hidden className="ml-1.5 align-middle font-sans text-[0.6rem] font-medium uppercase tracking-[0.24em] opacity-60">
          Technologies
        </span>
      </span>
    </span>
  );
}

/** A square hanko-style seal containing three abstract trees (森). */
export function SealMark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 32 32" className={className}>
      <rect x="1" y="1" width="30" height="30" rx="5" fill="var(--color-seal)" />
      <g fill="none" stroke="#f3eee3" strokeWidth="1.8" strokeLinecap="round">
        <path d="M16 6.5v8.5M12 10.5h8M16 10.5l-4 4.5M16 10.5l4 4.5" />
        <path d="M10 17v8.5M6.5 20.5h7M10 20.5l-3.5 4M10 20.5l3.5 4" />
        <path d="M22 17v8.5M18.5 20.5h7M22 20.5l-3.5 4M22 20.5l3.5 4" />
      </g>
    </svg>
  );
}

/** Hand-drawn feeling ensō ring, used as a quiet accent. */
export function Enso({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 400 400" className={className} fill="none">
      <path
        d="M318 118c34 46 40 112 6 164-36 56-112 86-180 66C76 328 34 262 46 192 58 120 124 58 202 54c46-2 86 14 112 40"
        stroke="currentColor"
        strokeWidth="14"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path
        d="M318 118c-6-8-12-14-18-20"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}

/** Concentric contour lines, like a raked zen garden. */
export function Contours({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 600 600" className={className} fill="none" stroke="currentColor">
      {Array.from({ length: 9 }, (_, i) => (
        <circle key={i} cx="300" cy="300" r={60 + i * 30} strokeWidth="1" opacity={0.55 - i * 0.05} />
      ))}
    </svg>
  );
}
