/** Breakmate mark: two free periods (white) offset in time, and the yellow block where they overlap is the time you both are free. */
export default function Logo({ size = 36, wordmark = false }: { size?: number; wordmark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width={size} height={size} viewBox="0 0 100 100" aria-label="Breakmate" role="img" className="shrink-0">
        <rect width="100" height="100" rx="22" fill="#007AFF" />
        <defs>
          <clipPath id="bm-logo-clip">
            <rect x="10" y="26" width="48" height="22" rx="7" />
            <rect x="42" y="52" width="48" height="22" rx="7" />
          </clipPath>
        </defs>
        <rect x="10" y="26" width="48" height="22" rx="7" fill="#fff" />
        <rect x="42" y="52" width="48" height="22" rx="7" fill="#fff" />
        <rect x="42" y="20" width="16" height="60" fill="#FFD60A" clipPath="url(#bm-logo-clip)" />
      </svg>
      {wordmark && <span className="text-[22px] font-bold leading-none tracking-tight">Breakmate</span>}
    </span>
  )
}
