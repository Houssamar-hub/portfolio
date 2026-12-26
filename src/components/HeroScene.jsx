import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  MeshWobbleMaterial,
  OrbitControls,
  Sparkles,
} from "@react-three/drei";
import { Suspense, useRef } from "react";

const Core = () => {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.15;
    ref.current.position.x += (state.pointer.x * 0.4 - ref.current.position.x) * 0.05;
    ref.current.position.y += (state.pointer.y * 0.3 - ref.current.position.y) * 0.05;
  });

  return (
    <group ref={ref}>
      <Float speed={2} rotationIntensity={0.6} floatIntensity={1.2}>
        <mesh>
          <icosahedronGeometry args={[1.45, 64]} />
          <MeshDistortMaterial
            color="#7c3aed"
            emissive="#4c1d95"
            emissiveIntensity={0.35}
            roughness={0.25}
            metalness={0.3}
            distort={0.42}
            speed={2.2}
          />
        </mesh>
      </Float>

      {/* Orbit rings */}
      <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[2.35, 0.018, 16, 160]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.8} />
      </mesh>
      <mesh rotation={[Math.PI / 1.7, -0.5, 0.4]}>
        <torusGeometry args={[2.75, 0.012, 16, 160]} />
        <meshBasicMaterial color="#f472b6" transparent opacity={0.6} />
      </mesh>
    </group>
  );
};

const Satellite = ({ position, color, children, speed = 1.5 }) => (
  <Float speed={speed} rotationIntensity={2} floatIntensity={1}>
    <mesh position={position}>
      {children}
      <MeshWobbleMaterial color={color} metalness={0.2} roughness={0.3} factor={0.3} speed={1} />
    </mesh>
  </Float>
);

export const HeroScene = () => (
  <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 2]}>
    <ambientLight intensity={0.4} />
    <directionalLight position={[5, 5, 5]} intensity={1.6} color="#c4b5fd" />
    <pointLight position={[-5, -3, 2]} intensity={40} color="#22d3ee" />
    <pointLight position={[4, -2, -2]} intensity={30} color="#f472b6" />

    <Suspense fallback={null}>
      <Core />
      <Satellite position={[2.4, 1.6, -0.5]} color="#22d3ee">
        <torusKnotGeometry args={[0.28, 0.1, 128, 16]} />
      </Satellite>
      <Satellite position={[-2.3, -1.5, 0]} color="#f472b6" speed={2}>
        <octahedronGeometry args={[0.3]} />
      </Satellite>
      <Satellite position={[-2.1, 1.7, -1]} color="#a78bfa" speed={1.2}>
        <boxGeometry args={[0.35, 0.35, 0.35]} />
      </Satellite>
      <Satellite position={[2.1, -1.9, 0.5]} color="#facc15" speed={1.8}>
        <dodecahedronGeometry args={[0.32]} />
      </Satellite>
      <Sparkles count={70} scale={7} size={2.5} speed={0.4} color="#c4b5fd" />
    </Suspense>

    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.6} />
  </Canvas>
);

export default HeroScene;
