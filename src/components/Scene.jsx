import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, SoftShadows, ContactShadows, RoundedBox } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import * as THREE from 'three'

import Monitor from './Monitor.jsx'
import Mouse3D from './Mouse3D.jsx'
import RobotDoll from './RobotDoll.jsx'
import Lamp from './Lamp.jsx'
import DeskItems from './DeskItems.jsx'

function DeskPad() {
  return (
    <RoundedBox args={[8.2, 0.1, 5.0]} radius={0.18} smoothness={4} position={[0, -0.04, 0]} receiveShadow castShadow>
      <meshToonMaterial color="#b8b4e8" />
    </RoundedBox>
  )
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
      <planeGeometry args={[80, 80]} />
      <meshToonMaterial color="#c8c6f0" />
    </mesh>
  )
}

function BackWall() {
  return (
    <mesh position={[0, 6, -8]} receiveShadow>
      <planeGeometry args={[40, 20]} />
      <meshToonMaterial color="#bfbde8" />
    </mesh>
  )
}

function LeftWall() {
  return (
    <mesh rotation={[0, Math.PI / 2, 0]} position={[-10, 6, 0]} receiveShadow>
      <planeGeometry args={[30, 20]} />
      <meshToonMaterial color="#a9a6d8" />
    </mesh>
  )
}

export default function Scene() {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [5.8, 4.6, 6.8], fov: 34 }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        outputColorSpace: THREE.SRGBColorSpace,
      }}
    >
      <color attach="background" args={['#c8c6f0']} />
      <fog attach="fog" args={['#c8c6f0', 22, 48]} />
      <SoftShadows size={30} samples={14} focus={0.6} />

      <ambientLight intensity={0.55} color="#dcd9ff" />
      <directionalLight
        position={[-6.5, 9, 5]}
        intensity={1.15}
        color="#fff1d8"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-camera-near={0.1}
        shadow-camera-far={40}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[4, 3, -6]} intensity={0.45} color="#8a87d6" />
      <hemisphereLight args={['#d6d4ff', '#9690d0', 0.3]} />

      <Suspense fallback={null}>
        <Ground />
        <BackWall />
        <LeftWall />
        <DeskPad />

        <Monitor position={[0.4, 0, -0.7]} />
        <Lamp position={[-1.85, 0, -1.0]} />
        <RobotDoll position={[2.0, 0.01, -0.2]} />
        <Mouse3D position={[1.75, 0, 1.05]} />
        <DeskItems
          thermosPos={[-3.05, 0, -0.5]}
          mugPos={[-2.38, 0, -0.3]}
          keyboardPos={[0.4, 0, 1.35]}
          vasePos={[3.05, 0, -0.4]}
        />

        <ContactShadows
          position={[0, 0.02, 0]}
          opacity={0.35}
          scale={12}
          blur={2.6}
          far={2.5}
          resolution={1024}
          color="#3b2f6b"
        />
      </Suspense>

      <EffectComposer multisampling={4}>
        <Bloom
          intensity={0.65}
          luminanceThreshold={0.72}
          luminanceSmoothing={0.3}
          mipmapBlur
          radius={0.7}
        />
        <Vignette eskil={false} offset={0.2} darkness={0.45} />
      </EffectComposer>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        minAzimuthAngle={-Math.PI / 6}
        maxAzimuthAngle={Math.PI / 6}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 2.05}
        target={[0, 0.9, 0]}
        makeDefault
      />
    </Canvas>
  )
}
