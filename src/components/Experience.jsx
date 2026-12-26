import { motion } from "framer-motion";
import { useState } from "react";
import { Briefcase, ChevronDown, GraduationCap, Laptop, ScrollText } from "lucide-react";

const TimelineItem = ({
  title,
  company,
  date,
  description,
  icon: Icon,
  isEducation,
  index,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      {/* Timeline dot */}
      <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 top-0 z-10">
        <motion.div
          className="w-4 h-4 rounded-full border-4 border-ink bg-accent"
          whileHover={{ scale: 1.5 }}
          whileInView={{ scale: 1 }}
        />
      </div>

      {/* Card */}
      <div
        className={`${index % 2 === 0 ? "md:mr-auto md:pr-8 md:w-1/2" : "md:ml-auto md:pl-8 md:w-1/2"} w-full px-4 mb-8`}
      >
        <motion.div
          className="glass rounded-2xl p-6 cursor-pointer"
          whileHover={{ scale: 1.05 }}
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {/* Icon */}
          <div className="w-11 h-11 mb-4 rounded-xl grid place-items-center bg-gradient-to-br from-violet-600/40 to-cyan-500/30 border border-white/10">
            <Icon className="w-5 h-5 text-white" strokeWidth={1.75} />
          </div>

          {/* Header */}
          <h3 className="text-xl font-bold text-accent">{title}</h3>
          <p className="text-accent2 font-semibold">{company}</p>
          <p className="text-gray-400 text-sm">{date}</p>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{
              opacity: isExpanded ? 1 : 0,
              height: isExpanded ? "auto" : 0,
            }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="text-gray-300 mt-4 text-sm leading-relaxed">
              {description}
            </p>
          </motion.div>

          {/* Expand indicator */}
          <motion.div
            className="text-accent text-sm mt-3 flex items-center gap-2 cursor-pointer hover:gap-3 transition-all"
            animate={{ rotate: isExpanded ? 180 : 0 }}
          >
            <span>{isExpanded ? "Show less" : "Show more"}</span>
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export const Experience = () => {
  const experience = [
    {
      title: "Freelance Designer & Visual Creator",
      company: "Self-Employed",
      date: "Ongoing",
      description:
        "Specialized in graphic design, professional photo retouching with Photoshop, and visual content montage for digital platforms.",
      icon: Briefcase,
      isEducation: false,
    },
    {
      title: "IT Engineering (3rd Year)",
      company: "ENAA",
      date: "2025 - 2026",
      description:
        "Currently pursuing advanced studies in software engineering and modern web architectures.",
      icon: GraduationCap,
      isEducation: true,
    },
    {
      title: "Digital Development (TS)",
      company: "École Bill Gates",
      date: "2023 - 2025",
      description:
        "Obtained a Specialized Technician diploma in Digital Development, focusing on full-stack web and database technologies.",
      icon: Laptop,
      isEducation: true,
    },
    {
      title: "Baccalaureate",
      company: "Scientific Background",
      date: "Completed",
      description:
        "Solid foundation in scientific principles and problem-solving.",
      icon: ScrollText,
      isEducation: true,
    },
  ];

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center">
          <span className="eyebrow">04 — Journey</span>
        </div>
        <motion.h2
          className="section-title mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Experience & <span>Education</span>
        </motion.h2>

        {/* Timeline */}
        <div className="relative pt-8">
          {/* Center line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-accent via-accent2 to-ink opacity-30" />

          {experience.map((item, index) => (
            <TimelineItem key={index} {...item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
