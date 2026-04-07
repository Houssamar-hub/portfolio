import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export const Hero = () => {
  const [displayedText, setDisplayedText] = useState("");
  const fullText = "Full-Stack Developer & Digital Craftsmanship Enthusiast";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      <motion.div
        className="text-center z-10 px-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Main heading */}
        <motion.h1
          className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          variants={itemVariants}
        >
          <span className="text-white">Hi, I'm </span>
          <span className="gradient-text">Houssam Elarsaoui</span>
        </motion.h1>

        {/* Typing effect */}
        <motion.div
          className="text-2xl md:text-4xl font-semibold mb-8 h-16 flex items-center justify-center"
          variants={itemVariants}
        >
          <span className="text-blue-neon">
            {displayedText}
            <span className="animate-pulse">|</span>
          </span>
        </motion.div>

        {/* Description */}
        <motion.p
          className="text-lg md:text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed"
          variants={itemVariants}
        >
          Building seamless digital experiences with a blend of modern code and creative design. Specialized in MERN stack architecture and visually compelling UIs.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          variants={itemVariants}
        >
          <button className="btn-primary">View Projects</button>
          <button className="btn-secondary">Contact Me</button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-blue-neon rounded-full flex justify-center">
            <motion.div
              className="w-1 h-2 bg-blue-neon rounded-full mt-2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Floating elements */}
      <motion.div
        className="absolute top-20 right-10 w-32 h-32 border-2 border-blue-neon rounded-lg opacity-20"
        animate={{
          rotate: 360,
          x: [0, 20, 0],
          y: [0, -20, 0],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <motion.div
        className="absolute bottom-20 left-10 w-32 h-32 border-2 border-blue-light rounded-full opacity-20"
        animate={{
          rotate: -360,
          x: [0, -20, 0],
          y: [0, 20, 0],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />
    </section>
  );
};

export default Hero;
