import * as THREE from 'three'
import type { PieceKind } from '../components/pieces'

/*
 * Turned-wood chess pieces built from lathe profiles, one board square = 1
 * unit. Every builder returns a Group of meshes sharing one material, base
 * resting on y = 0.
 */

type Profile = [number, number][]

const SEGMENTS = 64

export function lathe(profile: Profile) {
  const geometry = new THREE.LatheGeometry(
    profile.map(([r, y]) => new THREE.Vector2(Math.max(r, 0.0001), y)),
    SEGMENTS,
  )
  geometry.computeVertexNormals()
  return geometry
}

/** points of a circular cap from the side (-90°) to the top (+90°) */
function cap(cy: number, radius: number, startDeg = -70, squash = 1): Profile {
  const points: Profile = []
  for (let deg = startDeg; deg <= 90; deg += 6) {
    const a = (deg * Math.PI) / 180
    points.push([radius * Math.cos(a), cy + radius * Math.sin(a) * squash])
  }
  points.push([0, cy + radius * squash])
  return points
}

const BASE: Profile = [
  [0, 0],
  [0.4, 0],
  [0.42, 0.04],
  [0.42, 0.1],
  [0.38, 0.14],
  [0.33, 0.16],
  [0.33, 0.2],
  [0.27, 0.24],
]

function mesh(geometry: THREE.BufferGeometry, material: THREE.Material) {
  const m = new THREE.Mesh(geometry, material)
  m.castShadow = true
  m.receiveShadow = true
  return m
}

function pawn(material: THREE.Material) {
  const group = new THREE.Group()
  group.add(
    mesh(
      lathe([
        ...BASE,
        [0.2, 0.36],
        [0.15, 0.58],
        [0.14, 0.66],
        [0.25, 0.7],
        [0.25, 0.74],
        [0.13, 0.78],
        ...cap(0.95, 0.2, -60),
      ]),
      material,
    ),
  )
  return group
}

function rook(material: THREE.Material) {
  const group = new THREE.Group()
  group.add(
    mesh(
      lathe([
        ...BASE,
        [0.24, 0.32],
        [0.21, 0.9],
        [0.27, 0.94],
        [0.31, 1.02],
        [0.31, 1.14],
        [0.22, 1.14],
        [0.22, 1.08],
        [0, 1.08],
      ]),
      material,
    ),
  )
  const merlon = new THREE.BoxGeometry(0.13, 0.13, 0.12)
  for (let i = 0; i < 6; i += 1) {
    const a = (i / 6) * Math.PI * 2
    const m = mesh(merlon, material)
    m.position.set(Math.cos(a) * 0.255, 1.2, Math.sin(a) * 0.255)
    m.rotation.y = -a
    group.add(m)
  }
  return group
}

function bishop(material: THREE.Material) {
  const group = new THREE.Group()
  group.add(
    mesh(
      lathe([
        ...BASE,
        [0.21, 0.36],
        [0.15, 0.76],
        [0.27, 0.8],
        [0.27, 0.84],
        [0.15, 0.88],
        ...cap(1.12, 0.22, -80, 1.45),
      ]),
      material,
    ),
  )
  const tip = mesh(new THREE.SphereGeometry(0.07, 24, 16), material)
  tip.position.y = 1.47
  group.add(tip)
  return group
}

function queen(material: THREE.Material) {
  const group = new THREE.Group()
  group.add(
    mesh(
      lathe([
        ...BASE,
        [0.22, 0.36],
        [0.15, 0.92],
        [0.3, 0.98],
        [0.3, 1.02],
        [0.17, 1.06],
        [0.22, 1.2],
        [0.3, 1.34],
        [0.24, 1.34],
        [0.12, 1.3],
        [0, 1.36],
      ]),
      material,
    ),
  )
  const bead = new THREE.SphereGeometry(0.055, 20, 14)
  for (let i = 0; i < 9; i += 1) {
    const a = (i / 9) * Math.PI * 2
    const b = mesh(bead, material)
    b.position.set(Math.cos(a) * 0.29, 1.38, Math.sin(a) * 0.29)
    group.add(b)
  }
  const crown = mesh(new THREE.SphereGeometry(0.1, 24, 16), material)
  crown.position.y = 1.44
  group.add(crown)
  return group
}

function king(material: THREE.Material) {
  const group = new THREE.Group()
  group.add(
    mesh(
      lathe([
        ...BASE,
        [0.23, 0.36],
        [0.16, 0.98],
        [0.3, 1.04],
        [0.3, 1.08],
        [0.18, 1.12],
        [0.27, 1.38],
        [0.16, 1.44],
        [0, 1.46],
      ]),
      material,
    ),
  )
  const upright = mesh(new THREE.BoxGeometry(0.08, 0.3, 0.08), material)
  upright.position.y = 1.6
  const arm = mesh(new THREE.BoxGeometry(0.24, 0.08, 0.08), material)
  arm.position.y = 1.64
  group.add(upright, arm)
  return group
}

function knight(material: THREE.Material) {
  const group = new THREE.Group()
  group.add(
    mesh(
      lathe([
        ...BASE,
        [0.25, 0.32],
        [0.3, 0.36],
        [0, 0.36],
      ]),
      material,
    ),
  )
  // horse head silhouette, extruded and bevelled
  const s = 0.0125
  const shape = new THREE.Shape()
  shape.moveTo(-20 * s, 0)
  shape.lineTo(20 * s, 0)
  shape.bezierCurveTo(22 * s, 22 * s, 26 * s, 48 * s, 14 * s, 70 * s)
  shape.bezierCurveTo(6 * s, 84 * s, -4 * s, 92 * s, -14 * s, 96 * s)
  shape.lineTo(-14 * s, 86 * s)
  shape.bezierCurveTo(-24 * s, 80 * s, -34 * s, 66 * s, -36 * s, 54 * s)
  shape.lineTo(-30 * s, 46 * s)
  shape.lineTo(-18 * s, 52 * s)
  shape.lineTo(-8 * s, 52 * s)
  shape.bezierCurveTo(-16 * s, 40 * s, -22 * s, 22 * s, -20 * s, 0)
  const head = new THREE.ExtrudeGeometry(shape, {
    depth: 0.22,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 6,
    curveSegments: 24,
  })
  head.translate(0, 0, -0.11)
  head.computeVertexNormals()
  const headMesh = mesh(head, material)
  headMesh.position.y = 0.34
  group.add(headMesh)
  return group
}

const builders: Record<PieceKind, (m: THREE.Material) => THREE.Group> = {
  pawn,
  rook,
  bishop,
  queen,
  king,
  knight,
}

export function buildPiece(kind: PieceKind, material: THREE.Material, scale = 1) {
  const group = builders[kind](material)
  group.scale.setScalar(scale)
  return group
}
