import { useMemo } from 'react'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

function Thermos({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.22, 0.22, 1.1, 28]} />
        <meshToonMaterial color="#3e6b4d" />
      </mesh>
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.225, 0.225, 0.1, 28]} />
        <meshToonMaterial color="#2b4e37" />
      </mesh>
      <mesh position={[0, 1.15, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.22, 0.14, 28]} />
        <meshToonMaterial color="#2b4e37" />
      </mesh>
      <mesh position={[0, 1.26, 0]} castShadow>
        <cylinderGeometry args={[0.19, 0.2, 0.08, 28]} />
        <meshToonMaterial color="#1f3a28" />
      </mesh>
      <mesh position={[0.19, 0.55, 0]} rotation={[0, 0, 0]} castShadow>
        <torusGeometry args={[0.1, 0.025, 10, 20, Math.PI]} />
        <meshToonMaterial color="#2b4e37" />
      </mesh>
    </group>
  )
}

function CeramicMug({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.22, 0.2, 0.5, 28]} />
        <meshToonMaterial color="#fafafa" />
      </mesh>
      <mesh position={[0, 0.55, 0]}>
        <torusGeometry args={[0.22, 0.015, 10, 28]} />
        <meshToonMaterial color="#ecebea" />
      </mesh>
      <mesh position={[0.25, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.11, 0.03, 12, 20, Math.PI]} />
        <meshToonMaterial color="#fafafa" />
      </mesh>
      <mesh position={[0, 0.54, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.01, 28]} />
        <meshToonMaterial color="#5a3620" />
      </mesh>
    </group>
  )
}

function Keyboard({ position }) {
  const keys = useMemo(() => {
    const arr = []
    const cols = 13
    const rows = 4
    const keySize = 0.14
    const gap = 0.02
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = (c - (cols - 1) / 2) * (keySize + gap)
        const z = (r - (rows - 1) / 2) * (keySize + gap)
        arr.push({ x, z, key: `${r}-${c}` })
      }
    }
    // Spacebar row instead of individual keys at bottom center
    return arr
  }, [])

  return (
    <group position={position}>
      {/* Base */}
      <RoundedBox args={[2.35, 0.14, 0.82]} radius={0.08} smoothness={4} position={[0, 0.07, 0]} castShadow receiveShadow>
        <meshToonMaterial color="#f7b8cc" />
      </RoundedBox>
      {/* Inner tray darker */}
      <mesh position={[0, 0.145, 0]}>
        <boxGeometry args={[2.2, 0.01, 0.72]} />
        <meshToonMaterial color="#edaabf" />
      </mesh>
      {/* Keys */}
      {keys.map(({ x, z, key }) => (
        <mesh key={key} position={[x, 0.185, z]} castShadow>
          <boxGeometry args={[0.12, 0.05, 0.12]} />
          <meshToonMaterial color="#fde4ec" />
        </mesh>
      ))}
      {/* Spacebar on front row overlay */}
      <mesh position={[0, 0.19, 0.48]} castShadow>
        <boxGeometry args={[1.1, 0.05, 0.14]} />
        <meshToonMaterial color="#fde4ec" />
      </mesh>
    </group>
  )
}

function VaseWithFlowers({ position }) {
  const flowers = [
    { x: 0.02, z: 0.0, h: 0.85, color: '#ff9b5c', core: '#ffd280', tilt: 0 },
    { x: 0.14, z: -0.08, h: 1.05, color: '#7bbff0', core: '#fff7c4', tilt: 0.12 },
    { x: -0.12, z: 0.08, h: 0.72, color: '#ff9b5c', core: '#ffd280', tilt: -0.15 },
    { x: -0.02, z: -0.14, h: 0.95, color: '#7bbff0', core: '#fff7c4', tilt: 0.05 },
  ]

  return (
    <group position={position}>
      {/* Vase body */}
      <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.26, 0.22, 0.8, 28]} />
        <meshToonMaterial color="#8cc4a8" />
      </mesh>
      {/* Vase neck taper */}
      <mesh position={[0, 0.82, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.26, 0.06, 28]} />
        <meshToonMaterial color="#8cc4a8" />
      </mesh>
      {/* Vase rim */}
      <mesh position={[0, 0.85, 0]}>
        <torusGeometry args={[0.24, 0.025, 10, 28]} />
        <meshToonMaterial color="#6ea887" />
      </mesh>
      {/* Vase bottom ring */}
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.04, 28]} />
        <meshToonMaterial color="#6ea887" />
      </mesh>

      {flowers.map((f, i) => (
        <group key={i} position={[f.x, 0, f.z]} rotation={[0, 0, f.tilt]}>
          {/* Stem */}
          <mesh position={[0, 0.85 + f.h / 2, 0]} castShadow>
            <cylinderGeometry args={[0.018, 0.018, f.h, 8]} />
            <meshToonMaterial color="#4e9c6b" />
          </mesh>
          {/* Leaf */}
          <mesh
            position={[0.07, 0.85 + f.h * 0.45, 0]}
            rotation={[0, 0, -Math.PI / 5]}
            scale={[1.3, 0.5, 0.4]}
            castShadow
          >
            <sphereGeometry args={[0.08, 10, 10]} />
            <meshToonMaterial color="#5fb17e" />
          </mesh>
          {/* Flower core */}
          <mesh position={[0, 0.85 + f.h, 0]} castShadow>
            <sphereGeometry args={[0.075, 16, 16]} />
            <meshToonMaterial color={f.core} />
          </mesh>
          {/* Petals */}
          {[0, 1, 2, 3, 4, 5].map((p) => {
            const a = (p / 6) * Math.PI * 2
            return (
              <mesh
                key={p}
                position={[Math.cos(a) * 0.11, 0.85 + f.h, Math.sin(a) * 0.11]}
                scale={[1, 0.55, 1]}
                castShadow
              >
                <sphereGeometry args={[0.07, 12, 12]} />
                <meshToonMaterial color={f.color} />
              </mesh>
            )
          })}
        </group>
      ))}
    </group>
  )
}

export default function DeskItems({
  thermosPos = [-3.0, 0, -0.5],
  mugPos = [-2.35, 0, -0.4],
  keyboardPos = [0.4, 0, 1.35],
  vasePos = [3.0, 0, -0.4],
}) {
  return (
    <>
      <Thermos position={thermosPos} />
      <CeramicMug position={mugPos} />
      <Keyboard position={keyboardPos} />
      <VaseWithFlowers position={vasePos} />
    </>
  )
}
