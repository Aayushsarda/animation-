import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'

const ROWS = [
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/'],
]

const KEY_SIZE = 0.16
const KEY_GAP = 0.022
const STEP = KEY_SIZE + KEY_GAP
const KEY_COLOR = '#fde4ec'
const PRESSED_COLOR = '#ff8fbd'
const BASE_COLOR = '#f7b8cc'
const TRAY_COLOR = '#edaabf'

function Key({ letter, position, pressed }) {
  const meshRef = useRef()
  const matRef = useRef()

  useFrame(() => {
    if (!meshRef.current) return
    const ty = pressed ? 0.14 : 0.19
    meshRef.current.position.y += (ty - meshRef.current.position.y) * 0.35
    if (matRef.current) {
      const targetR = pressed ? 1.0 : 0.99
      const targetG = pressed ? 0.56 : 0.895
      const targetB = pressed ? 0.74 : 0.925
      matRef.current.color.r += (targetR - matRef.current.color.r) * 0.25
      matRef.current.color.g += (targetG - matRef.current.color.g) * 0.25
      matRef.current.color.b += (targetB - matRef.current.color.b) * 0.25
    }
  })

  return (
    <group position={position}>
      <RoundedBox
        ref={meshRef}
        args={[KEY_SIZE, 0.07, KEY_SIZE]}
        radius={0.028}
        smoothness={3}
        position={[0, 0.19, 0]}
        castShadow
      >
        <meshToonMaterial ref={matRef} color={KEY_COLOR} />
      </RoundedBox>
    </group>
  )
}

function SpaceBar({ pressed }) {
  const ref = useRef()
  const matRef = useRef()
  useFrame(() => {
    if (!ref.current) return
    const ty = pressed ? 0.14 : 0.19
    ref.current.position.y += (ty - ref.current.position.y) * 0.35
    if (matRef.current) {
      const tr = pressed ? 1.0 : 0.99
      const tg = pressed ? 0.56 : 0.895
      const tb = pressed ? 0.74 : 0.925
      matRef.current.color.r += (tr - matRef.current.color.r) * 0.25
      matRef.current.color.g += (tg - matRef.current.color.g) * 0.25
      matRef.current.color.b += (tb - matRef.current.color.b) * 0.25
    }
  })
  return (
    <RoundedBox
      ref={ref}
      args={[KEY_SIZE * 5, 0.07, KEY_SIZE]}
      radius={0.028}
      smoothness={3}
      position={[0, 0.19, STEP * 2.2]}
      castShadow
    >
      <meshToonMaterial ref={matRef} color={KEY_COLOR} />
    </RoundedBox>
  )
}

export default function Keyboard3D({ position = [0, 0, 0] }) {
  const [pressedKeys, setPressedKeys] = useState({})
  const pressedRef = useRef({})

  useEffect(() => {
    const down = (e) => {
      const k = e.key === ' ' ? 'space' : e.key.toLowerCase()
      if (pressedRef.current[k]) return
      pressedRef.current = { ...pressedRef.current, [k]: true }
      setPressedKeys(pressedRef.current)
    }
    const up = (e) => {
      const k = e.key === ' ' ? 'space' : e.key.toLowerCase()
      const next = { ...pressedRef.current }
      delete next[k]
      pressedRef.current = next
      setPressedKeys(pressedRef.current)
    }
    const blur = () => {
      pressedRef.current = {}
      setPressedKeys({})
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', blur)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', blur)
    }
  }, [])

  const keys = useMemo(() => {
    const arr = []
    ROWS.forEach((row, r) => {
      row.forEach((letter, c) => {
        const x = (c - (row.length - 1) / 2) * STEP
        const z = (r - (ROWS.length - 1) / 2) * STEP
        arr.push({ letter, x, z })
      })
    })
    return arr
  }, [])

  const totalW = ROWS[0].length * STEP + 0.12
  const totalD = ROWS.length * STEP + KEY_SIZE + 0.12

  return (
    <group position={position}>
      <RoundedBox
        args={[totalW, 0.14, totalD]}
        radius={0.08}
        smoothness={4}
        position={[0, 0.07, STEP * 1.1]}
        castShadow
        receiveShadow
      >
        <meshToonMaterial color={BASE_COLOR} />
      </RoundedBox>

      <mesh position={[0, 0.142, STEP * 1.1]}>
        <boxGeometry args={[totalW - 0.1, 0.005, totalD - 0.1]} />
        <meshToonMaterial color={TRAY_COLOR} />
      </mesh>

      {keys.map(({ letter, x, z }) => (
        <Key
          key={letter}
          letter={letter}
          position={[x, 0, z]}
          pressed={!!pressedKeys[letter]}
        />
      ))}

      <SpaceBar pressed={!!pressedKeys.space} />
    </group>
  )
}
