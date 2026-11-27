/** Three sizes only: 32 (stacks, small rows), 44 (headers, list rows), 96 (profile). */
export default function Avatar({ src, name, size = 44, ring = false }: { src: string; name: string; size?: 32 | 44 | 96; ring?: boolean }) {
  if (!src) {
    return (
      <span
        style={{ width: size, height: size, fontSize: size * 0.42 }}
        className="flex shrink-0 items-center justify-center rounded-full bg-fill font-semibold text-label-2"
        aria-label={name}
      >
        {(name.trim()[0] ?? '?').toUpperCase()}
      </span>
    )
  }
  return (
    <img
      src={src}
      alt={name}
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`shrink-0 rounded-full bg-fill object-cover ${ring ? 'ring-2 ring-card' : ''}`}
    />
  )
}
