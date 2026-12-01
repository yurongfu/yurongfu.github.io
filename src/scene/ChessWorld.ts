import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import type { BoardEntry } from '../data/board'
import { buildPiece, lathe } from './pieceGeometry'

/*
 * The whole homepage: a checked room, a lacquered chess set and a warm
 * flash of light. Red pieces are projects, ivory pieces are the rest of the
 * archive. Hover lifts a piece; clicking flies the camera to it.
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
  /* the dark of the room, a near-black plum */
  dusk: 0x110a12,
}

const PIECE_SCALE = 1.18
const DEFAULT_CAMERA = new THREE.Vector3(-1.6, 4.4, 11.6)
const DEFAULT_TARGET = new THREE.Vector3(-1.6, 1.7, -1.2)
// on tall screens the board sits in the lower half, under the title
const TALL_CAMERA = new THREE.Vector3(0, 6.6, 15)
const TALL_TARGET = new THREE.Vector3(0, 4.3, -1.5)

export function squareToPosition(square: string) {
  const file = square.charCodeAt(0) - 97
  const rank = Number(square.slice(1))
  return new THREE.Vector3(file - 3.5, 0, 4.5 - rank)
}

function checkerTexture(squares: number, light: string, dark: string, size = 1024) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')!
  const cell = size / squares
  for (let y = 0; y < squares; y += 1) {
    for (let x = 0; x < squares; x += 1) {
      ctx.fillStyle = (x + y) % 2 === 0 ? light : dark
      ctx.fillRect(x * cell, y * cell, cell, cell)
    }
  }
  // a little printed grain, so the floor reads as a real surface
  const grain = ctx.getImageData(0, 0, size, size)
  for (let i = 0; i < grain.data.length; i += 4) {
    const n = (Math.random() - 0.5) * 14
    grain.data[i] += n
    grain.data[i + 1] += n
    grain.data[i + 2] += n
  }
  ctx.putImageData(grain, 0, 0)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

/** zigzag stripes, for the floor around the board */
function chevronTexture(light: string, dark: string, size = 1024) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')!
  const bands = 16
  const band = size / bands
  const teeth = 8
  const tooth = size / teeth
  ctx.fillStyle = light
  ctx.fillRect(0, 0, size, size)
  ctx.fillStyle = dark
  for (let b = -1; b < bands + 1; b += 2) {
    ctx.beginPath()
    for (let i = 0; i <= teeth; i += 1) {
      ctx.lineTo(i * tooth, b * band + (i % 2 ? band : 0))
    }
    for (let i = teeth; i >= 0; i -= 1) {
      ctx.lineTo(i * tooth, (b + 1) * band + (i % 2 ? band : 0))
    }
    ctx.closePath()
    ctx.fill()
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  return texture
}

