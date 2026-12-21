export function Logo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className ?? 'size-7'}
    >
      {/* Outer machined open-C precision calibration frame */}
      <path
        d="M27 11V5H5V27H27V21"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Cardinal micro-index ticks on the outer frame */}
      <path
        d="M16 2.5V5M16 27V29.5M2.5 16H5M24.5 16H29.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
        opacity="0.55"
      />
      {/* Inner optical horizon reticle arc (echoes the rotary dial) */}
      <path
        d="M20.8 11.2A6.75 6.75 0 1 0 20.8 20.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      {/* Single locked Leica Cinnabar datum core */}
      <rect
        x="14.25"
        y="14.25"
        width="3.5"
        height="3.5"
        className="fill-primary-500 dark:fill-primary-400"
      />
    </svg>
  )
}

export default Logo
