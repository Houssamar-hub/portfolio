import { motion } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial } from "@react-three/drei";
import { useRef } from "react";
import { Brain, Check, GraduationCap, MapPin, Palette } from "lucide-react";
import TiltCard from "./TiltCard";

const GlassCube = () => {
  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.4;
      ref.current.rotation.x += delta * 0.15;
    }
  });

  return (
    <Float speed={2} floatIntensity={1.5}>
      <group ref={ref}>
        <mesh>
          <boxGeometry args={[1.8, 1.8, 1.8]} />
          <MeshTransmissionMaterial
            thickness={0.6}
            roughness={0.05}
            transmission={1}
            ior={1.4}
            chromaticAberration={0.6}
            backside
            color="#c4b5fd"
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.6, 0]} />
          <meshStandardMaterial color="#22d3ee" emissive="#0891b2" emissiveIntensity={0.8} wireframe />
        </mesh>
      </group>
    </Float>
  );
};

const facts = [
  { icon: GraduationCap, title: "ENAA · 3rd year", text: "IT engineering & modern web architecture" },
  { icon: Brain, title: "Problem solver", text: "From database schema to pixel-perfect UI" },
  { icon: Palette, title: "Designer's eye", text: "Photoshop, branding & motion" },
  { icon: MapPin, title: "Based in Morocco", text: "Building products with local impact" },
];

const strengths = [
  "MERN & TypeScript full-stack apps",
  "Multi-tenant SaaS & ERP architecture",
  "Cross-platform mobile with Expo & Flutter",
  "AI integrations (Gemini, Claude, voice)",
];

export const About = () => (
  <section className="py-28 px-4 relative">
    <div className="max-w-7xl mx-auto">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="eyebrow">01 — About</span>
        <h2 className="section-title">
          <span>About</span> Me
        </h2>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <p className="text-lg text-slate-300 leading-relaxed">
            I&apos;m a results-driven developer in my <strong className="text-white">3rd year at ENAA</strong>,
            specialized in <strong className="text-white">Digital Development</strong>. I bridge the gap between
            robust backend logic and beautiful, intuitive interfaces.
          </p>
          <p className="text-lg text-slate-400 leading-relaxed">
            I don&apos;t just write code — I ship products. Multi-tenant SaaS, ERPs for real businesses,
            e-commerce stores and humanitarian mobile apps. I enjoy turning complex problems into smooth
            experiences.
          </p>

          <ul className="grid sm:grid-cols-2 gap-3 pt-2">
            {strengths.map((s, i) => (
              <motion.li
                key={s}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-xl px-4 py-3 text-sm text-slate-200 flex items-start gap-2.5"
              >
                <Check className="w-4 h-4 mt-0.5 shrink-0 text-accent2" />
                {s}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="relative"
        >
          <div className="h-80 md:h-96 rounded-3xl glass gradient-border overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 via-transparent to-cyan-500/20" />
            <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }} dpr={[1, 2]}>
              <ambientLight intensity={0.6} />
              <directionalLight position={[3, 3, 3]} intensity={2} />
              <pointLight position={[-3, -2, 2]} intensity={20} color="#f472b6" />
              <GlassCube />
            </Canvas>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4">
            {facts.map(({ icon: Icon, title, text }) => (
              <TiltCard key={title} className="rounded-2xl" intensity={15}>
                <div className="glass rounded-2xl p-4 h-full">
                  <div className="w-10 h-10 rounded-xl grid place-items-center bg-gradient-to-br from-violet-600/40 to-cyan-500/30 border border-white/10">
                    <Icon className="w-5 h-5 text-white" strokeWidth={1.75} />
                  </div>
                  <div className="mt-3 font-display font-semibold text-white">{title}</div>
                  <div className="text-xs text-slate-400">{text}</div>
                </div>
              </TiltCard>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default About;
