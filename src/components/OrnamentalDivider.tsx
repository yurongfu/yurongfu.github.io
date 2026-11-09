type OrnamentAsset = 'rose' | 'rose-vine' | 'moon-roses' | 'sword' | 'moon-dragon'

const ornamentSources: Record<OrnamentAsset, string> = {
  rose: '/assets/roses-frame3.png',
  'rose-vine': '/assets/roses-frame2.png',
  'moon-roses': '/assets/moonroses.png',
  sword: '/assets/sword.png',
  'moon-dragon': '/assets/moondragon.png',
}

export function OrnamentalDivider({
  asset,
  className = '',
}: {
  asset: OrnamentAsset
  className?: string
}) {
  return (
    <img
      className={`ornamental-divider ${className}`.trim()}
      src={ornamentSources[asset]}
      alt=""
      aria-hidden="true"
    />
  )
}