/** a hanging drape: a plane rippled into deep folds */
function drapeGeometry(width: number, height: number, folds: number, depth = 0.28) {
  const geometry = new THREE.PlaneGeometry(width, height, folds * 12, 8)
  const position = geometry.attributes.position
  for (let i = 0; i < position.count; i += 1) {
    const x = position.getX(i)
    const y = position.getY(i)
    const u = (x / width + 0.5) * folds * Math.PI * 2
    // folds deepen toward the floor, like heavy fabric
    const fall = 0.75 + 0.25 * (0.5 - y / height)
    position.setZ(i, Math.sin(u) * depth * fall + Math.sin(u * 2.3) * depth * 0.18)
  }
  geometry.computeVertexNormals()
  return geometry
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
  private flames: { light: THREE.PointLight; flame: THREE.Mesh; base: number; seed: number }[] = []

  constructor(canvas: HTMLCanvasElement, entries: BoardEntry[], callbacks: Callbacks) {
    this.canvas = canvas
    this.callbacks = callbacks
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.outputColorSpace = THREE.SRGBColorSpace
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 0.85
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFShadowMap

    const pmrem = new THREE.PMREMGenerator(this.renderer)
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    this.scene.environmentIntensity = 0.3
    pmrem.dispose()

    this.scene.background = new THREE.Color(PALETTE.dusk)
    this.scene.fog = new THREE.Fog(PALETTE.dusk, 12, 30)

    this.buildRoom()
    this.buildLights()
    this.buildPieces(entries)
    this.loadAvatar()
    this.buildCandles()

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
    // the floor of the room: zigzag stripes in antique gold and ink
    const chevron = chevronTexture('#b9a67b', '#171316')
    chevron.repeat.set(5, 5)
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(20, 20),
      new THREE.MeshPhysicalMaterial({ map: chevron, roughness: 0.38, clearcoat: 0.5, clearcoatRoughness: 0.3 }),
    )
    floor.rotation.x = -Math.PI / 2
    floor.receiveShadow = true
    this.scene.add(floor)

    // the board itself: ivory marble and red-purple velvet
    const board = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 8),
      new THREE.MeshPhysicalMaterial({
        map: checkerTexture(8, '#f1e6d0', '#35192f'),
        roughness: 0.3,
        clearcoat: 0.6,
        clearcoatRoughness: 0.2,
      }),
    )
    board.rotation.x = -Math.PI / 2
    board.position.y = 0.006
    board.receiveShadow = true
    this.scene.add(board)

    // a gilt frame around the board
    const gilt = new THREE.MeshStandardMaterial({ color: PALETTE.gold, metalness: 0.85, roughness: 0.3 })
    for (const [w, d, x, z] of [
      [8.4, 0.2, 0, -4.1],
      [8.4, 0.2, 0, 4.1],
      [0.2, 8, -4.1, 0],
      [0.2, 8, 4.1, 0],
    ]) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, d), gilt)
      bar.position.set(x, 0.025, z)
      bar.receiveShadow = true
      this.scene.add(bar)
    }

    // red velvet drapes on every side
    const velvet = new THREE.MeshPhysicalMaterial({
      // deep purple velvet: the design system's redpurple, pressed darker,
      // with a lilac sheen on the folds
      color: 0x3a1a33,
      roughness: 0.9,
      sheen: 1,
      sheenRoughness: 0.4,
      sheenColor: new THREE.Color(0x8e5264),
      side: THREE.DoubleSide,
    })
    const H = 11
    const sideDrape = drapeGeometry(20, H, 22)
    const left = new THREE.Mesh(sideDrape, velvet)
    left.position.set(-9.6, H / 2, 0)
    left.rotation.y = Math.PI / 2
    const right = new THREE.Mesh(sideDrape, velvet)
    right.position.set(9.6, H / 2, 0)
    right.rotation.y = -Math.PI / 2
    left.receiveShadow = right.receiveShadow = true
    this.scene.add(left, right)

    // the far drapes are drawn shut
    const back = new THREE.Mesh(drapeGeometry(20, H, 24, 0.32), velvet)
    back.position.set(0, H / 2, -9.5)
    back.receiveShadow = true
    this.scene.add(back)
  }

  private buildLights() {
    this.scene.add(new THREE.HemisphereLight(0xd7c5dd, 0x110a12, 0.14))

    // one pool of warm light on the board; the room falls away into dark
    const key = new THREE.SpotLight(0xffd9a8, 75, 30, Math.PI / 7.5, 0.8, 1.6)
    key.position.set(1.5, 11, 5)
    key.target.position.set(0, 0, -0.5)
    key.castShadow = true
    key.shadow.mapSize.set(2048, 2048)
    key.shadow.bias = -0.0004
    key.shadow.radius = 6
    this.scene.add(key, key.target)

    // a faint lilac moonlight from behind, to edge the lacquer
    const rim = new THREE.DirectionalLight(PALETTE.lilac, 0.7)
    rim.position.set(-6, 6, -8)
    this.scene.add(rim)
  }

  /** gilt candelabra at the board's corners, the only other light in the room */
  private buildCandles() {
    const gilt = new THREE.MeshStandardMaterial({ color: PALETTE.gold, metalness: 0.9, roughness: 0.28 })
    const wax = new THREE.MeshStandardMaterial({ color: PALETTE.ivory, roughness: 0.6 })
    const fire = new THREE.MeshBasicMaterial({ color: 0xffc77a, toneMapped: false })
    const stem = lathe([
      [0, 0],
      [0.34, 0],
      [0.34, 0.06],
      [0.18, 0.14],
      [0.08, 0.3],
      [0.06, 1.6],
      [0.12, 1.66],
      [0.08, 1.74],
      [0.06, 2.2],
      [0.2, 2.26],
      [0.22, 2.32],
      [0, 2.32],
    ])
    const candle = new THREE.CylinderGeometry(0.07, 0.075, 0.5, 20)
    const flameGeometry = new THREE.ConeGeometry(0.045, 0.16, 12)
    for (const [x, z] of [
      [-4.9, -4.9],
      [4.9, -4.9],
      [-5.8, 3.2],
      [5.8, 3.2],
    ]) {
      const group = new THREE.Group()
      const base = new THREE.Mesh(stem, gilt)
      base.castShadow = true
      const c = new THREE.Mesh(candle, wax)
      c.position.y = 2.57
      const flame = new THREE.Mesh(flameGeometry, fire)
      flame.position.y = 2.92
      const light = new THREE.PointLight(0xffb366, 6, 7, 2)
      light.position.y = 3
      group.add(base, c, flame, light)
      group.position.set(x, 0, z)
      this.scene.add(group)
      this.flames.push({ light, flame, base: light.intensity, seed: Math.random() * 10 })
    }
  }

  private flickerCandles(t: number) {
    for (const f of this.flames) {
      const n = Math.sin(t * 9 + f.seed) * 0.5 + Math.sin(t * 23 + f.seed * 2) * 0.3
      f.light.intensity = f.base * (0.85 + n * 0.12)
      f.flame.scale.set(1, 1 + n * 0.15, 1)
    }
  }

  private buildPieces(entries: BoardEntry[]) {
    const red = new THREE.MeshPhysicalMaterial({
      // purple lacquer: the design system's redpurple, deepened
      color: 0x5e2a52,
      roughness: 0.14,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      sheen: 0.2,
      sheenColor: new THREE.Color(0xd7c5dd),
    })
    const ivory = new THREE.MeshPhysicalMaterial({
      // ivory with a breath of lilac
      color: 0xeee2e0,
      roughness: 0.22,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
    })
    const ink = new THREE.MeshPhysicalMaterial({
      // black with a plum undertone
      color: 0x1d1220,
      roughness: 0.2,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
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
    const width = 3.8
    const height = width * (4 / 3)
    const edge = new THREE.MeshStandardMaterial({ color: PALETTE.gold, metalness: 0.85, roughness: 0.3 })
    const back = new THREE.MeshPhysicalMaterial({ color: PALETTE.redpurple, roughness: 0.4, clearcoat: 0.8 })
    const face = new THREE.MeshPhysicalMaterial({ color: 0xe8e2da, roughness: 0.42, clearcoat: 0.7, clearcoatRoughness: 0.2, fog: false })
    // box faces: +x, -x, +y, -y, +z (front), -z (back)
    const card = new THREE.Mesh(new THREE.BoxGeometry(width, height, 0.05), [edge, edge, edge, edge, face, back])
    card.castShadow = true
    card.position.set(0.3, height / 2 + 0.15, -5.1)
    card.rotation.set(-0.06, -0.12, 0.015)
    card.userData.base = card.position.y
    card.userData.id = 'about'
    this.avatar = card
    this.scene.add(card)

    // a soft warm light on the card, like a gallery spot
    const spot = new THREE.SpotLight(0xffe0bc, 22, 14, Math.PI / 7, 0.7, 1.4)
    spot.position.set(1.5, 7.5, -1)
    spot.target = card
    this.scene.add(spot)

    new THREE.TextureLoader().load('/avatar/keeper-card.webp', (texture) => {
      if (this.disposed) return
      texture.colorSpace = THREE.SRGBColorSpace
      texture.anisotropy = 8
      face.map = texture
      face.needsUpdate = true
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
      material.emissive.setHex(on ? (piece.entry.side === 'red' ? 0x3e1238 : 0x3a2a38) : 0x000000)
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

    if (!this.reducedMotion) this.flickerCandles(t)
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
