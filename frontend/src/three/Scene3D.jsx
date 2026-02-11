/**
 * Main 3D scene - particles + subtle camera movement
 * Lazy-loaded, mobile fallback via parent
 */
import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { ParticleBackground } from './ParticleBackground'
import { CameraController } from './CameraController'

function SceneContent() {
  return (
    <>
      <ParticleBackground />
      <CameraController />
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00d4ff" />
      <pointLight position={[-10, -10, 5]} intensity={0.5} color="#b026ff" />
    </>
  )
}

export function Scene3D() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0, 20], fov: 60 }}
      >
        <color attach="background" args={['#0a0a12']} />
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  )
}
