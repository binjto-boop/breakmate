/** Static stylised map. Replace with Leaflet later. */
export default function MapPlaceholder({ label }: { label: string }) {
  return (
    <div className="relative h-52 overflow-hidden rounded-card bg-fill">
      <svg viewBox="0 0 360 208" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <rect x="20" y="20" width="90" height="60" rx="8" className="fill-green/25" />
        <rect x="250" y="120" width="90" height="70" rx="8" className="fill-green/25" />
        <path d="M0 150 C80 120 120 180 200 140 S320 90 360 110 V208 H0Z" className="fill-tint/15" />
        <g className="stroke-card" strokeWidth="10" strokeLinecap="round" fill="none">
          <path d="M0 100 H360" />
          <path d="M140 0 V208" />
          <path d="M0 40 L360 70" />
          <path d="M230 0 L260 208" />
        </g>
        <g className="stroke-separator" strokeWidth="1" fill="none">
          <path d="M0 100 H360" />
          <path d="M140 0 V208" />
        </g>
        <circle cx="140" cy="100" r="22" className="fill-tint/20" />
      </svg>
      <div className="absolute left-[calc(140/360*100%)] top-[calc(100/208*100%)] -translate-x-1/2 -translate-y-full">
        <svg width="30" height="40" viewBox="0 0 30 40" aria-hidden>
          <path d="M15 0C7 0 1 6 1 14c0 10 14 25 14 25s14-15 14-25C29 6 23 0 15 0z" className="fill-red" />
          <circle cx="15" cy="14" r="5" fill="white" />
        </svg>
      </div>
      <span className="absolute bottom-2 left-2 rounded-full bg-card/80 px-2.5 py-1 text-[12px] font-medium backdrop-blur">{label}</span>
    </div>
  )
}
