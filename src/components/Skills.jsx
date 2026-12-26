import { motion } from "framer-motion";
import { Code2, Palette, Server, ShieldCheck, Smartphone } from "lucide-react";
import {
  SiExpo,
  SiExpress,
  SiFlutter,
  SiFramer,
  SiGit,
  SiGooglegemini,
  SiJest,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiReact,
  SiRedux,
  SiSocketdotio,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVite,
  SiZod,
} from "react-icons/si";
import TiltCard from "./TiltCard";

const groups = [
  {
    title: "Frontend",
    icon: Code2,
    color: "from-violet-500 to-fuchsia-500",
    skills: [
      { name: "React", icon: SiReact, brand: "#61DAFB", level: 92 },
      { name: "TypeScript", icon: SiTypescript, brand: "#3178C6", level: 85 },
      { name: "Next.js", icon: SiNextdotjs, brand: "#ffffff", level: 80 },
      { name: "Tailwind CSS", icon: SiTailwindcss, brand: "#38BDF8", level: 95 },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    color: "from-emerald-500 to-cyan-500",
    skills: [
      { name: "Node.js / Express", icon: SiNodedotjs, brand: "#5FA04E", level: 90 },
      { name: "MongoDB", icon: SiMongodb, brand: "#47A248", level: 88 },
      { name: "PHP / MySQL", icon: SiPhp, brand: "#777BB4", level: 82 },
      { name: "REST & JWT Auth", icon: ShieldCheck, brand: "#f472b6", level: 90 },
    ],
  },
  {
    title: "Mobile & Tools",
    icon: Smartphone,
    color: "from-pink-500 to-amber-400",
    skills: [
      { name: "React Native / Expo", icon: SiExpo, brand: "#ffffff", level: 80 },
      { name: "Flutter / Dart", icon: SiFlutter, brand: "#02569B", level: 70 },
      { name: "Git & GitHub", icon: SiGit, brand: "#F05032", level: 92 },
      { name: "UI Design / Photoshop", icon: Palette, brand: "#31A8FF", level: 88 },
    ],
  },
];

const marquee = [
  { name: "React", icon: SiReact, brand: "#61DAFB" },
  { name: "TypeScript", icon: SiTypescript, brand: "#3178C6" },
  { name: "Node.js", icon: SiNodedotjs, brand: "#5FA04E" },
  { name: "Express", icon: SiExpress, brand: "#ffffff" },
  { name: "MongoDB", icon: SiMongodb, brand: "#47A248" },
  { name: "MySQL", icon: SiMysql, brand: "#4479A1" },
  { name: "Next.js", icon: SiNextdotjs, brand: "#ffffff" },
  { name: "Tailwind", icon: SiTailwindcss, brand: "#38BDF8" },
  { name: "Expo", icon: SiExpo, brand: "#ffffff" },
  { name: "Flutter", icon: SiFlutter, brand: "#02569B" },
  { name: "Redux", icon: SiRedux, brand: "#764ABC" },
  { name: "Socket.io", icon: SiSocketdotio, brand: "#ffffff" },
  { name: "Jest", icon: SiJest, brand: "#C21325" },
  { name: "Zod", icon: SiZod, brand: "#3E67B1" },
  { name: "Gemini AI", icon: SiGooglegemini, brand: "#8E75B2" },
  { name: "Framer Motion", icon: SiFramer, brand: "#ffffff" },
  { name: "Three.js", icon: SiThreedotjs, brand: "#ffffff" },
  { name: "Vite", icon: SiVite, brand: "#646CFF" },
];

export const Skills = () => (
  <section className="py-28 px-4 relative">
    <div className="max-w-7xl mx-auto">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="eyebrow">02 — Skills</span>
        <h2 className="section-title">
          <span>Technical</span> Skills
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-7">
        {groups.map((g, gi) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: gi * 0.15 }}
          >
            <TiltCard className="rounded-3xl">
              <div className="glass gradient-border rounded-3xl p-7 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 rounded-2xl grid place-items-center bg-gradient-to-br ${g.color} shadow-lg`}>
                    <g.icon className="w-6 h-6 text-white" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-2xl font-bold text-white">{g.title}</h3>
                </div>
                <div className="space-y-5">
                  {g.skills.map((s, i) => (
                    <div key={s.name}>
                      <div className="flex justify-between items-center text-sm mb-2">
                        <span className="flex items-center gap-2.5 text-slate-200">
                          <s.icon className="w-4 h-4" style={{ color: s.brand }} />
                          {s.name}
                        </span>
                        <span className="text-slate-500 font-mono text-xs">{s.level}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full bg-gradient-to-r ${g.color}`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.4, delay: 0.2 + i * 0.1, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </div>

    {/* Infinite tech marquee */}
    <div className="mt-20 relative overflow-hidden py-6 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
      <div className="flex w-max gap-4 animate-marquee">
        {[...marquee, ...marquee].map(({ name, icon: Icon, brand }, i) => (
          <span key={i} className="glass rounded-full px-6 py-3 text-base text-slate-200 whitespace-nowrap flex items-center gap-3">
            <Icon className="w-5 h-5" style={{ color: brand }} />
            {name}
          </span>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
