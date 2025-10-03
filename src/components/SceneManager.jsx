import React from 'react'
import { useFrame } from '@react-three/fiber'

export function SceneManager() {
  useFrame(({ scene }) => {
    // Liên tục tắt frustum culling cho tất cả mesh
    scene.traverse((child) => {
      if (child.isMesh && child.frustumCulled !== false) {
        child.frustumCulled = false
      }
    })
  })
  return null
}