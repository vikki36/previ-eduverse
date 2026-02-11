/**
 * Subtle camera movement - gentle orbit for immersion
 */
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export function CameraController() {
  const cameraRef = useRef()

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * 0.1
    state.camera.position.x = Math.sin(t) * 2
    state.camera.position.y = Math.cos(t * 0.5) * 1
    state.camera.lookAt(0, 0, 0)
    state.camera.updateProjectionMatrix()
  })

  return null
}
