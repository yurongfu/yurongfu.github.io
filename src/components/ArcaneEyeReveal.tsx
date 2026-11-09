import { ArcaneEye } from './ArcaneEye'
import './ArcaneEyeReveal.css'

type ArcaneEyeRevealProps = {
  active: boolean
}

export function ArcaneEyeReveal({ active }: ArcaneEyeRevealProps) {
  if (!active) {
    return null
  }

  return (
    <div className="arcane-eye-reveal" aria-hidden="true">
      <ArcaneEye className="arcane-eye-reveal__emblem" />
    </div>
  )
}
