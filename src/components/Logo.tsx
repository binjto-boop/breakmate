/** Breakmate mark: two free periods (white) offset in time, and the yellow line is the moment you both are free. */
export default function Logo({ size = 36, wordmark = false }: { size?: number; wordmark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width={size} height={size} viewBox="0 0 100 100" aria-label="Breakmate" role="img" className="shrink-0">
        <rect width="100" height="100" rx="22" fill="#007AFF" />
        <rect x="14" y="24" width="46" height="22" rx="11" fill="#fff" />
        <rect x="40" y="54" width="46" height="22" rx="11" fill="#fff" />
        <rect x="43" y="16" width="14" height="68" rx="7" fill="#FFD60A" />
      </svg>
      {wordmark && <span className="text-[22px] font-bold leading-none tracking-tight">Breakmate</span>}
    </span>
  )
}
