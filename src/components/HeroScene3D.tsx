import React, { useMemo, useRef, Component, type ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

/* Error boundary so devices without WebGL degrade gracefully */
class WebGLBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}

/* Fused aromatic molecular cluster inspired by Barakol / Senna siamea flavonoids */
const MOLECULE_ATOMS: { pos: [number, number, number]; color: string; r: number }[] = [
  // Primary ring (hexagonal aromatic core)
  { pos: [-0.85, 0.5, 0], color: '#5eead4', r: 0.14 },
  { pos: [0, 1.0, 0], color: '#14b8a6', r: 0.14 },
  { pos: [0.85, 0.5, 0], color: '#5eead4', r: 0.14 },
  { pos: [0.85, -0.5, 0], color: '#14b8a6', r: 0.14 },
  { pos: [0, -1.0, 0], color: '#c29b57', r: 0.17 },
  { pos: [-0.85, -0.5, 0], color: '#14b8a6', r: 0.14 },
  // Fused secondary ring
  { pos: [1.7, 1.0, 0.25], color: '#c29b57', r: 0.16 },
  { pos: [2.52, 0.48, 0.18], color: '#5eead4', r: 0.13 },
  { pos: [2.5, -0.52, -0.05], color: '#faf8f2', r: 0.12 },
  { pos: [1.66, -0.98, -0.15], color: '#14b8a6', r: 0.13 },
  // Oxygen / hydroxyl side branches
  { pos: [-1.72, 0.95, 0.35], color: '#e2c588', r: 0.12 },
  { pos: [0, 1.88, -0.25], color: '#faf8f2', r: 0.11 },
  { pos: [-1.62, -0.98, -0.25], color: '#5eead4', r: 0.1 },
  { pos: [3.28, 0.94, 0.42], color: '#e2c588', r: 0.1 },
]

const MOLECULE_BONDS: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0],
  [2, 6], [6, 7], [7, 8], [8, 9], [9, 3],
  [0, 10], [1, 11], [5, 12], [7, 13],
]

const BondCylinder: React.FC<{ start: [number, number, number]; end: [number, number, number] }> = ({
  start,
  end,
}) => {
  const { position, quaternion, length } = useMemo(() => {
    const a = new THREE.Vector3(...start)
    const b = new THREE.Vector3(...end)
    const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5)
    const dir = new THREE.Vector3().subVectors(b, a)
    const len = dir.length()
    const quat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.clone().normalize(),
    )
    return { position: mid, quaternion: quat, length: len }
  }, [start, end])

  return (
    <mesh position={position} quaternion={quaternion}>
      <cylinderGeometry args={[0.028, 0.028, length, 12]} />
      <meshStandardMaterial
        color="#d4e6e4"
        metalness={0.82}
        roughness={0.22}
        transparent
        opacity={0.78}
      />
    </mesh>
  )
}

const MolecularLattice: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime
    groupRef.current.rotation.y += delta * 0.22
    groupRef.current.rotation.x = Math.sin(t * 0.35) * 0.18 + state.pointer.y * 0.22
    groupRef.current.rotation.z = Math.cos(t * 0.28) * 0.08 - state.pointer.x * 0.1
  })

  return (
    <group ref={groupRef} scale={0.72} position={[-0.25, 0.15, -0.3]}>
      {MOLECULE_BONDS.map(([i, j], idx) => (
        <BondCylinder key={idx} start={MOLECULE_ATOMS[i].pos} end={MOLECULE_ATOMS[j].pos} />
      ))}
      {MOLECULE_ATOMS.map((atom, idx) => (
        <mesh key={idx} position={atom.pos}>
          <sphereGeometry args={[atom.r, 28, 28]} />
          <meshStandardMaterial
            color={atom.color}
            emissive={atom.color}
            emissiveIntensity={atom.color === '#5eead4' ? 0.55 : atom.color === '#c29b57' ? 0.25 : 0.12}
            metalness={0.38}
            roughness={0.18}
          />
        </mesh>
      ))}
    </group>
  )
}

