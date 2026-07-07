import { Canvas } from '@react-three/fiber'
import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { Chip } from './Chip'
import { ChipTraces } from './ChipTraces'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { interpolateCamera } from '../lib/chipKeyframes'

function CameraRig() {
  const { camera } = useThree()
  const lookAt = useRef(new THREE.Vector3(0, 0, 0))
  const { progressRef } = useScrollProgress()

  useFrame(() => {
    const { pos, lookAt: la } = interpolateCamera(progressRef.current)
    camera.position.lerp(new THREE.Vector3(...pos), 0.08)
    lookAt.current.lerp(new THREE.Vector3(...la), 0.08)
    camera.lookAt(lookAt.current)
  })

  return null
}

function SceneContent() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
  const { reducedMotion } = useScrollProgress()

  return (
    <>
      <color attach="background" args={['#050508']} />
      <fog attach="fog" args={['#050508', 8, 20]} />

      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} color="#ffffff" />
      <directionalLight position={[-4, 3, -3]} intensity={0.4} color="#00d4ff" />
      <pointLight position={[0, 3, 2]} intensity={0.6} color="#c9a227" distance={10} />

      <CameraRig />
      <Chip />
      <ChipTraces />

      {!reducedMotion && !isMobile && (
        <EffectComposer>
          <Bloom
            luminanceThreshold={0.6}
            luminanceSmoothing={0.9}
            intensity={0.8}
            mipmapBlur
          />
        </EffectComposer>
      )}
    </>
  )
}

export function Scene() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768

  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 2, 8], fov: 45, near: 0.1, far: 100 }}
        dpr={isMobile ? [1, 1.25] : [1, 1.5]}
        gl={{ antialias: true, alpha: false }}
      >
        <SceneContent />
      </Canvas>
    </div>
  )
}
