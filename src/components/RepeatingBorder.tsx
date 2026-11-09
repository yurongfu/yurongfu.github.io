export function RepeatingBorder({ className = '' }: { className?: string }) {
  return (
    <span
      className={`repeating-border ${className}`.trim()}
      aria-hidden="true"
    />
  )
}
