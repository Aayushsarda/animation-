import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html, RoundedBox } from '@react-three/drei'

const PALETTE = [
  { name: 'Pink', color: '#f7b8cc' },
  { name: 'Mint', color: '#a9e6c4' },
  { name: 'Lavender', color: '#c8b8ea' },
  { name: 'Peach', color: '#ffd4b5' },
  { name: 'Sky', color: '#b8dcf0' },
]

export default function Mouse3D({ position = [0, 0, 0] }) {
  const [idx, setIdx] = useState(0)
  const [hovered, setHovered] = useState(false)
  const liftRef = useRef()

  useFrame(() => {
    if (!liftRef.current) return
    const targetY = hovered ? 0.05 : 0
    liftRef.current.position.y += (targetY - liftRef.current.position.y) * 0.15
  })

  const current = PALETTE[idx]

  return (
    <group position={position}>
      <group
        ref={liftRef}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={(e) => {
          e.stopPropagation()
          setHovered(false)
          document.body.style.cursor = 'auto'
        }}
        onClick={(e) => {
          e.stopPropagation()
          setIdx((i) => (i + 1) % PALETTE.length)
        }}
      >
        {/* Body */}
        <RoundedBox
          args={[0.5, 0.22, 0.78]}
          radius={0.18}
          smoothness={6}
          position={[0, 0.11, 0]}
          castShadow
          receiveShadow
        >
          <meshToonMaterial color={current.color} />
        </RoundedBox>

        {/* Split line between buttons */}
        <mesh position={[0, 0.22, 0.15]} rotation={[Math.PI / 2, 0, 0]}>
          <boxGeometry args={[0.005, 0.42, 0.005]} />
          <meshBasicMaterial color="#000000" toneMapped={false} transparent opacity={0.15} />
        </mesh>

        {/* Scroll wheel */}
        <mesh position={[0, 0.24, 0.1]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.025, 0.025, 0.05, 16]} />
          <meshToonMaterial color="#5a4a7a" />
        </mesh>

        {/* Cable nub */}
        <mesh position={[0, 0.14, -0.42]} castShadow>
          <cylinderGeometry args={[0.03, 0.04, 0.06, 12]} />
          <meshToonMaterial color={current.color} />
        </mesh>

        {hovered && (
          <Html position={[0, 0.55, 0]} center distanceFactor={6} zIndexRange={[10, 0]}>
            <div
              className="pointer-events-none flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-white/95 text-slate-700 shadow-lg whitespace-nowrap text-[11px] font-medium backdrop-blur"
              style={{ transform: 'translateY(-4px)' }}
            >
              <span
                className="w-2.5 h-2.5 rounded-full border border-black/10"
                style={{ background: current.color }}
              />
              {current.name} · click to cycle
            </div>
          </Html>
        )}
      </group>
    </group>
  )
}
