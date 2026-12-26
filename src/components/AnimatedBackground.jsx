import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { useRef } from "react";

const StarField = () => {
  const ref = useRef();

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.01;
    ref.current.rotation.x += (state.pointer.y * 0.08 - ref.current.rotation.x) * 0.02;
    ref.current.rotation.z += (state.pointer.x * 0.05 - ref.current.rotation.z) * 0.02;
  });

  return (
    <group ref={ref}>
      <Stars radius={90} depth={60} count={3500} factor={4} saturation={0.6} fade speed={0.6} />
    </group>
  );
};

export const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-ink">
      {/* Aurora blobs */}
      <div className="absolute -top-40 -left-40 w-[42rem] h-[42rem] rounded-full bg-violet-600/25 blur-[140px] animate-float-slow" />
      <div className="absolute top-1/3 -right-40 w-[36rem] h-[36rem] rounded-full bg-cyan-500/15 blur-[140px] animate-float" />
      <div className="absolute -bottom-40 left-1/4 w-[38rem] h-[38rem] rounded-full bg-pink-500/15 blur-[150px] animate-float-slow" />

      {/* Perspective grid */}
      <div
        className="absolute inset-x-0 bottom-0 h-[55vh] opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(167,139,250,0.9) 1px, transparent 1px), linear-gradient(90deg, rgba(167,139,250,0.9) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          transform: "perspective(600px) rotateX(60deg)",
          transformOrigin: "bottom",
          maskImage: "linear-gradient(to top, black, transparent)",
          WebkitMaskImage: "linear-gradient(to top, black, transparent)",
        }}
      />

      <Canvas camera={{ position: [0, 0, 1] }} dpr={[1, 1.5]} gl={{ antialias: false, alpha: true }}>
        <StarField />
      </Canvas>
    </div>
  );
};

export default AnimatedBackground;
