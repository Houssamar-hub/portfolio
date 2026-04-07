import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

const AnimatedAvatar = () => {
  const meshRef = useRef();

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.5, 4]} />
        <meshBasicMaterial
          color="#00d4ff"
          wireframe={true}
          transparent={true}
          opacity={0.8}
        />
      </mesh>
      <mesh position={[0, -0.5, 0]}>
        <torusGeometry args={[2, 0.5, 16, 20]} />
        <meshBasicMaterial color="#0099ff" wireframe={true} opacity={0.5} />
      </mesh>
    </group>
  );
};

export const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="section-title inline-block w-full"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span>About</span> Me
        </motion.h2>

        <motion.div
          className="grid md:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Left - Text */}
          <motion.div variants={itemVariants} className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
              I am a results-driven IT student currently in my 3rd year at{" "}
              <strong className="text-white">ENAA</strong>, specializing in{" "}
              <strong className="text-white">Digital Development</strong>. With a strong foundation (Bac+2) and a deep passion for modern web technologies, I bridge the gap between robust backend logic and intuitive frontend design.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed">
              I don't just write code; I craft digital solutions that are functional, scalable, and visually compelling. Whether it's architecting a MERN stack application, building PHP/MySQL platforms, or designing a sleek UI, I am constantly learning and pushing the boundaries of what's possible.
            </p>

            <div className="pt-4">
              <h3 className="text-xl font-bold text-blue-neon mb-4">
                Key Strengths
              </h3>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-300">
                  <span className="text-blue-neon mr-3">►</span>
                  MERN Stack & PHP/MySQL Development
                </li>
                <li className="flex items-center text-gray-300">
                  <span className="text-blue-neon mr-3">►</span>
                  Graphic Design & UI/UX Aesthetics
                </li>
                <li className="flex items-center text-gray-300">
                  <span className="text-blue-neon mr-3">►</span>
                  Responsive & Modern Web Interfaces
                </li>
                <li className="flex items-center text-gray-300">
                  <span className="text-blue-neon mr-3">►</span>
                  E-commerce & Dashboard Architecture
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Right - 3D Avatar */}
          <motion.div
            variants={itemVariants}
            className="h-80 glass rounded-lg p-4 flex items-center justify-center"
          >
            <Canvas camera={{ position: [0, 0, 3] }}>
              <pointLight position={[10, 10, 10]} intensity={1} />
              <AnimatedAvatar />
            </Canvas>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
