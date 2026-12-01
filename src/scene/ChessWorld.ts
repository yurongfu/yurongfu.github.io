import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import type { BoardEntry } from '../data/board'
import { buildPiece } from './pieceGeometry'

/*
 * The whole homepage: a giant tarot card laid out as a chessboard, in a
 * valley of castles and dragons, drawn like a plate from an old storybook.
 * Red pieces are projects, ivory pieces are the rest of the archive. Hover
 * lifts a piece; clicking flies the camera to it.
 */

type Callbacks = {
  onHover: (id: string | null) => void
  onSelect: (id: string) => void
}

type PieceRecord = {
  entry: BoardEntry
  group: THREE.Group
  home: THREE.Vector3
  lift: number
  targetLift: number
}

const PALETTE = {
  ink: 0x171316,
  ivory: 0xf1e6d0,
  red: 0xa83f40,
  redpurple: 0x8e5264,
  lilac: 0xd7c5dd,
  green: 0x365a54,
  gold: 0xb69a60,
  /* dusk over the castle valley, a faded plum grey */
  dusk: 0x2b2229,
}

const PIECE_SCALE = 1.18
const DEFAULT_CAMERA = new THREE.Vector3(-1.4, 8.6, 14.5)
const DEFAULT_TARGET = new THREE.Vector3(-1.4, 1.9, -2.6)
// on tall screens the board sits in the lower half, under the title
const TALL_CAMERA = new THREE.Vector3(0, 12, 19.5)
const TALL_TARGET = new THREE.Vector3(0, 6.8, -2)

export function squareToPosition(square: string) {
  const file = square.charCodeAt(0) - 97
  const rank = Number(square.slice(1))
  return new THREE.Vector3(file - 3.5, 0, 4.5 - rank)
}

/* the board is a tarot card: a printed frame with the 8x8 grid inked inside */
const CARD_PX = { width: 1440, height: 1998 }
const GRID_PX = { cx: 720, cy: 985, size: 680 }
const UNIT_PX = GRID_PX.size / 8
export const CARD_SIZE = { width: CARD_PX.width / UNIT_PX, depth: CARD_PX.height / UNIT_PX }
// where the grid's centre (the world origin) sits on the card, in world units
const CARD_OFFSET_Z = (CARD_PX.height / 2 - GRID_PX.cy) / UNIT_PX

function drawBoardFace(ctx: CanvasRenderingContext2D, frame: HTMLImageElement | null) {
  const { width, height } = CARD_PX
  ctx.fillStyle = '#e9dccb'
  ctx.fillRect(0, 0, width, height)
  if (frame) ctx.drawImage(frame, 0, 0, width, height)

  const { cx, cy, size } = GRID_PX
  const cell = size / 8
  const x0 = cx - size / 2
  const y0 = cy - size / 2
  // seeded wobble, so the hand-inked lines stay the same on every redraw
  let seed = 7
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647 - 0.5
  }

  // dark squares: a plum wash printed over the paper, so its grain shows
  ctx.save()
  ctx.globalCompositeOperation = 'multiply'
  for (let y = 0; y < 8; y += 1) {
    for (let x = 0; x < 8; x += 1) {
      if ((x + y) % 2 === 0) continue
      ctx.fillStyle = `rgba(120, 52, 78, ${0.8 + rand() * 0.12})`
      ctx.fillRect(x0 + x * cell + rand() * 2, y0 + y * cell + rand() * 2, cell, cell)
    }
  }
  ctx.restore()

  // ink lines, slightly uneven like an engraving
  ctx.strokeStyle = 'rgba(48, 26, 40, 0.85)'
  ctx.lineCap = 'round'
  for (let i = 0; i <= 8; i += 1) {
    ctx.lineWidth = i % 8 === 0 ? 5 : 1.6
    ctx.beginPath()
    ctx.moveTo(x0 + i * cell + rand() * 2, y0 + rand() * 2)
    ctx.lineTo(x0 + i * cell + rand() * 2, y0 + size + rand() * 2)
    ctx.moveTo(x0 + rand() * 2, y0 + i * cell + rand() * 2)
    ctx.lineTo(x0 + size + rand() * 2, y0 + i * cell + rand() * 2)
    ctx.stroke()
  }
  // an antique-gold rule around the grid
  ctx.strokeStyle = 'rgba(160, 128, 76, 0.9)'
  ctx.lineWidth = 3
  ctx.strokeRect(x0 - 14, y0 - 14, size + 28, size + 28)
  ctx.strokeStyle = 'rgba(48, 26, 40, 0.7)'
  ctx.lineWidth = 1.5
  ctx.strokeRect(x0 - 22, y0 - 22, size + 44, size + 44)

  // the card's title on its banner, and its number in the oval
  ctx.fillStyle = 'rgba(52, 28, 42, 0.92)'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = '600 58px Cinzel, "Trajan Pro", Georgia, serif'
  ctx.fillText("YURONG'S ARCHIVE", cx, 1752)
  ctx.font = '600 64px Cinzel, "Trajan Pro", Georgia, serif'
  ctx.fillText('0', cx, 220)
}

