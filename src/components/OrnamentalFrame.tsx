import type { ReactNode } from 'react'

type OrnamentalFrameProps = {
  children: ReactNode
  className?: string
}

export function OrnamentalFrame({
  children,
  className = '',
}: OrnamentalFrameProps) {
  return (
    <div className={`ornamental-frame ${className}`.trim()}>
      <span className="ornamental-frame__corner ornamental-frame__corner--tl" aria-hidden="true" />
      <span className="ornamental-frame__corner ornamental-frame__corner--tr" aria-hidden="true" />
      <span className="ornamental-frame__corner ornamental-frame__corner--bl" aria-hidden="true" />
      <span className="ornamental-frame__corner ornamental-frame__corner--br" aria-hidden="true" />
      {children}
    </div>
  )
}
