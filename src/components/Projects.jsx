import { motion } from "framer-motion";
import { useState } from "react";
import storeImg from "../assets/store.png";
import carImg from "../assets/locationVoiture.png";
import healthcareImg from "../assets/healthcare.png";
import expenseImg from "../assets/ExpenseTracker.png";
const ProjectCard = ({
  title,
  description,
  technologies,
  image,
  githubLink,
  liveLink,
  index,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  console.log(typeof image);
  

  return (
    <motion.div
      className="glass rounded-lg overflow-hidden group cursor-pointer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -15 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative h-64 bg-dark-secondary overflow-hidden">
        {image && image.startsWith('http') ? (
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-blue-neon/20 to-blue-light/20 flex items-center justify-center text-6xl font-bold text-blue-neon/30">
            <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          </div>
        )}

        {/* Overlay on hover */}
        <motion.div
          className="absolute inset-0 bg-black/80 flex items-center justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {githubLink && (
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              onClick={(e) => e.stopPropagation()}
            >
              GitHub
            </a>
          )}
          {liveLink && (
            <a
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              onClick={(e) => e.stopPropagation()}
            >
              Live Demo
            </a>
          )}
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-blue-neon mb-2">{title}</h3>
        <p className="text-gray-300 mb-4 text-sm leading-relaxed">
          {description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, idx) => (
            <span
              key={idx}
              className="text-xs px-3 py-1 rounded-full bg-blue-neon/20 text-blue-neon border border-blue-neon/30"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export const Projects = () => {
 const projects = [
  {
    title: "Noura Couture Website",
    description:
      "A premium e-commerce platform for a fashion atelier. Features a luxury UI/UX design with a smooth shopping experience and product management.",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js"],
    image: storeImg,
    githubLink: "https://github.com/l9iirch-hub/store-noura",
    liveLink: null,
  },
  {
    title: "Car Rental Web App",
    description:
      "Full-stack vehicle reservation system with a comprehensive admin dashboard for fleet management and booking tracking.",
    technologies: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
    image: carImg,
    githubLink: "https://github.com/l9iirch-hub",
    liveLink: null,
  },
  {
    title: "Healthcare Pre-Admission",
    description:
      "Healthcare management system with real-time patient monitoring and interactive dashboards to streamline medical workflows and improve patient care.",
    technologies: ["JavaScript", "HTML", "CSS", "UI/UX"],
    image: healthcareImg,
    githubLink:
      "https://github.com/l9iirch-hub/Brief-Classe-MERN-HealthCare-parte-2",
    liveLink: null,
  },
  {
    title: "Expence-Tracker",
    description:
      "Expense tracking system with real-time transaction monitoring and interactive dashboards to streamline personal finance management.",
    technologies: ["JavaScript", "Node.js", "Express.js", "MongoDB"],
    image: expenseImg,
    githubLink: "https://github.com/l9iirch-hub/Expence-Tracker",
    liveLink: null,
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
          Featured <span>Projects</span>
  
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} index={index} />
          ))}
        </div>

        {/* View all projects button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <button className="btn-primary">View All Projects</button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;