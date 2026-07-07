import { useRef, useMemo } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { interpolateChip } from '../lib/chipKeyframes'

const BODY_W = 2.4
const BODY_H = 0.35
const BODY_D = 2.4

interface PinConfig {
  count: number
  spacing: number
  offset: number
}

function usePinPositions(config: PinConfig, axis: 'x' | 'z', side: 1 | -1) {
  return useMemo(() => {
    const positions: THREE.Matrix4[] = []
    const { count, spacing, offset } = config
    const start = -((count - 1) * spacing) / 2

    for (let i = 0; i < count; i++) {
      const m = new THREE.Matrix4()
      const pinLen = 0.25
      if (axis === 'x') {
        m.setPosition(start + i * spacing, -BODY_H / 2 - pinLen / 2, side * offset)
        m.scale(new THREE.Vector3(0.06, pinLen, 0.06))
      } else {
        m.setPosition(side * offset, -BODY_H / 2 - pinLen / 2, start + i * spacing)
        m.scale(new THREE.Vector3(0.06, pinLen, 0.06))
      }
      positions.push(m)
    }
    return positions
  }, [config, axis, side])
}

function PinInstanced({ matrices }: { matrices: THREE.Matrix4[] }) {
  const geometry = useMemo(() => new THREE.BoxGeometry(1, 1, 1), [])
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#c9a227',
        metalness: 0.9,
        roughness: 0.3,
        emissive: '#c9a227',
        emissiveIntensity: 0.15,
      }),
    [],
  )

  return (
    <instancedMesh
      ref={(mesh) => {
        if (mesh) {
          matrices.forEach((m, i) => mesh.setMatrixAt(i, m))
          mesh.instanceMatrix.needsUpdate = true
        }
      }}
      args={[geometry, material, matrices.length]}
    />
  )
}

export function Chip() {
  const groupRef = useRef<THREE.Group>(null)
  const substrateRef = useRef<THREE.Group>(null)
  const packageRef = useRef<THREE.Group>(null)
  const dieRef = useRef<THREE.Group>(null)
  const { progressRef } = useScrollProgress()

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
  const pinConfig: PinConfig = { count: isMobile ? 8 : 14, spacing: 0.16, offset: BODY_D / 2 + 0.02 }

  const pinsXPos = usePinPositions(pinConfig, 'x', 1)
  const pinsXNeg = usePinPositions(pinConfig, 'x', -1)
  const pinsZPos = usePinPositions(pinConfig, 'z', 1)
  const pinsZNeg = usePinPositions(pinConfig, 'z', -1)

  useFrame((state) => {
    if (!groupRef.current) return
    const progress = progressRef.current
    const chip = interpolateChip(progress)
    const time = state.clock.elapsedTime

    groupRef.current.rotation.set(
      chip.rotation[0] + Math.sin(time * 0.3) * 0.02,
      chip.rotation[1] + time * 0.05,
      chip.rotation[2],
    )

    groupRef.current.traverse((child) => {
      if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
        child.material.opacity = chip.opacity
        child.material.transparent = chip.opacity < 1
      }
    })

    if (substrateRef.current) {
      substrateRef.current.position.y = -chip.explode * 0.5
    }
    if (packageRef.current) {
      packageRef.current.position.y = 0
    }
    if (dieRef.current) {
      dieRef.current.position.y = chip.explode * 0.4
    }
  })

  return (
    <group ref={groupRef}>
      <group ref={substrateRef}>
        <mesh position={[0, -BODY_H / 2 - 0.02, 0]}>
          <boxGeometry args={[BODY_W + 0.1, 0.04, BODY_D + 0.1]} />
          <meshStandardMaterial color="#111118" metalness={0.5} roughness={0.6} />
        </mesh>
      </group>

      <group ref={packageRef}>
        <mesh>
          <boxGeometry args={[BODY_W, BODY_H, BODY_D]} />
          <meshStandardMaterial color="#1a1a2e" metalness={0.7} roughness={0.35} />
        </mesh>

        <PinInstanced matrices={pinsXPos} />
        <PinInstanced matrices={pinsXNeg} />
        <PinInstanced matrices={pinsZPos} />
        <PinInstanced matrices={pinsZNeg} />

        {/* Corner markers */}
        {[
          [-BODY_W / 2 + 0.15, BODY_H / 2 + 0.01, -BODY_D / 2 + 0.15],
          [BODY_W / 2 - 0.15, BODY_H / 2 + 0.01, -BODY_D / 2 + 0.15],
          [-BODY_W / 2 + 0.15, BODY_H / 2 + 0.01, BODY_D / 2 - 0.15],
        ].map((pos, i) => (
          <mesh key={i} position={pos as [number, number, number]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.06, 16]} />
            <meshStandardMaterial color="#2a2a3e" metalness={0.5} roughness={0.4} />
          </mesh>
        ))}
      </group>

      <group ref={dieRef}>
        <mesh position={[0, BODY_H / 2 + 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[BODY_W - 0.3, BODY_D - 0.3, 8, 8]} />
          <meshStandardMaterial
            color="#0d1a2e"
            metalness={0.8}
            roughness={0.2}
            emissive="#001a33"
            emissiveIntensity={0.3}
          />
        </mesh>
        {/* Die grid lines */}
        {Array.from({ length: 5 }).map((_, i) => (
          <mesh
            key={`h-${i}`}
            position={[0, BODY_H / 2 + 0.02, -0.8 + i * 0.4]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <planeGeometry args={[BODY_W - 0.5, 0.01]} />
            <meshStandardMaterial
              color="#00d4ff"
              emissive="#00d4ff"
              emissiveIntensity={0.5}
              transparent
              opacity={0.4}
            />
          </mesh>
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <mesh
            key={`v-${i}`}
            position={[-0.8 + i * 0.4, BODY_H / 2 + 0.02, 0]}
            rotation={[-Math.PI / 2, 0, Math.PI / 2]}
          >
            <planeGeometry args={[BODY_D - 0.5, 0.01]} />
            <meshStandardMaterial
              color="#00d4ff"
              emissive="#00d4ff"
              emissiveIntensity={0.5}
              transparent
              opacity={0.4}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}