function boardTexture(onReady: () => void) {
  const canvas = document.createElement('canvas')
  canvas.width = CARD_PX.width
  canvas.height = CARD_PX.height
  const ctx = canvas.getContext('2d')!
  drawBoardFace(ctx, null)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  const image = new Image()
  image.onload = () => {
    const redraw = () => {
      drawBoardFace(ctx, image)
      texture.needsUpdate = true
      onReady()
    }
    redraw()
    // redraw once the display face has loaded, for the banner lettering
    document.fonts?.load('600 58px Cinzel').then(redraw, () => {})
  }
  image.src = '/scene/tarot-frame.webp'
  return texture
}

export class ChessWorld {
  private renderer: THREE.WebGLRenderer
  private scene = new THREE.Scene()
  private camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
  private raycaster = new THREE.Raycaster()
  private pointer = new THREE.Vector2(2, 2)
  private parallax = new THREE.Vector2()
  private pieces: PieceRecord[] = []
  private hovered: PieceRecord | null = null
  private selected: PieceRecord | null = null
  private camPos = DEFAULT_CAMERA.clone()
  private camTarget = DEFAULT_TARGET.clone()
  private wantPos = DEFAULT_CAMERA.clone()
  private wantTarget = DEFAULT_TARGET.clone()
  private last = performance.now()
  private elapsed = 0
  private frame = 0
  private disposed = false
  private reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  private resizeObserver: ResizeObserver
  private canvas: HTMLCanvasElement
  private callbacks: Callbacks
  private avatar: THREE.Mesh | null = null
  private dragons: { mesh: THREE.Mesh; radius: number; y: number; speed: number; phase: number; size: number }[] = []

  constructor(canvas: HTMLCanvasElement, entries: BoardEntry[], callbacks: Callbacks) {
    this.canvas = canvas
    this.callbacks = callbacks
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.outputColorSpace = THREE.SRGBColorSpace
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 0.95
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFShadowMap

    const pmrem = new THREE.PMREMGenerator(this.renderer)
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    this.scene.environmentIntensity = 0.3
    pmrem.dispose()

    this.scene.background = new THREE.Color(PALETTE.dusk)
    this.scene.fog = new THREE.Fog(PALETTE.dusk, 16, 40)

    this.buildRoom()
    this.buildLights()
    this.buildPieces(entries)
    this.loadAvatar()

    this.camera.position.copy(this.camPos)
    this.camera.lookAt(this.camTarget)

    canvas.addEventListener('pointermove', this.onPointerMove)
    canvas.addEventListener('pointerleave', this.onPointerLeave)
    canvas.addEventListener('click', this.onClick)
    this.resizeObserver = new ResizeObserver(this.resize)
    this.resizeObserver.observe(canvas)
    this.resize()
    this.loop()
  }

  /* ---------------- scene ---------------- */

