/**
 * Floating particle background - optimized for 60 FPS
 * Uses instanced rendering for performance
 */
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const PARTICLE_COUNT = 1500

export function ParticleBackground() {
  const pointsRef = useRef()
  const { positions, originalY } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    const originalY = new Float32Array(PARTICLE_COUNT)
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 50
      positions[i * 3 + 1] = (Math.random() - 0.5) * 50
      positions[i * 3 + 2] = (Math.random() - 0.5) * 50
      originalY[i] = positions[i * 3 + 1]
    }
    return { positions, originalY }
  }, [])

  useFrame((state) => {
    if (!pointsRef.current) return
    const time = state.clock.getElapsedTime()
    const pos = pointsRef.current.geometry.attributes.position.array
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Subtle float animation
      pos[i * 3 + 1] = originalY[i] + Math.sin(time * 0.5 + i * 0.01) * 0.5
      pos[i * 3] += Math.sin(time * 0.2 + i * 0.02) * 0.002
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={PARTICLE_COUNT}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        color="#00d4ff"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}