/* Procedural frosted emerald glass apothecary capsule + orbiting brass rings */
const ApothecarySculpture: React.FC = () => {
  const rigRef = useRef<THREE.Group>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const helixRef = useRef<THREE.Group>(null)

  const helixNodes = useMemo(() => {
    const nodes: { p1: [number, number, number]; p2: [number, number, number]; key: number }[] = []
    const count = 18
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2.4
      const y = (i / (count - 1) - 0.5) * 4.2
      const r = 1.95
      nodes.push({
        key: i,
        p1: [Math.cos(angle) * r, y, Math.sin(angle) * r],
        p2: [Math.cos(angle + Math.PI) * r, y, Math.sin(angle + Math.PI) * r],
      })
    }
    return nodes
  }, [])

  useFrame((state, delta) => {
    if (rigRef.current) {
      rigRef.current.rotation.y = THREE.MathUtils.lerp(
        rigRef.current.rotation.y,
        state.pointer.x * 0.32,
        0.05,
      )
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        -state.pointer.y * 0.18,
        0.05,
      )
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.18
    if (ring2Ref.current) ring2Ref.current.rotation.x += delta * 0.14
    if (helixRef.current) helixRef.current.rotation.y += delta * 0.12
  })

  return (
    <group ref={rigRef}>
      {/* Central frosted glass apothecary vessel / capsule */}
      <Float speed={1.6} rotationIntensity={0.22} floatIntensity={0.55}>
        <group rotation={[0.18, 0.25, 0.28]}>
          {/* Outer borosilicate glass shell */}
          <mesh>
            <capsuleGeometry args={[0.78, 1.38, 28, 48]} />
            <meshPhysicalMaterial
              color="#7ee8db"
              roughness={0.12}
              metalness={0.05}
              transmission={0.82}
              thickness={0.9}
              ior={1.48}
              transparent
              opacity={0.92}
              envMapIntensity={1.2}
            />
          </mesh>
          {/* Glowing inner botanical essence core */}
          <mesh position={[0, -0.32, 0]} scale={[0.76, 0.68, 0.76]}>
            <capsuleGeometry args={[0.68, 0.85, 20, 32]} />
            <meshStandardMaterial
              color="#0f766e"
              emissive="#14b8a6"
              emissiveIntensity={0.75}
              roughness={0.2}
              metalness={0.15}
              transparent
              opacity={0.82}
            />
          </mesh>
          {/* Brushed brass laboratory collar band */}
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.24, 0]}>
            <torusGeometry args={[0.8, 0.048, 20, 64]} />
            <meshStandardMaterial color="#c29b57" metalness={0.88} roughness={0.22} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.24, 0]}>
            <torusGeometry args={[0.8, 0.025, 16, 64]} />
            <meshStandardMaterial color="#e2c588" metalness={0.85} roughness={0.25} />
          </mesh>
          {/* Floating golden micro-beads inside capsule */}
          {[-0.5, -0.1, 0.45, 0.75].map((y, idx) => (
            <mesh
              key={idx}
              position={[Math.sin(idx * 2.1) * 0.26, y, Math.cos(idx * 1.9) * 0.24]}
            >
              <sphereGeometry args={[0.06 + (idx % 2) * 0.025, 18, 18]} />
              <meshStandardMaterial
                color="#e2c588"
                emissive="#c29b57"
                emissiveIntensity={0.7}
                metalness={0.6}
                roughness={0.15}
              />
            </mesh>
          ))}
        </group>
      </Float>

      {/* Orbiting Barakol/Flavonoid molecular lattice */}
      <Float speed={1.2} floatIntensity={0.35}>
        <MolecularLattice />
      </Float>

      {/* Orbital brass precision gyro rings */}
      <mesh ref={ring1Ref} rotation={[1.18, 0.25, 0]}>
        <torusGeometry args={[2.35, 0.014, 16, 120]} />
        <meshStandardMaterial color="#c29b57" metalness={0.88} roughness={0.28} transparent opacity={0.68} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[0.42, 0.85, 0.3]}>
        <torusGeometry args={[2.75, 0.01, 16, 120]} />
        <meshStandardMaterial color="#5eead4" emissive="#14b8a6" emissiveIntensity={0.5} transparent opacity={0.4} />
      </mesh>

      {/* Outer subtle DNA constellation nodes */}
      <group ref={helixRef}>
        {helixNodes.map(({ p1, p2, key }) => (
          <React.Fragment key={key}>
            <mesh position={p1}>
              <sphereGeometry args={[0.036, 12, 12]} />
              <meshStandardMaterial color="#5eead4" emissive="#5eead4" emissiveIntensity={0.8} />
            </mesh>
            <mesh position={p2}>
              <sphereGeometry args={[0.032, 12, 12]} />
              <meshStandardMaterial color="#e2c588" emissive="#c29b57" emissiveIntensity={0.6} />
            </mesh>
          </React.Fragment>
        ))}
      </group>

      {/* Botanical ambient sparkles */}
      <Sparkles count={48} scale={[6.5, 5.2, 4.5]} size={2.1} speed={0.28} color="#5eead4" opacity={0.55} />
      <Sparkles count={24} scale={[5.2, 4.4, 3.8]} size={1.9} speed={0.2} color="#e2c588" opacity={0.48} />
    </group>
  )
}

const SceneFallback: React.FC = () => (
  <div className="relative flex h-full w-full items-center justify-center">
    <div className="animate-float-slow relative h-64 w-64 rounded-full border border-[#c29b57]/40 bg-gradient-to-br from-[#14b8a6]/30 via-[#0f766e]/20 to-transparent shadow-[0_0_90px_rgba(20,184,166,0.35)]">
      <div className="absolute inset-6 rounded-full border border-[#5eead4]/35" />
      <div className="absolute inset-12 rounded-full bg-gradient-to-tr from-[#0f766e]/70 to-[#5eead4]/40 blur-md" />
    </div>
  </div>
)

export const HeroScene3D: React.FC = () => {
  return (
    <div className="relative h-full w-full" aria-hidden="true">
      <WebGLBoundary fallback={<SceneFallback />}>
        <Canvas
          camera={{ position: [0, 0, 6.2], fov: 42 }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.75} color="#dbeafe" />
          <directionalLight position={[5, 6, 5]} intensity={2.2} color="#fff7e6" />
          <directionalLight position={[-6, -3, -4]} intensity={1.1} color="#5eead4" />
          <pointLight position={[2.2, 1.4, 3.5]} intensity={2.4} color="#5eead4" distance={10} />
          <pointLight position={[-3, -2.5, 2]} intensity={1.5} color="#c29b57" distance={9} />
          <ApothecarySculpture />
        </Canvas>
      </WebGLBoundary>
    </div>
  )
}
