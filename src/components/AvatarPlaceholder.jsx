// Reusable portrait component: renders real photo when provided,
// or a clean, fast-loading placeholder with initials.
export default function AvatarPlaceholder({
  photo,
  initials,
  name,
  variant = 'navy',
  sizeClass = 'w-20 h-20',
}) {
  if (photo) {
    return (
      <img
        src={photo}
        alt={name}
        loading="lazy"
        className={`${sizeClass} rounded-2xl object-cover border-2 border-saffron/40 shadow-sm shrink-0`}
      />
    )
  }

  const bgStyles =
    variant === 'saffron'
      ? 'bg-gradient-to-br from-saffron-50 to-saffron-100 text-navy border-saffron/40'
      : 'bg-gradient-to-br from-navy-50 to-navy-100 text-navy border-navy/15'

  return (
    <div
      role="img"
      aria-label={`${name} photo placeholder`}
      className={`${sizeClass} ${bgStyles} rounded-2xl border-2 flex flex-col items-center justify-center shrink-0 select-none shadow-sm`}
    >
      <span className="font-heading font-bold text-xl tracking-tight leading-none">
        {initials}
      </span>
      <span className="mt-1 text-[9px] font-medium uppercase tracking-wider text-navy/55">
        Photo
      </span>
    </div>
  )
}
