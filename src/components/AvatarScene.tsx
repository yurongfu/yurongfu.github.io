import { useEffect, useRef } from 'react'
import { PIECE_PATHS, type PieceKind } from './pieces'
import './AvatarScene.css'

/*
 * The keeper at the board: an original, flat-painted portrait of Yurong
 * leaning over a chessboard under a hanging lamp. Composition after an
 * editorial "player over the board" photograph; colour and drawing after
 * muted, textured, geometric chess paintings. Everything is drawn here in
 * SVG so it stays crisp and can react to the visitor.
 */

/* ---------- board geometry (a simple one-point perspective) ---------- */

const FAR_Y = 560
const NEAR_Y = 905
const FAR_L = 214
const FAR_R = 586
const NEAR_L = -70
const NEAR_R = 870
const Z_FAR = 1.8
const Z_NEAR = 1
const FOCAL = (NEAR_Y - FAR_Y) / (1 / Z_NEAR - 1 / Z_FAR)
const HORIZON = NEAR_Y - FOCAL / Z_NEAR

/* the figure is drawn at 1:1 and scaled up around the board's far edge */
const FIGURE = 'translate(400 560) scale(1.16) translate(-400 -560)'

const depthAt = (row: number) => Z_FAR - ((Z_FAR - Z_NEAR) * row) / 8
const rowY = (row: number) => HORIZON + FOCAL / depthAt(row)

function boardX(col: number, y: number) {
  const t = (y - FAR_Y) / (NEAR_Y - FAR_Y)
  const left = FAR_L + (NEAR_L - FAR_L) * t
  const right = FAR_R + (NEAR_R - FAR_R) * t
  return left + ((right - left) * col) / 8
}

function squarePath(row: number, col: number) {
  const y0 = rowY(row)
  const y1 = rowY(row + 1)
  return `M${boardX(col, y0)} ${y0}L${boardX(col + 1, y0)} ${y0}L${boardX(col + 1, y1)} ${y1}L${boardX(col, y1)} ${y1}Z`
}

const squares = Array.from({ length: 64 }, (_, index) => {
  const row = Math.floor(index / 8)
  const col = index % 8
  return { key: index, d: squarePath(row, col), dark: (row + col) % 2 === 1 }
})

type ScenePiece = {
  kind: PieceKind
  row: number
  col: number
  side: 'ivory' | 'ink'
  href?: string
  label?: string
}

const scenePieces: ScenePiece[] = [
  { kind: 'rook', row: 0, col: 0, side: 'ink' },
  { kind: 'king', row: 0, col: 4, side: 'ink' },
  { kind: 'pawn', row: 1, col: 1, side: 'ink' },
  { kind: 'pawn', row: 1, col: 5, side: 'ink' },
  { kind: 'knight', row: 2, col: 2, side: 'ink' },
  { kind: 'pawn', row: 3, col: 4, side: 'ink' },
  { kind: 'knight', row: 4, col: 5, side: 'ivory', href: '/arcana', label: 'Arcana' },
  { kind: 'bishop', row: 5, col: 2, side: 'ivory', href: '#about', label: 'About' },
  { kind: 'pawn', row: 6, col: 4, side: 'ivory', href: '#spread', label: 'The Spread' },
  { kind: 'rook', row: 6, col: 7, side: 'ivory', href: '#diary', label: 'Diary' },
]

function pieceTransform(row: number, col: number) {
  const z = depthAt(row + 0.62)
  const y = HORIZON + FOCAL / z
  const x = (boardX(col, y) + boardX(col + 1, y)) / 2
  const scale = 0.86 / z
  return { x, y, scale }
}

function BoardPiece({ piece }: { piece: ScenePiece }) {
  const { x, y, scale } = pieceTransform(piece.row, piece.col)
  const body = (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse className="scene-piece__shadow" cx="6" cy="2" rx="30" ry="7" />
      <path className={`scene-piece__body scene-piece__body--${piece.side}`} d={PIECE_PATHS[piece.kind]} />
      {piece.label && (
        <g className="scene-piece__tag" transform="translate(0 -128)">
          <rect x="-58" y="-17" width="116" height="30" />
          <text y="4">{piece.label}</text>
        </g>
      )}
    </g>
  )

  if (!piece.href) return <g className="scene-piece">{body}</g>

  return (
    <a className="scene-piece scene-piece--link" href={piece.href} aria-label={`${piece.label} — move this ${piece.kind}`}>
      {body}
    </a>
  )
}

