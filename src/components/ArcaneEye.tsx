type ArcaneEyeProps = {
  className?: string
}

export function ArcaneEye({ className = '' }: ArcaneEyeProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 180 120"
      role="img"
      aria-label="Antique-gold arcane eye emblem"
      focusable="false"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="90" cy="60" r="48" strokeWidth="1" />
        <circle cx="90" cy="60" r="42" strokeWidth=".65" strokeDasharray="1 3" />
        <path
          d="M36 60Q62 29 90 38Q118 29 144 60Q118 91 90 82Q62 91 36 60Z"
          strokeWidth="1.7"
        />
        <path d="M57 60Q73 43 90 45Q107 43 123 60Q107 77 90 75Q73 77 57 60Z" />
        <circle cx="90" cy="60" r="10" strokeWidth="1.2" />
        <circle cx="90" cy="60" r="3" fill="currentColor" stroke="none" />
        <path d="M90 12V3M90 117v-9M42 60h-9M147 60h-9" strokeWidth="1.2" />
        <path d="m90 3-3 5 3-1 3 1-3-5ZM90 117l-3-5 3 1 3-1-3 5Z" />
        <path d="m47 27-6-6m92 92-6-6m0-80 6-6m-92 92 6-6" />
        <path d="M18 60h8m128 0h8M90 0v7m0 106v7" strokeWidth=".7" />
        <path d="m28 60 4-2v4l-4-2Zm124 0 4-2v4l-4-2Z" />
        <path d="M55 20q-7-8-15-5 7 2 9 10m76 75q7 8 15 5-7-2-9-10" />
      </g>
      <path
        d="M26 18c-8-8-14 3-5 7 4 1 6-2 5-7Zm128 84c8 8 14-3 5-7-4-1-6 2-5 7Z"
        fill="currentColor"
      />
    </svg>
  )
}
