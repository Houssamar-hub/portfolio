import { Canvas } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const ParticlesBackground = () => {
  const groupRef = useRef();

  const particlesCount = 400;
  const particles = useMemo(() => {
    const particlesArray = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i += 3) {
      particlesArray[i] = (Math.random() - 0.5) * 200;
      particlesArray[i + 1] = (Math.random() - 0.5) * 200;
      particlesArray[i + 2] = (Math.random() - 0.5) * 200;
    }
    return particlesArray;
  }, []);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.x += 0.0001;
      groupRef.current.rotation.y += 0.0001;
    }
  });

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlesCount}
            array={particles}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.5}
          color="#00d4ff"
          opacity={0.8}
          sizeAttenuation={true}
        />
      </points>

      {/* 3D Cube */}
      <mesh position={[0, 0, 0]} rotation={[0.5, 0.5, 0]}>
        <boxGeometry args={[30, 30, 30]} />
        <meshBasicMaterial
          color="#00d4ff"
          wireframe={true}
          transparent={true}
          opacity={0.2}
        />
      </mesh>

      {/* Rotating Torus */}
      <mesh position={[40, 0, 0]} rotation={[0, 0, 0]}>
        <torusGeometry args={[15, 5, 16, 32]} />
        <meshBasicMaterial color="#0099ff" wireframe={true} opacity={0.3} />
      </mesh>

      {/* Another Torus */}
      <mesh position={[-40, 0, 0]} rotation={[1, 0, 0]}>
        <torusGeometry args={[15, 5, 16, 32]} />
        <meshBasicMaterial color="#00d4ff" wireframe={true} opacity={0.3} />
      </mesh>
    </group>
  );
};

export const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 w-full h-full bg-gradient-to-b from-dark-bg via-dark-secondary to-dark-bg">
      <Canvas
        camera={{ position: [0, 0, 100], fov: 75 }}
        style={{ background: "transparent" }}
      >
        <ParticlesBackground />
      </Canvas>
    </div>
  );
};

export default AnimatedBackground;
