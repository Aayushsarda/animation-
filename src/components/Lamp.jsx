import * as THREE from 'three'

export default function Lamp({ position = [0, 0, 0] }) {
  const bentAngle = Math.PI / 3.2
  const shadeX = 0.32
  const shadeY = 1.18
  const shadeZ = 0.48

  return (
    <group position={position}>
      {/* Base */}
      <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.28, 0.32, 0.1, 32]} />
        <meshToonMaterial color="#8fb9e6" />
      </mesh>
      <mesh position={[0, 0.105, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 0.01, 32]} />
        <meshToonMaterial color="#6ca3d6" />
      </mesh>

      {/* Vertical arm */}
      <mesh position={[0, 0.55, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.045, 0.92, 16]} />
        <meshToonMaterial color="#8fb9e6" />
      </mesh>

      {/* Joint */}
      <mesh position={[0, 1.02, 0]} castShadow>
        <sphereGeometry args={[0.09, 20, 20]} />
        <meshToonMaterial color="#6ca3d6" />
      </mesh>

      {/* Bent arm */}
      <group position={[0, 1.02, 0]}>
        <mesh position={[0.16, 0.12, 0.26]} rotation={[bentAngle, 0, -Math.PI / 9]} castShadow>
          <cylinderGeometry args={[0.045, 0.045, 0.72, 16]} />
          <meshToonMaterial color="#8fb9e6" />
        </mesh>
      </group>

      {/* Shade */}
      <group position={[shadeX, shadeY, shadeZ]} rotation={[bentAngle, 0, -Math.PI / 9]}>
        <mesh castShadow>
          <coneGeometry args={[0.3, 0.42, 28, 1, true]} />
          <meshToonMaterial color="#8fb9e6" side={THREE.DoubleSide} />
        </mesh>
        {/* Inside of shade (bright) */}
        <mesh position={[0, 0.02, 0]}>
          <coneGeometry args={[0.28, 0.38, 28, 1, true]} />
          <meshBasicMaterial color="#fff4c8" side={THREE.BackSide} toneMapped={false} />
        </mesh>
        {/* Bulb */}
        <mesh position={[0, -0.18, 0]}>
          <sphereGeometry args={[0.12, 20, 20]} />
          <meshBasicMaterial color="#fff4c8" toneMapped={false} />
        </mesh>
        {/* Light emission plane */}
        <mesh position={[0, -0.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.22, 24]} />
          <meshBasicMaterial color="#ffe08a" transparent opacity={0.55} toneMapped={false} />
        </mesh>
        <pointLight
          position={[0, -0.25, 0]}
          color="#ffd27a"
          intensity={2.6}
          distance={4}
          decay={1.6}
          castShadow
          shadow-mapSize={[512, 512]}
        />
      </group>
    </group>
  )
}
