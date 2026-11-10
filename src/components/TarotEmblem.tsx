type TarotEmblemProps = {
  projectId: string
}

export function TarotEmblem({ projectId }: TarotEmblemProps) {
  return (
    <span className={`tarot-emblem tarot-emblem--${projectId}`} aria-hidden="true">
      <svg className="tarot-emblem__drawing" viewBox="0 0 200 180">
        <circle className="tarot-emblem__ring" cx="100" cy="86" r="68" />
        <circle className="tarot-emblem__ring tarot-emblem__ring--inner" cx="100" cy="86" r="61" />
        <path className="tarot-emblem__ornament" d="M100 8v14m0 128v14M22 86h14m128 0h14M45 31l10 10m90 90 10 10m0-110-10 10M55 131l-10 10" />
        <path className="tarot-emblem__ornament" d="m100 3 3 5-3 5-3-5zm0 156 3 5-3 5-3-5zM17 86l5-3 5 3-5 3zm156 0 5-3 5 3-5 3z" />

        {projectId === 'tower' && (
          <g className="tarot-emblem__ink">
            <path d="M73 135V74l8-8V49h38v17l8 8v61z" />
            <path d="M78 49 100 33l22 16M87 49V38m26 11V38M89 135v-24h22v24" />
            <path className="tarot-emblem__accent" d="M98 57 88 78l13-4-7 21 18-27-13 3 8-14" />
            <path d="M82 88h8v12h-8zm28 0h8v12h-8zM73 135h54m-46 6h38" />
            <path className="tarot-emblem__fine" d="m66 65-8-7m76 7 8-7M69 114l-8 9m78-9 8 9" />
          </g>
        )}

        {projectId === 'magician' && (
          <g className="tarot-emblem__ink">
            <path d="M61 65q18-10 39 2 21-12 39-2v58q-20-9-39 3-19-12-39-3z" />
            <path d="M100 67v59M67 76q13-5 25 1m-25 9q13-5 25 1m16-10q13-6 25-1m-25 10q13-6 25-1" />
            <path className="tarot-emblem__accent" d="M132 45q-9 20-20 38m20-38 4-9 1 11-5-2zm-15 28 8 5m-11-1 6 6" />
            <circle cx="71" cy="53" r="7" />
            <path d="M71 60v12m-5-5h10m-5 0 6 5m-6-5-6 5" />
            <path className="tarot-emblem__fine" d="M79 48q8-11 17-5m25 11 8-6" />
          </g>
        )}

        {projectId === 'chariot' && (
          <g className="tarot-emblem__ink">
            <path d="m69 55 61 61m0-61-61 61" />
            <path d="m64 50 9 2-7 7zm71 0-9 2 7 7zM64 121l9-2-7-7zm71 0-9-2 7-7z" />
            <path className="tarot-emblem__accent" d="M100 57 124 70v27q0 23-24 34Q76 120 76 97V70z" />
            <path d="M100 68v48m-15-39h30m-25 22 10 10 10-10" />
            <circle cx="100" cy="86" r="8" />
          </g>
        )}

        {projectId === 'moon' && (
          <g className="tarot-emblem__ink">
            <path className="tarot-emblem__accent" d="M112 35a27 27 0 1 0 24 40 23 23 0 0 1-24-40z" />
            <path d="M66 119V91l10-9 10 9v28m0 0V74l13-12 13 12v45m0 0V91l10-9 10 9v28z" />
            <path d="M96 72h6v10h-6zm-24 25h5v8h-5zm49 0h5v8h-5zM61 119h78" />
            <path className="tarot-emblem__fine" d="M67 127q9-5 18 0t18 0 18 0 18 0m-68 8q9-5 18 0t18 0 18 0 18 0" />
            <path className="tarot-emblem__ornament" d="m74 44 2 4 4 1-4 2-2 4-2-4-4-2 4-1zm56 12 2 4 4 1-4 2-2 4-2-4-4-2 4-1z" />
          </g>
        )}

        {projectId === 'wheel-of-fortune' && (
          <g className="tarot-emblem__ink">
            <circle cx="100" cy="86" r="39" />
            <circle className="tarot-emblem__accent" cx="100" cy="86" r="29" />
            <circle cx="100" cy="86" r="8" />
            <path d="M100 47v31m0 16v31M61 86h31m16 0h31M72.5 58.5l22 22m11 11 22 22m0-55-22 22m-11 11-22 22" />
            <path className="tarot-emblem__fine" d="m100 56 4 19 17 11-17 3-4 27-4-27-17-3 17-11z" />
            <path d="m100 40 5 7h-10zm40 46 7 5-7 5zm-40 40-5-7h10zm-40-40-7-5 7-5z" />
            <path className="tarot-emblem__accent" d="m100 78 7 8-7 8-7-8z" />
          </g>
        )}

        {projectId === 'judgement' && (
          <g className="tarot-emblem__ink">
            <path d="M95 89Q73 52 49 63q11 7 12 19-17-14-27-5 17 6 20 23 13-9 30 4m21-15q22-37 46-26-11 7-12 19 17-14 27-5-17 6-20 23-13-9-30 4" />
            <path className="tarot-emblem__fine" d="m57 69 17 18m-23-8 23 17m68-27-17 18m23-8-23 17m-73-7 23 9m61-9-23 9" />
            <path className="tarot-emblem__accent" d="m90 96 24 5-7 7-4 28-8-1 4-28z" />
            <path d="m107 102 23-12m-14-3 17 9m-17-17 17 17" />
            <circle cx="100" cy="83" r="5" />
            <path className="tarot-emblem__ornament" d="m100 35 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1zm0 99v13m-7-7h14" />
          </g>
        )}
      </svg>
      {projectId === 'chariot' && (
        <img className="tarot-emblem__asset tarot-emblem__asset--sword" src="/assets/sword.png" alt="" />
      )}
      {projectId === 'moon' && (
        <img className="tarot-emblem__asset tarot-emblem__asset--roses" src="/assets/moonroses.png" alt="" />
      )}
    </span>
  )
}
