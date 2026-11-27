export default function Avatar({ src, name, size = 40, ring = false }: { src: string; name: string; size?: number; ring?: boolean }) {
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
