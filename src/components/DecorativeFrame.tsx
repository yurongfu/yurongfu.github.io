import { RepeatingBorder } from './RepeatingBorder'

export function DecorativeFrame({ className = '' }: { className?: string }) {
  return (
    <span
      className={`decorative-frame ${className}`.trim()}
      aria-hidden="true"
    >
      <RepeatingBorder className="decorative-frame__edge--top" />
      <RepeatingBorder className="decorative-frame__edge--bottom" />
    </span>
  )
}
