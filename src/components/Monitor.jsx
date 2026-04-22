import { Html, RoundedBox } from '@react-three/drei'
import PortfolioScreen from './PortfolioScreen.jsx'

export default function Monitor({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      {/* Base plate on desk */}
      <RoundedBox args={[1.4, 0.1, 0.75]} radius={0.04} smoothness={4} position={[0, 0.08, 0]} castShadow receiveShadow>
        <meshToonMaterial color="#f0a5bd" />
      </RoundedBox>

      {/* Neck */}
      <mesh position={[0, 0.28, 0]} castShadow>
        <boxGeometry args={[0.45, 0.28, 0.32]} />
        <meshToonMaterial color="#f0a5bd" />
      </mesh>

      {/* CRT body */}
      <group position={[0, 1.28, -0.1]}>
        <RoundedBox
          args={[2.85, 2.15, 2.0]}
          radius={0.22}
          smoothness={6}
          castShadow
          receiveShadow
        >
          <meshToonMaterial color="#f7b8cc" />
        </RoundedBox>

        {/* Top vent detail */}
        <mesh position={[0, 1.0, -0.5]}>
          <boxGeometry args={[1.2, 0.06, 0.5]} />
          <meshToonMaterial color="#e89bb1" />
        </mesh>

        {/* Front bezel */}
        <RoundedBox
          args={[2.55, 1.9, 0.08]}
          radius={0.12}
          smoothness={4}
          position={[0, 0, 1.01]}
          castShadow
        >
          <meshToonMaterial color="#f0a2ba" />
        </RoundedBox>

        {/* Screen surround (dark outer) */}
        <RoundedBox
          args={[2.3, 1.68, 0.04]}
          radius={0.08}
          smoothness={4}
          position={[0, 0.03, 1.06]}
        >
          <meshBasicMaterial color="#120b2c" toneMapped={false} />
        </RoundedBox>

        {/* Screen glow (bloom target) - four thin emissive borders */}
        <mesh position={[0, 0.82, 1.075]}>
          <boxGeometry args={[2.2, 0.03, 0.01]} />
          <meshBasicMaterial color="#b7c5ff" toneMapped={false} />
        </mesh>
        <mesh position={[0, -0.78, 1.075]}>
          <boxGeometry args={[2.2, 0.03, 0.01]} />
          <meshBasicMaterial color="#b7c5ff" toneMapped={false} />
        </mesh>
        <mesh position={[-1.08, 0.03, 1.075]}>
          <boxGeometry args={[0.03, 1.62, 0.01]} />
          <meshBasicMaterial color="#b7c5ff" toneMapped={false} />
        </mesh>
        <mesh position={[1.08, 0.03, 1.075]}>
          <boxGeometry args={[0.03, 1.62, 0.01]} />
          <meshBasicMaterial color="#b7c5ff" toneMapped={false} />
        </mesh>

        {/* Embedded portfolio HTML — sized to exactly fit the monitor screen face */}
        <Html
          transform
          position={[0, 0.03, 1.085]}
          scale={0.0965}
          style={{
            width: '960px',
            height: '700px',
            pointerEvents: 'auto',
            borderRadius: '8px',
            overflow: 'hidden',
          }}
          wrapperClass="monitor-html"
        >
          <PortfolioScreen />
        </Html>

        {/* Brand label under screen */}
        <mesh position={[0, -0.88, 1.06]}>
          <boxGeometry args={[0.22, 0.04, 0.005]} />
          <meshBasicMaterial color="#6a3a52" toneMapped={false} />
        </mesh>

        {/* Power LED */}
        <mesh position={[1.08, -0.88, 1.08]}>
          <sphereGeometry args={[0.03, 16, 16]} />
          <meshBasicMaterial color="#8affb0" toneMapped={false} />
        </mesh>

        {/* CRT tail bulge on back */}
        <RoundedBox
          args={[2.2, 1.75, 0.6]}
          radius={0.2}
          smoothness={4}
          position={[0, 0, -1.15]}
          castShadow
        >
          <meshToonMaterial color="#e89bb1" />
        </RoundedBox>
      </group>
    </group>
  )
}
