import React, { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

export function FPSControls({ moveSpeed = 5, lookSpeed = 0.002 }) {
  const { camera, gl } = useThree()
  const isLocked = useRef(false)
  const moveForward = useRef(false)
  const moveBackward = useRef(false)
  const moveLeft = useRef(false)
  const moveRight = useRef(false)
  
  const velocity = useRef(new THREE.Vector3())
  const direction = useRef(new THREE.Vector3())
  const euler = useRef(new THREE.Euler(0, 0, 0, 'YXZ'))
  const PI_2 = Math.PI / 2

  useEffect(() => {
    const onMouseMove = (event) => {
      if (!isLocked.current) return

      const movementX = event.movementX || event.mozMovementX || event.webkitMovementX || 0
      const movementY = event.movementY || event.mozMovementY || event.webkitMovementY || 0

      euler.current.setFromQuaternion(camera.quaternion)
      euler.current.y -= movementX * lookSpeed
      euler.current.x -= movementY * lookSpeed
      euler.current.x = Math.max(-PI_2, Math.min(PI_2, euler.current.x))
      camera.quaternion.setFromEuler(euler.current)
    }

    const onKeyDown = (event) => {
      switch (event.code) {
        case 'ArrowUp':
        case 'KeyW':
          moveForward.current = true
          break
        case 'ArrowLeft':
        case 'KeyA':
          moveRight.current = true
          break
        case 'ArrowDown':
        case 'KeyS':
          moveBackward.current = true
          break
        case 'ArrowRight':
        case 'KeyD':
            moveLeft.current = true
          break
      }
    }

    const onKeyUp = (event) => {
      switch (event.code) {
        case 'ArrowUp':
        case 'KeyW':
          moveForward.current = false
          break
        case 'ArrowLeft':
        case 'KeyA':
          moveRight.current = false
          break
        case 'ArrowDown':
        case 'KeyS':
          moveBackward.current = false
          break
        case 'ArrowRight':
        case 'KeyD':
        moveLeft.current = false
          break
      }
    }

    const onPointerLockChange = () => {
      isLocked.current = document.pointerLockElement === gl.domElement
    }

    const onPointerLockError = () => {
      console.error('Pointer lock failed')
    }

    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('keyup', onKeyUp)
    document.addEventListener('pointerlockchange', onPointerLockChange)
    document.addEventListener('pointerlockerror', onPointerLockError)

    // Click to lock pointer
    const onClick = () => {
      gl.domElement.requestPointerLock()
    }
    gl.domElement.addEventListener('click', onClick)

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('keyup', onKeyUp)
      document.removeEventListener('pointerlockchange', onPointerLockChange)
      document.removeEventListener('pointerlockerror', onPointerLockError)
      gl.domElement.removeEventListener('click', onClick)
    }
  }, [camera, gl, lookSpeed])

  useFrame((state, delta) => {
    if (!isLocked.current) return
  
    velocity.current.x -= velocity.current.x * 1.0 * delta
    velocity.current.z -= velocity.current.z * 1.0 * delta
  
    direction.current.z = Number(moveForward.current) - Number(moveBackward.current)
    direction.current.x = Number(moveRight.current) - Number(moveLeft.current)
    direction.current.normalize()
  
    const currentY = camera.position.y
  
    if (moveForward.current || moveBackward.current) velocity.current.z -= direction.current.z * moveSpeed * delta
    if (moveLeft.current || moveRight.current) velocity.current.x -= direction.current.x * moveSpeed * delta
  
    camera.translateX(velocity.current.x * delta)
    camera.translateZ(velocity.current.z * delta)
    
    // Giữ nguyên vị trí Y
    camera.position.y = currentY
  })

  return null
}
