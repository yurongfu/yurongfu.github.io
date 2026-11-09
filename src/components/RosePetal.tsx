type RosePetalProps = {
  color: string
  variant: number
}

const petalShapes = [
  'M12 2C17 6 22 13 19 21C17 27 12 30 12 30S5 26 4 19C3 12 7 6 12 2Z',
  'M12 2C18 5 21 11 19 18C18 25 12 30 12 30S6 26 4 20C2 13 6 5 12 2Z',
  'M12 2C16 5 23 11 20 19C18 26 12 30 12 30S4 26 4 18C4 11 8 5 12 2Z',
]

export function RosePetal({ color, variant }: RosePetalProps) {
  const shape = petalShapes[variant % petalShapes.length]

  return (
    <svg
      className="rose-petal"
      viewBox="0 0 24 32"
      aria-hidden="true"
      focusable="false"
    >
      <path d={shape} fill={color} />
      <path
        d="M12 5C11 12 13 20 12 27"
        fill="none"
        stroke="#e8dccf"
        strokeOpacity=".42"
        strokeWidth=".8"
      />
      <path
        d="M12 16 8 12M12 20l4-4"
        fill="none"
        stroke="#e8dccf"
        strokeOpacity=".28"
        strokeWidth=".6"
      />
    </svg>
  )
}
