import React, { Suspense, useEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Html } from '@react-three/drei'
import { Model } from './components/Room'
import './App.css'
import { SceneManager } from './components/SceneManager'
import { FPSControls } from './components/FPSControls'

function Loader() {
  return (
    <Html center>
      <div style={{ color: 'white', fontSize: '18px' }}>
        Đang tải lớp học 3D...
      </div>
    </Html>
  )
}

export function DisableFrustumCulling({ children }) {
  const groupRef = useRef()
  
  useEffect(() => {
    if (groupRef.current) {
      groupRef.current.traverse((child) => {
        if (child.isMesh) {
          child.frustumCulled = false
          if (child.material) {
            child.material.side = 2 // DoubleSide
            child.material.needsUpdate = true
          }
        }
      })
    }
  }, [children])
  
  return <group ref={groupRef} frustumCulled={false}>{children}</group>
}
function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#1a1a1a' }}>
<Canvas camera={{ position: [0, 10, 30], fov: 60, near: 0.001, far: 2000 }}>
<SceneManager />
        {/* Ánh sáng */}
        <ambientLight intensity={0.6} />
        <directionalLight 
          position={[5, 8, 3]} 
          intensity={0.8}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        
        {/* Điều khiển camera để di chuyển trong lớp học */}
        <FPSControls />
        
        {/* Môi trường */}
        <Environment preset="apartment" />
        
        {/* Model lớp học 3D */}
        <Suspense fallback={<Loader />}>
  <DisableFrustumCulling>
    <Model />
  </DisableFrustumCulling>
</Suspense>
      </Canvas>
      
      {/* UI Controls */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        color: 'white',
        fontFamily: 'Arial, sans-serif',
        background: 'rgba(0,0,0,0.7)',
        padding: '15px',
        borderRadius: '8px'
      }}>
        <h3 style={{ margin: '0 0 10px 0' }}>Điều khiển:</h3>
        <p style={{ margin: '5px 0', fontSize: '14px' }}>WASD: Di chuyển</p>
        <p style={{ margin: '5px 0', fontSize: '14px' }}>Space: Nhảy</p>
        <p style={{ margin: '5px 0', fontSize: '14px' }}>Shift: Chạy</p>
        <p style={{ margin: '5px 0', fontSize: '14px', color: '#90EE90' }}> Có thể di chuyển vào trong phòng!</p>
      </div>
    </div>
  )
}

export default App
