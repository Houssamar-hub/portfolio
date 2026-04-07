import { motion } from "framer-motion";
import { useState } from "react";

const SkillCard = ({ icon, name, level, description, backgroundColor }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="glass rounded-lg p-8 cursor-pointer relative overflow-hidden group"
      whileHover={{ y: -10 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      {/* Background effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-gradient-to-r from-blue-neon to-blue-light transition-opacity duration-300" />

      {/* Badge Logo */}
      <div className="relative z-10 mb-4">
        <div
          className="inline-block px-4 py-2 rounded-md font-bold text-white text-sm shadow-lg"
          style={{ backgroundColor }}
        >
          {name.toUpperCase()}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <h3 className="text-xl font-bold text-blue-neon mb-2">{name}</h3>
        <p className="text-gray-400 text-sm mb-4">{description}</p>

        {/* Progress bar */}
        <div className="w-full bg-dark-secondary rounded-full h-2 overflow-hidden">
          <motion.div
            className="bg-gradient-to-r from-blue-neon to-blue-light h-full rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: `${level}%` }}
            transition={{ duration: 1.5, delay: 0.2 }}
            viewport={{ once: true }}
          />
        </div>
        <span className="text-xs text-gray-400 mt-2 inline-block">
          {level}% Proficiency
        </span>
      </div>
    </motion.div>
  );
};

export const Skills = () => {
  const skills = [
    {
      icon: "⚛️",
      name: "React.js",
      level: 90,
      description: "MERN Stack Frontend",
      backgroundColor: "#61DAFB",
    },
    {
      icon: "🐘",
      name: "PHP",
      level: 85,
      description: "Server-side logic",
      backgroundColor: "#777BB4",
    },
    {
      icon: "📗",
      name: "Node.js",
      level: 88,
      description: "JavaScript Backend",
      backgroundColor: "#68A063",
    },
    {
      icon: "🗄️",
      name: "MongoDB / MySQL",
      level: 85,
      description: "Database Architecture",
      backgroundColor: "#13AA52",
    },
    {
      icon: "🎨",
      name: "Tailwind CSS",
      level: 95,
      description: "Modern Styling",
      backgroundColor: "#38B2AC",
    },
    {
      icon: "💎",
      name: "JavaScript",
      level: 90,
      description: "Dynamic Web Logic",
      backgroundColor: "#F7DF1E",
    },
    {
      icon: "🔀",
      name: "Git",
      level: 92,
      description: "Version Control",
      backgroundColor: "#F1502F",
    },
    {
      icon: "🖌️",
      name: "Photoshop",
      level: 85,
      description: "Design & Retouching",
      backgroundColor: "#31A8FF",
    },
  ];

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span>Technical</span> Skills
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <SkillCard
              key={index}
              icon={skill.icon}
              name={skill.name}
              level={skill.level}
              description={skill.description}
              backgroundColor={skill.backgroundColor}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