/* ---------- the portrait ---------- */

export function AvatarScene() {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const box = svg.getBoundingClientRect()
        const eyeX = box.left + box.width / 2
        const eyeY = box.top + box.height * 0.3
        const dx = Math.max(-1, Math.min(1, (event.clientX - eyeX) / (box.width * 0.8)))
        const dy = Math.max(-1, Math.min(1, (event.clientY - eyeY) / (box.height * 0.8)))
        svg.style.setProperty('--gaze-x', `${(dx * 3.5).toFixed(2)}px`)
        svg.style.setProperty('--gaze-y', `${(dy * 2).toFixed(2)}px`)
      })
    }
    window.addEventListener('pointermove', onMove)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  const far = rowY(0)
  const rim = 14

  return (
    <svg
      ref={svgRef}
      className="avatar-scene"
      viewBox="0 0 800 900"
      role="img"
      aria-labelledby="avatar-scene-title"
    >
      <title id="avatar-scene-title">
        An illustrated Yurong, with long lilac hair, a purple rose and a black
        ribbon, leans over a chessboard under a hanging lamp, lifting a queen
        and looking straight at you.
      </title>
      <defs>
        <pattern id="wall-checks" width="120" height="120" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)">
          <rect width="120" height="120" fill="#305868" />
          <rect width="60" height="60" fill="#284b59" />
          <rect x="60" y="60" width="60" height="60" fill="#284b59" />
        </pattern>
        <pattern id="speckle" width="23" height="19" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="4" r="1" fill="#f1e6d0" />
          <circle cx="15" cy="12" r=".8" fill="#f1e6d0" />
          <circle cx="9" cy="16" r=".6" fill="#b69a60" />
        </pattern>
        <pattern id="stitches" width="9" height="9" patternUnits="userSpaceOnUse">
          <rect width="9" height="9" fill="#171316" />
          <rect x="3" y="1" width="2" height="4" fill="#b69a60" opacity=".55" />
        </pattern>
        <linearGradient id="lamp-light" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f1e6d0" stopOpacity=".34" />
          <stop offset=".55" stopColor="#b9a67b" stopOpacity=".12" />
          <stop offset="1" stopColor="#b9a67b" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="vignette" cx=".5" cy=".42" r=".75">
          <stop offset=".55" stopColor="#171316" stopOpacity="0" />
          <stop offset="1" stopColor="#171316" stopOpacity=".55" />
        </radialGradient>
        <clipPath id="eye-left">
          <path d="M354 272C362 263 382 262 390 269C382 277 364 278 354 272Z" />
        </clipPath>
        <clipPath id="eye-right">
          <path d="M446 272C438 263 418 262 410 269C418 277 436 278 446 272Z" />
        </clipPath>
        <filter id="paper-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7" result="noise" />
          <feColorMatrix in="noise" type="saturate" values="0" result="grey" />
          <feComponentTransfer in="grey" result="grain">
            <feFuncA type="table" tableValues="0 .2" />
          </feComponentTransfer>
          <feComposite in="grain" in2="SourceGraphic" operator="in" />
        </filter>
      </defs>

      {/* wall: a tilted checked cloth, like a painted backdrop */}
      <rect width="800" height="900" fill="url(#wall-checks)" />
      <rect width="800" height="900" fill="url(#speckle)" opacity=".28" />

      {/* the keeper, drawn a little larger than life so she leans into the frame */}
      <g transform={FIGURE}>
        {/* hair, behind everything */}
        <path
          className="avatar__hair"
          d="M400 98C326 98 282 150 282 222C282 300 298 382 264 452C252 482 242 520 234 566H566C558 520 548 482 536 452C502 382 518 300 518 222C518 150 474 98 400 98Z"
        />
        <path
          className="avatar__strand"
          d="M304 250C300 330 296 410 262 520M326 300C322 380 300 460 290 560M496 250C500 330 504 410 538 520M474 300C478 380 500 460 510 560"
        />

        {/* shoulders and bodice */}
        <path
          className="avatar__skin"
          d="M296 412C330 396 364 390 400 390C436 390 470 396 504 412C534 428 548 452 552 486V566H248V486C252 452 266 428 296 412Z"
        />
        <path
          className="avatar__skin-shade"
          d="M440 393C476 398 504 412 504 412C534 428 548 452 552 486V566H522C522 500 494 440 440 393Z"
        />
        <path className="avatar__bodice" d="M306 474C344 458 378 468 400 486C422 468 456 458 494 474L508 566H292Z" fill="url(#stitches)" />
        <path className="avatar__piping" d="M306 474C344 458 378 468 400 486C422 468 456 458 494 474" />
        <path className="avatar__strap" d="M334 466L352 402M466 466L448 402" />

        {/* front locks of hair over the shoulders */}
        <path className="avatar__hair" d="M334 226C326 300 332 368 298 452L318 458C344 384 346 310 344 238Z" />
        <path className="avatar__hair" d="M466 226C474 300 468 368 502 452L482 458C456 384 454 310 456 238Z" />

        {/* neck, choker, crescent */}
        <path className="avatar__skin-shade" d="M378 326L380 398C393 408 407 408 420 398L422 326Z" />
        <path className="avatar__choker" d="M379 374H421V386H379Z" />
        <path className="avatar__crescent" d="M392 395A11 11 0 1 0 410 405A8 8 0 1 1 392 395Z" />

        {/* face: soft angular planes, painted flat */}
        <path
          className="avatar__skin"
          d="M334 210C332 258 340 290 357 318C372 340 388 352 400 354C412 352 428 340 443 318C460 290 468 258 466 210Z"
        />
        <path
          className="avatar__skin-shade"
          d="M400 354C412 352 428 340 443 318C460 290 468 258 466 210H442C452 262 438 310 400 354Z"
        />
        <ellipse className="avatar__blush" cx="362" cy="300" rx="15" ry="6" />
        <ellipse className="avatar__blush" cx="438" cy="300" rx="15" ry="6" />

        <path className="avatar__brow" d="M357 253C367 249 380 249 389 252M411 252C420 249 433 249 443 253" />
        <g className="avatar__eyes">
          <path className="avatar__eye-white" d="M354 272C362 263 382 262 390 269C382 277 364 278 354 272Z" />
          <path className="avatar__eye-white" d="M446 272C438 263 418 262 410 269C418 277 436 278 446 272Z" />
          <g clipPath="url(#eye-left)">
            <g className="avatar__gaze">
              <circle className="avatar__iris" cx="373" cy="271" r="6.8" />
              <circle className="avatar__pupil" cx="373" cy="271" r="2.8" />
              <circle className="avatar__glint" cx="375.5" cy="268.5" r="1.5" />
            </g>
            <path className="avatar__lid" d="M346 255H398V267C386 263 366 263 354 270Z" />
          </g>
          <g clipPath="url(#eye-right)">
            <g className="avatar__gaze">
              <circle className="avatar__iris" cx="427" cy="271" r="6.8" />
              <circle className="avatar__pupil" cx="427" cy="271" r="2.8" />
              <circle className="avatar__glint" cx="429.5" cy="268.5" r="1.5" />
            </g>
            <path className="avatar__lid" d="M402 255H454V270C434 263 414 263 402 267Z" />
          </g>
          <path className="avatar__lash" d="M347 267L354 272C362 265 381 263 391 268" />
          <path className="avatar__lash" d="M453 267L446 272C438 265 419 263 409 268" />
          <path className="avatar__lower-lid" d="M357 275C366 279 380 279 387 273M413 273C420 279 434 279 443 275" />
        </g>

        <path className="avatar__nose" d="M401 278L397 303L405 305" />
        <circle className="avatar__mole" cx="360" cy="288" r="2" />
        <path className="avatar__lip" d="M386 323C392 317 398 320 400 320C402 320 408 317 414 323C408 326 392 326 386 323Z" />
        <path className="avatar__lip avatar__lip--lower" d="M388 324C394 334 406 334 412 324Z" />
        <path className="avatar__lip-shine" d="M396 329H403" />

        {/* blunt fringe, with a few loose strands across the face */}
        <path
          className="avatar__hair"
          d="M326 238C316 152 358 118 400 118C442 118 484 152 474 238L462 234L451 244L440 235L428 245L417 235L406 244L395 235L384 245L373 235L362 244L351 235L340 244Z"
        />
        <path className="avatar__strand" d="M362 140C356 170 350 200 346 226M410 132C416 170 420 200 418 230M446 146C454 176 458 206 460 232" />
        <path className="avatar__loose" d="M356 240C372 270 364 302 384 342M440 242C430 272 446 300 434 334" />

        {/* purple roses and the black ribbon */}
        <path className="avatar__ribbon" d="M486 190L516 170L512 204ZM486 190L462 174L470 204ZM482 196L500 330L490 322L480 328ZM490 194L526 316L516 312L506 318Z" />
        <path className="avatar__leaf" d="M436 160L412 140L448 146ZM486 140L512 120L504 152Z" />
        <g className="avatar__rose-head">
          <circle cx="464" cy="150" r="28" className="avatar__rose" />
          <circle cx="462" cy="148" r="21" className="avatar__rose avatar__rose--light" />
          <circle cx="465" cy="151" r="13" className="avatar__rose" />
          <circle cx="463" cy="149" r="6" className="avatar__rose avatar__rose--deep" />
          <path className="avatar__rose-curl" d="M440 156C446 172 474 176 486 160M446 136C456 126 474 126 482 138" />
          <circle cx="494" cy="178" r="16" className="avatar__rose" />
          <circle cx="493" cy="177" r="10" className="avatar__rose avatar__rose--light" />
          <circle cx="494" cy="178" r="4.5" className="avatar__rose avatar__rose--deep" />
        </g>

        {/* the raised arm, lifting a queen like a decision */}
        <g className="avatar__raised">
          <path className="avatar__limb" d="M304 432L208 320" strokeWidth="38" />
          <path className="avatar__limb" d="M208 320L284 198" strokeWidth="30" />
          <path className="avatar__limb avatar__limb--shade" d="M222 318L290 208" strokeWidth="9" />
          <g transform="translate(334 236) scale(.62)">
            <path className="scene-piece__body scene-piece__body--ivory" d={PIECE_PATHS.queen} />
          </g>
          <ellipse className="avatar__skin" cx="296" cy="184" rx="22" ry="16" transform="rotate(-35 296 184)" />
          <path className="avatar__limb" d="M302 172L327 162" strokeWidth="10" />
          <path className="avatar__limb" d="M308 190L329 182" strokeWidth="10" />
          <circle className="avatar__nail" cx="329" cy="161" r="4.5" />
          <circle className="avatar__nail" cx="331" cy="182" r="4.5" />
        </g>
      </g>

      {/* the board */}
      <path
        className="board__rim"
        d={`M${FAR_L - rim} ${far - rim}H${FAR_R + rim}L${NEAR_R + rim * 3} ${NEAR_Y}H${NEAR_L - rim * 3}Z`}
      />
      {squares.map((square) => (
        <path key={square.key} className={square.dark ? 'board__square board__square--dark' : 'board__square'} d={square.d} />
      ))}
      <rect y={far - rim} width="800" height={NEAR_Y - far + rim} fill="url(#speckle)" opacity=".18" pointerEvents="none" />

      {scenePieces.map((piece) => (
        <BoardPiece key={`${piece.kind}-${piece.row}-${piece.col}`} piece={piece} />
      ))}

      {/* the resting arm, fingertips on the board's edge */}
      <g transform={FIGURE}>
        <path className="avatar__limb" d="M512 434L552 512" strokeWidth="36" />
        <path className="avatar__limb" d="M552 512L556 584" strokeWidth="28" />
        <path className="avatar__limb avatar__limb--shade" d="M566 516L568 580" strokeWidth="8" />
        <ellipse className="avatar__skin" cx="558" cy="598" rx="18" ry="14" />
        <path className="avatar__limb" d="M548 604L544 622M560 608L560 626M571 604L575 620" strokeWidth="8" />
        <circle className="avatar__nail" cx="544" cy="623" r="3.8" />
        <circle className="avatar__nail" cx="560" cy="627" r="3.8" />
        <circle className="avatar__nail" cx="575" cy="621" r="3.8" />
      </g>

      {/* the hanging lamp and its cone of light */}
      <path className="lamp__cord" d="M400 0V4" />
      <path className="lamp__shade" d="M350 34H450L426 -4H374Z" />
      <path className="lamp__rim" d="M350 34H450" />
      <path className="lamp__light" d="M358 34H442L800 900H0Z" fill="url(#lamp-light)" />
      <path d="M358 34H442L800 900H0Z" fill="url(#speckle)" opacity=".3" pointerEvents="none" />

      <rect width="800" height="900" fill="url(#vignette)" pointerEvents="none" />
      <rect width="800" height="900" fill="#f1e6d0" filter="url(#paper-grain)" pointerEvents="none" />
    </svg>
  )
}
