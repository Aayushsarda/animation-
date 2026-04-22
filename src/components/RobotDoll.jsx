import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'

export default function RobotDoll({ position = [0, 0, 0] }) {
  const animRef = useRef()
  const [hovered, setHovered] = useState(false)
  const clickAt = useRef(-999)
  const pendingClick = useRef(false)
  const hoverSpinBase = useRef(0)

  useFrame(({ clock }) => {
    if (!animRef.current) return
    const t = clock.getElapsedTime()

    if (pendingClick.current) {
      clickAt.current = t
      pendingClick.current = false
    }

    const bob = Math.sin(t * 2.1) * 0.04
    const sway = Math.sin(t * 1.3) * 0.06

    const since = t - clickAt.current
    const clickActive = since < 0.9
    const clickCurve = clickActive ? Math.sin((since / 0.9) * Math.PI) : 0

    animRef.current.position.y = bob + clickCurve * 0.35
    animRef.current.position.x = clickActive ? Math.sin(since * 22) * 0.04 * (1 - since / 0.9) : 0

    if (hovered && !clickActive) {
      hoverSpinBase.current += 0.08
      animRef.current.rotation.y = hoverSpinBase.current
    } else if (clickActive) {
      animRef.current.rotation.y = since * Math.PI * 5
      hoverSpinBase.current = animRef.current.rotation.y
    } else {
      animRef.current.rotation.y += (sway - animRef.current.rotation.y) * 0.05
      hoverSpinBase.current = animRef.current.rotation.y
    }

    const s = 1 + clickCurve * 0.12
    animRef.current.scale.setScalar(s)
  })

  return (
    <group position={position}>
      <group
        ref={animRef}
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
          pendingClick.current = true
        }}
      >
        {/* Left leg */}
        <RoundedBox args={[0.11, 0.22, 0.11]} radius={0.03} smoothness={3} position={[-0.09, 0.11, 0]} castShadow>
          <meshToonMaterial color="#5fb17e" />
        </RoundedBox>
        {/* Right leg */}
        <RoundedBox args={[0.11, 0.22, 0.11]} radius={0.03} smoothness={3} position={[0.09, 0.11, 0]} castShadow>
          <meshToonMaterial color="#5fb17e" />
        </RoundedBox>

        {/* Body */}
        <RoundedBox args={[0.3, 0.3, 0.24]} radius={0.06} smoothness={4} position={[0, 0.37, 0]} castShadow>
          <meshToonMaterial color="#83d6a8" />
        </RoundedBox>

        {/* Chest panel */}
        <mesh position={[0, 0.37, 0.13]}>
          <boxGeometry args={[0.14, 0.12, 0.005]} />
          <meshBasicMaterial color="#2e6b4a" toneMapped={false} />
        </mesh>

        {/* Left arm */}
        <RoundedBox args={[0.09, 0.26, 0.09]} radius={0.03} smoothness={3} position={[-0.2, 0.37, 0]} castShadow>
          <meshToonMaterial color="#83d6a8" />
        </RoundedBox>
        {/* Right arm */}
        <RoundedBox args={[0.09, 0.26, 0.09]} radius={0.03} smoothness={3} position={[0.2, 0.37, 0]} castShadow>
          <meshToonMaterial color="#83d6a8" />
        </RoundedBox>

        {/* Head */}
        <RoundedBox args={[0.34, 0.28, 0.28]} radius={0.07} smoothness={4} position={[0, 0.68, 0]} castShadow>
          <meshToonMaterial color="#9ae3b8" />
        </RoundedBox>

        {/* Visor */}
        <mesh position={[0, 0.7, 0.145]}>
          <boxGeometry args={[0.24, 0.1, 0.01]} />
          <meshBasicMaterial color="#0c0c18" toneMapped={false} />
        </mesh>

        {/* Visor highlights (eyes) */}
        <mesh position={[-0.05, 0.71, 0.152]}>
          <boxGeometry args={[0.03, 0.03, 0.005]} />
          <meshBasicMaterial color="#b9ffd7" toneMapped={false} />
        </mesh>
        <mesh position={[0.05, 0.71, 0.152]}>
          <boxGeometry args={[0.03, 0.03, 0.005]} />
          <meshBasicMaterial color="#b9ffd7" toneMapped={false} />
        </mesh>

        {/* Antenna stem */}
        <mesh position={[0, 0.9, 0]} castShadow>
          <cylinderGeometry args={[0.012, 0.012, 0.1, 10]} />
          <meshToonMaterial color="#5fb17e" />
        </mesh>
        {/* Antenna ball */}
        <mesh position={[0, 0.97, 0]} castShadow>
          <sphereGeometry args={[0.035, 16, 16]} />
          <meshBasicMaterial color="#ffd76b" toneMapped={false} />
        </mesh>
      </group>
    </group>
  )
}
