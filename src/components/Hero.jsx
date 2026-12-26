import { motion } from "framer-motion";
import { lazy, Suspense, useEffect, useState } from "react";
import { ArrowRight, MessageSquare, MousePointer2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { SiMongodb, SiNodedotjs, SiReact, SiTypescript, SiNextdotjs } from "react-icons/si";
import { GITHUB_URL, projects, featuredProjects } from "../data/projects";

const HeroScene = lazy(() => import("./HeroScene"));

const roles = ["Full-Stack Developer", "SaaS Builder", "MERN & TypeScript Engineer", "UI/UX Enthusiast"];

const floatingLogos = [
  { Icon: SiReact, color: "#61DAFB", className: "top-[6%] left-[36%]", delay: 0 },
  { Icon: SiNodedotjs, color: "#5FA04E", className: "top-[42%] left-[0%]", delay: 0.6 },
  { Icon: SiTypescript, color: "#3178C6", className: "bottom-[10%] left-[24%]", delay: 1.2 },
  { Icon: SiMongodb, color: "#47A248", className: "bottom-[20%] right-[0%]", delay: 1.8 },
  { Icon: SiNextdotjs, color: "#ffffff", className: "top-[12%] right-[2%]", delay: 0.9 },
];

const useTypewriter = (words, speed = 70, pause = 1600) => {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    if (!deleting && text === current) {
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }
    if (deleting && text === "") {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
      return undefined;
    }
    const t = setTimeout(
      () => setText(current.slice(0, text.length + (deleting ? -1 : 1))),
      deleting ? speed / 2 : speed,
    );
    return () => clearTimeout(t);
  }, [text, deleting, wordIndex, words, speed, pause]);

  return text;
};

const stats = [
  { value: `${projects.length + featuredProjects.length}+`, label: "Projects shipped" },
  { value: "3+", label: "Years coding" },
  { value: "15+", label: "Technologies" },
];

export const Hero = () => {
  const typed = useTypewriter(roles);

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
  };
  const item = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section className="min-h-screen relative flex items-center pt-28 pb-16 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-10 items-center">
        <motion.div variants={container} initial="hidden" animate="visible" className="relative z-10">
          <motion.div variants={item} className="eyebrow">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for opportunities
          </motion.div>

          <motion.h1 variants={item} className="text-5xl sm:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight text-white">
            Hi, I&apos;m
            <br />
            <span className="gradient-text">Houssam Elarsaoui</span>
          </motion.h1>

          <motion.div variants={item} className="mt-6 h-10 text-2xl md:text-3xl font-display font-semibold text-slate-200">
            {typed}
            <span className="ml-1 inline-block w-[3px] h-7 align-middle bg-accent2 animate-pulse" />
          </motion.div>

          <motion.p variants={item} className="mt-6 text-lg text-slate-400 max-w-xl leading-relaxed">
            I build <span className="text-white font-medium">SaaS platforms</span>,{" "}
            <span className="text-white font-medium">ERPs</span> and{" "}
            <span className="text-white font-medium">mobile apps</span> that look great and scale —
            from multi-tenant dashboards like <span className="text-accent">NexoManager</span> to
            social-impact apps like <span className="text-accent3">SANAD</span>.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-4">
            <a href="#projects" className="btn-primary group">
              View my work
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="btn-secondary">
              <MessageSquare className="w-4 h-4" />
              Let&apos;s talk
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <FaGithub className="w-4 h-4" />
              GitHub
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-12 flex gap-10">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-3xl md:text-4xl font-display font-bold text-white">{s.value}</div>
                <div className="mt-1 text-xs text-slate-500 uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="relative h-[420px] sm:h-[520px] lg:h-[640px]"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <div className="absolute inset-10 rounded-full bg-violet-600/30 blur-[90px]" />
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>

          {floatingLogos.map(({ Icon, color, className, delay }) => (
            <motion.div
              key={className}
              className={`absolute ${className} glass rounded-2xl w-14 h-14 grid place-items-center shadow-xl pointer-events-none`}
              animate={{ y: [0, -16, 0], rotate: [0, 6, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay, ease: "easeInOut" }}
            >
              <Icon className="w-7 h-7" style={{ color }} />
            </motion.div>
          ))}

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-1.5 text-xs text-slate-500 pointer-events-none">
            <MousePointer2 className="w-3.5 h-3.5" /> Drag to rotate
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex w-6 h-10 border-2 border-white/30 rounded-full justify-center"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        aria-label="Scroll down"
      >
        <span className="w-1 h-2 bg-accent2 rounded-full mt-2" />
      </motion.a>
    </section>
  );
};

export default Hero;
