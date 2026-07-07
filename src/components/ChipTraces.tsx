import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { interpolateChip } from '../lib/chipKeyframes'

function createTraceCurve(points: [number, number, number][]) {
  const vectors = points.map((p) => new THREE.Vector3(...p))
  return new THREE.CatmullRomCurve3(vectors)
}

const tracePaths: [number, number, number][][] = [
  [
    [-1, 0.2, -1],
    [-0.5, 0.25, -0.5],
    [0, 0.3, 0],
    [0.5, 0.25, 0.5],
    [1, 0.2, 1],
  ],
  [
    [1, 0.2, -1],
    [0.5, 0.28, -0.3],
    [0, 0.35, 0.2],
    [-0.5, 0.28, 0.6],
    [-1, 0.2, 1],
  ],
  [
    [-0.8, 0.22, 0],
    [-0.3, 0.3, 0.3],
    [0.3, 0.3, -0.3],
    [0.8, 0.22, 0],
  ],
  [
    [0, 0.2, -1.1],
    [0.2, 0.32, -0.4],
    [-0.2, 0.38, 0.4],
    [0, 0.2, 1.1],
  ],
]

export function ChipTraces() {
  const groupRef = useRef<THREE.Group>(null)
  const materialsRef = useRef<THREE.MeshStandardMaterial[]>([])
  const { progressRef } = useScrollProgress()

  const tubes = useMemo(() => {
    return tracePaths.map((path) => {
      const curve = createTraceCurve(path)
      const geometry = new THREE.TubeGeometry(curve, 32, 0.015, 6, false)
      const material = new THREE.MeshStandardMaterial({
        color: '#00d4ff',
        emissive: '#00d4ff',
        emissiveIntensity: 0.3,
        transparent: true,
        opacity: 0.7,
        metalness: 0.5,
        roughness: 0.3,
      })
      materialsRef.current.push(material)
      return { geometry, material }
    })
  }, [])

  useFrame((state) => {
    const chip = interpolateChip(progressRef.current)
    const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.15 + 0.85
    const intensity = chip.traceIntensity * pulse

    materialsRef.current.forEach((mat) => {
      mat.emissiveIntensity = intensity
      mat.opacity = Math.min(1, 0.3 + chip.traceIntensity * 0.7)
    })

    if (groupRef.current) {
      groupRef.current.visible = chip.traceIntensity > 0.25
    }
  })

  return (
    <group ref={groupRef} position={[0, 0.15, 0]}>
      {tubes.map(({ geometry, material }, i) => (
        <mesh key={i} geometry={geometry} material={material} />
      ))}
    </group>
  )
}