  private buildRoom() {
    // the board: one giant tarot card lying on the ground, gilt on its edges
    const thickness = 0.16
    const face = new THREE.MeshStandardMaterial({ color: 0xd9cdbd, roughness: 0.85, map: boardTexture(() => {}) })
    const gilt = new THREE.MeshStandardMaterial({ color: PALETTE.gold, metalness: 0.75, roughness: 0.4 })
    const card = new THREE.Mesh(
      new THREE.BoxGeometry(CARD_SIZE.width, thickness, CARD_SIZE.depth),
      // box faces: +x, -x, +y (the printed face), -y, +z, -z
      [gilt, gilt, face, gilt, gilt, gilt],
    )
    card.position.set(0, -thickness / 2, CARD_OFFSET_Z)
    card.receiveShadow = true
    this.scene.add(card)

    // castles and dragons all around, painted on a curved backdrop
    const backdrop = new THREE.MeshBasicMaterial({ color: 0xb3a7b4, side: THREE.BackSide, fog: false, toneMapped: false })
    const radius = 34
    const arc = Math.PI * 0.7
    const height = (radius * arc) / (3024 / 965)
    const sky = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, height, 96, 1, true, Math.PI - arc / 2, arc), backdrop)
    // the valley runs on below the card, so no ground line shows between them
    sky.position.set(0, height / 2 - height * 0.5, 4)
    this.scene.add(sky)
    new THREE.TextureLoader().load('/scene/backdrop.webp', (texture) => {
      if (this.disposed) return
      texture.colorSpace = THREE.SRGBColorSpace
      // seen from inside the cylinder, so mirror it back the right way round
      texture.wrapS = THREE.RepeatWrapping
      texture.repeat.x = -1
      backdrop.map = texture
      backdrop.needsUpdate = true
    })

    this.buildDragons()
  }

  /** two cut-out paper dragons that circle slowly above the castles */
  private buildDragons() {
    const material = new THREE.MeshBasicMaterial({
      transparent: true,
      alphaTest: 0.05,
      side: THREE.DoubleSide,
      fog: false,
      color: 0xc9b8b4,
      toneMapped: false,
    })
    new THREE.TextureLoader().load('/scene/dragon.webp', (texture) => {
      if (this.disposed) return
      texture.colorSpace = THREE.SRGBColorSpace
      material.map = texture
      material.needsUpdate = true
    })
    const geometry = new THREE.PlaneGeometry(1, 788 / 1400)
    for (const [size, radius, y, speed, phase] of [
      [6, 22, 7, 0.045, 0.6],
      [3.2, 27, 8.5, -0.03, 2.4],
    ]) {
      const mesh = new THREE.Mesh(geometry, material)
      mesh.scale.setScalar(size)
      this.scene.add(mesh)
      this.dragons.push({ mesh, radius, y, speed, phase, size })
    }
  }

  private flyDragons(t: number) {
    for (const d of this.dragons) {
      // sweep back and forth across the far sky, never behind the camera
      const angle = Math.sin(t * d.speed * 2 + d.phase) * 0.9
      const x = Math.sin(angle) * d.radius
      const z = -Math.cos(angle) * d.radius + 4
      d.mesh.position.set(x, d.y + Math.sin(t * 0.7 + d.phase) * 0.5, z)
      d.mesh.lookAt(this.camera.position)
      // the drawing faces left; flip it when the dragon flies right
      const heading = Math.cos(t * d.speed * 2 + d.phase) * Math.sign(d.speed)
      d.mesh.scale.x = d.size * (heading > 0 ? -1 : 1)
      d.mesh.rotation.z += Math.sin(t * 0.9 + d.phase) * 0.04
    }
  }

  private buildLights() {
    this.scene.add(new THREE.HemisphereLight(0xd7c5dd, 0x2a1d26, 0.55))

    // warm lamplight on the card, like reading by a candle
    const key = new THREE.SpotLight(0xffd9a6, 55, 45, Math.PI / 5.5, 0.9, 1.5)
    key.position.set(2, 13, 6)
    key.target.position.set(0, 0, -0.5)
    key.castShadow = true
    key.shadow.mapSize.set(2048, 2048)
    key.shadow.bias = -0.0004
    key.shadow.radius = 6
    this.scene.add(key, key.target)

    // cool moonlight from the backdrop's moon, behind and to the right
    const moon = new THREE.DirectionalLight(0xcfc3e0, 0.8)
    moon.position.set(5, 9, -12)
    this.scene.add(moon)
  }

  private buildPieces(entries: BoardEntry[]) {
    // painted, waxed wood: soft sheen rather than lacquer gloss
    const red = new THREE.MeshPhysicalMaterial({
      color: 0x7d2330,
      roughness: 0.48,
      clearcoat: 0.35,
      clearcoatRoughness: 0.45,
    })
    const ivory = new THREE.MeshPhysicalMaterial({
      color: 0xd9c4a0,
      roughness: 0.55,
      clearcoat: 0.3,
      clearcoatRoughness: 0.5,
    })
    const ink = new THREE.MeshPhysicalMaterial({
      color: 0x2a1b25,
      roughness: 0.5,
      clearcoat: 0.3,
      clearcoatRoughness: 0.45,
    })

    for (const entry of entries) {
      // every interactive piece gets its own material so it can glow alone
      const material = (entry.side === 'red' ? red : ivory).clone()
      const group = buildPiece(entry.piece, material, PIECE_SCALE)
      const home = squareToPosition(entry.square)
      group.position.copy(home)
      group.rotation.y = entry.piece === 'knight' ? (entry.side === 'red' ? -0.9 : 0.9 + Math.PI) : Math.random() * Math.PI
      group.userData.id = entry.id
      this.scene.add(group)
      this.pieces.push({ entry, group, home, lift: 0, targetLift: 0 })
    }

    // a few silent pieces to make it a game in progress
    const extras: [Parameters<typeof buildPiece>[0], string, THREE.Material][] = [
      ['pawn', 'b2', ink],
      ['pawn', 'g2', ink],
      ['king', 'e8', ink],
      ['pawn', 'c6', ink],
      ['rook', 'h8', ink],
      ['pawn', 'h6', red],
    ]
    for (const [kind, square, material] of extras) {
      const group = buildPiece(kind, material, PIECE_SCALE)
      group.position.copy(squareToPosition(square))
      group.rotation.y = Math.random() * Math.PI
      this.scene.add(group)
    }
  }

  /**
   * "0 · The Keeper": Yurong's portrait printed as a giant tarot card,
   * standing at the far edge of the board. Clicking it opens the About card.
   */
  private loadAvatar() {
    const width = 4.4
    const height = width * 1.5
    const edge = new THREE.MeshStandardMaterial({ color: PALETTE.gold, metalness: 0.85, roughness: 0.3 })
    const back = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7 })
    const face = new THREE.MeshStandardMaterial({ color: 0xe8e0d6, roughness: 0.75, fog: false })
    // box faces: +x, -x, +y, -y, +z (front), -z (back)
    const card = new THREE.Mesh(new THREE.BoxGeometry(width, height, 0.05), [edge, edge, edge, edge, face, back])
    card.castShadow = true
    card.position.set(0.3, height / 2 + 0.15, -6.6)
    card.rotation.set(-0.06, -0.12, 0.015)
    card.userData.base = card.position.y
    card.userData.id = 'about'
    this.avatar = card
    this.scene.add(card)

    // a soft warm light on the card, like a gallery spot
    const spot = new THREE.SpotLight(0xffe0bc, 22, 14, Math.PI / 7, 0.7, 1.4)
    spot.position.set(1.5, 8.5, -1.5)
    spot.target = card
    this.scene.add(spot)

    new THREE.TextureLoader().load('/avatar/keeper-card.webp', (texture) => {
      if (this.disposed) return
      texture.colorSpace = THREE.SRGBColorSpace
      texture.anisotropy = 8
      face.map = texture
      face.needsUpdate = true
    })
    new THREE.TextureLoader().load('/scene/card-back.webp', (texture) => {
      if (this.disposed) return
      texture.colorSpace = THREE.SRGBColorSpace
      back.map = texture
      back.needsUpdate = true
    })
  }

  /* ---------------- interaction ---------------- */

  private onPointerMove = (event: PointerEvent) => {
    const box = this.canvas.getBoundingClientRect()
    this.pointer.set(
      ((event.clientX - box.left) / box.width) * 2 - 1,
      -((event.clientY - box.top) / box.height) * 2 + 1,
    )
    this.parallax.set(this.pointer.x, this.pointer.y)
  }

  private onPointerLeave = () => {
    this.pointer.set(2, 2)
    this.parallax.set(0, 0)
  }

  private onClick = () => {
    if (this.hovered) this.callbacks.onSelect(this.hovered.entry.id)
  }

  private pick() {
    this.raycaster.setFromCamera(this.pointer, this.camera)
    const targets: THREE.Object3D[] = this.pieces.map((p) => p.group)
    if (this.avatar) targets.push(this.avatar)
    const hits = this.raycaster.intersectObjects(targets, true)
    if (!hits.length) return null
    let object: THREE.Object3D | null = hits[0].object
    while (object && !object.userData.id) object = object.parent
    if (object === this.avatar) return this.pieces.find((p) => p.entry.id === 'about') ?? null
    return this.pieces.find((p) => p.group === object) ?? null
  }

  /** highlight a piece from outside the canvas, e.g. the index list */
  highlight(id: string | null) {
    for (const piece of this.pieces) {
      const on = piece.entry.id === id || piece === this.selected
      piece.targetLift = on ? 0.35 : 0
      this.setGlow(piece, on)
    }
  }

  /** fly to a piece, or back to the overview with null */
  focus(id: string | null) {
    this.selected = this.pieces.find((p) => p.entry.id === id) ?? null
    if (this.selected) {
      const p = this.selected.home
      const side = p.x > 0 ? -1 : 1
      if (this.camera.aspect < 0.9) {
        // tall screens: the card is a bottom sheet, so keep the piece high
        this.wantTarget.set(p.x, -0.4, p.z + 0.6)
        this.wantPos.set(p.x + side * 1.2, 3.2, p.z + 4.4)
      } else {
        // wide screens: the card sits on the right, so frame the piece left
        this.wantTarget.set(p.x + 1.4, 0.8, p.z)
        this.wantPos.set(p.x + 1.4 + side * 1.4, 2.7, p.z + 3.8)
      }
    } else {
      const tall = this.camera.aspect < 0.9
      this.wantTarget.copy(tall ? TALL_TARGET : DEFAULT_TARGET)
      this.wantPos.copy(tall ? TALL_CAMERA : DEFAULT_CAMERA)
    }
    this.highlight(id)
    if (this.reducedMotion) {
      this.camPos.copy(this.wantPos)
      this.camTarget.copy(this.wantTarget)
    }
  }

  private setGlow(piece: PieceRecord, on: boolean) {
    piece.group.traverse((child) => {
      const material = (child as THREE.Mesh).material as THREE.MeshPhysicalMaterial | undefined
      if (!material || !('emissive' in material)) return
      material.emissive.setHex(on ? (piece.entry.side === 'red' ? 0x6a0c0c : 0x3a2e18) : 0x000000)
    })
  }

  /* ---------------- loop ---------------- */

  private resize = () => {
    const { clientWidth: w, clientHeight: h } = this.canvas
    if (!w || !h) return
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    // on tall screens step back so the whole board stays in view
    this.camera.fov = w / h < 0.8 ? 52 : 38
    this.camera.updateProjectionMatrix()
    if (!this.selected) this.focus(null)
  }

  private loop = () => {
    if (this.disposed) return
    this.frame = requestAnimationFrame(this.loop)
    const now = performance.now()
    const dt = Math.min((now - this.last) / 1000, 0.05)
    this.last = now
    this.elapsed += dt
    const t = this.elapsed

    // hover picking (not while flying to a card)
    if (!this.selected) {
      const hit = this.pointer.x <= 1 ? this.pick() : null
      if (hit !== this.hovered) {
        this.hovered = hit
        this.canvas.style.cursor = hit ? 'pointer' : ''
        this.callbacks.onHover(hit?.entry.id ?? null)
        this.highlight(hit?.entry.id ?? null)
      }
    } else if (this.hovered) {
      this.hovered = null
      this.canvas.style.cursor = ''
    }

    const ease = this.reducedMotion ? 1 : 1 - Math.pow(0.02, dt)
    for (const piece of this.pieces) {
      piece.lift += (piece.targetLift - piece.lift) * ease
      const bob = this.reducedMotion ? 0 : Math.sin(t * 1.6 + piece.home.x) * 0.03 * (piece.lift / 0.35)
      piece.group.position.y = piece.home.y + piece.lift + bob
      if (piece === this.selected && !this.reducedMotion) piece.group.rotation.y += dt * 0.5
    }

    const camEase = this.reducedMotion ? 1 : 1 - Math.pow(0.08, dt)
    this.camPos.lerp(this.wantPos, camEase)
    this.camTarget.lerp(this.wantTarget, camEase)
    const sway = this.selected || this.reducedMotion ? 0 : 0.5
    this.camera.position.set(
      this.camPos.x + this.parallax.x * sway,
      this.camPos.y + this.parallax.y * sway * 0.4,
      this.camPos.z,
    )
    this.camera.lookAt(this.camTarget)

    if (!this.reducedMotion || t < 0.1) this.flyDragons(this.reducedMotion ? 0 : t)
    if (this.avatar && !this.reducedMotion) {
      this.avatar.position.y = this.avatar.userData.base + Math.sin(t * 0.8) * 0.06
    }

    this.renderer.render(this.scene, this.camera)
  }

  dispose() {
    this.disposed = true
    cancelAnimationFrame(this.frame)
    this.resizeObserver.disconnect()
    this.canvas.removeEventListener('pointermove', this.onPointerMove)
    this.canvas.removeEventListener('pointerleave', this.onPointerLeave)
    this.canvas.removeEventListener('click', this.onClick)
    this.scene.traverse((object) => {
      const mesh = object as THREE.Mesh
      mesh.geometry?.dispose()
      const material = mesh.material as THREE.Material | THREE.Material[] | undefined
      if (Array.isArray(material)) material.forEach((m) => m.dispose())
      else material?.dispose()
    })
    this.renderer.dispose()
  }
}
