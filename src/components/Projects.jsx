import { AnimatePresence, motion } from "framer-motion";
import { forwardRef, useMemo, useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import TiltCard from "./TiltCard";
import { categories, featuredProjects, GITHUB_URL, projects } from "../data/projects";

const INITIAL_VISIBLE = 9;

const ProjectCover = ({ title, icon: Icon, cover }) => (
  <div
    className="relative w-full h-full overflow-hidden"
    style={{ background: `radial-gradient(circle at 75% 20%, ${cover.to}55, transparent 55%), linear-gradient(135deg, ${cover.from}, #0f0c24 75%)` }}
  >
    <div
      className="absolute inset-0 opacity-20"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.25) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
        maskImage: "radial-gradient(circle at center, black, transparent 75%)",
        WebkitMaskImage: "radial-gradient(circle at center, black, transparent 75%)",
      }}
    />
    {/* Mini app window mockup */}
    <div className="absolute left-6 right-6 bottom-0 top-10 rounded-t-xl bg-black/40 border border-white/10 backdrop-blur-sm p-3">
      <div className="flex items-center gap-1.5 mb-3">
        <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
        <span className="ml-3 text-[10px] text-white/50 font-mono truncate">
          {title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.app
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {cover.icons.map((CoverIcon, i) => (
          <div key={i} className="rounded-lg bg-white/5 border border-white/10 p-2 flex flex-col gap-1.5">
            <CoverIcon className="w-4 h-4 text-white/80" />
            <span className="h-1.5 rounded bg-white/20 w-3/4" />
            <span className="h-1.5 rounded w-1/2" style={{ background: cover.to }} />
          </div>
        ))}
      </div>
      <div className="mt-2 h-10 rounded-lg bg-white/5 border border-white/10 flex items-end gap-1 px-2 pb-1.5">
        {[40, 65, 50, 80, 60, 90, 70, 55, 85].map((h, i) => (
          <span key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: `${cover.to}${i % 2 ? "99" : "55"}` }} />
        ))}
      </div>
    </div>
    <div
      className="absolute right-6 top-5 w-14 h-14 rounded-2xl grid place-items-center border border-white/20 shadow-2xl"
      style={{ background: `linear-gradient(135deg, ${cover.to}, ${cover.from})` }}
    >
      <Icon className="w-7 h-7 text-white" strokeWidth={1.75} />
    </div>
  </div>
);

const LinkButtons = ({ githubLink, liveLink, size = "sm" }) => {
  const small = size === "sm" ? "!px-4 !py-2 text-sm" : "";
  return (
    <div className="flex gap-3">
      {githubLink && (
        <a href={githubLink} target="_blank" rel="noopener noreferrer" className={`btn-secondary ${small}`}>
          <FaGithub className="w-4 h-4" />
          Code
        </a>
      )}
      {liveLink && (
        <a href={liveLink} target="_blank" rel="noopener noreferrer" className={`btn-primary ${small}`}>
          <ExternalLink className="w-4 h-4" />
          Live demo
        </a>
      )}
    </div>
  );
};

const FeaturedProject = ({ project, index }) => {
  const reversed = index % 2 === 1;
  const Icon = project.icon;
  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center"
    >
      <div className={`lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}>
        <TiltCard intensity={8} className="rounded-3xl">
          <div className="relative rounded-3xl p-[2px] overflow-hidden">
            <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-80`} />
            <div className="relative rounded-[22px] overflow-hidden bg-surface">
              <img
                src={project.image}
                alt={`${project.title} preview`}
                loading="lazy"
                className="w-full aspect-[3/2] object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
        </TiltCard>
      </div>

      <div className={`lg:col-span-5 ${reversed ? "lg:order-1" : ""}`}>
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-2xl grid place-items-center bg-gradient-to-br ${project.accent} shadow-lg`}>
            <Icon className="w-6 h-6 text-white" strokeWidth={1.75} />
          </div>
          <span className="font-mono text-sm text-slate-500">Featured · 0{index + 1}</span>
        </div>
        <p className={`mt-6 text-sm font-semibold uppercase tracking-widest bg-gradient-to-r ${project.accent} bg-clip-text text-transparent`}>
          {project.tagline}
        </p>
        <h3 className="mt-2 text-4xl md:text-5xl font-bold text-white">{project.title}</h3>
        <div className="mt-5 glass rounded-2xl p-5 text-slate-300 leading-relaxed">{project.description}</div>
        <ul className="mt-5 grid grid-cols-2 gap-2">
          {project.highlights.map(({ icon: HIcon, text }) => (
            <li key={text} className="flex items-center gap-2 text-sm text-slate-300 bg-white/5 rounded-xl px-3 py-2 border border-white/5">
              <HIcon className="w-4 h-4 shrink-0 text-accent" />
              {text}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-7">
          <LinkButtons githubLink={project.githubLink} liveLink={project.liveLink} size="lg" />
        </div>
      </div>
    </motion.article>
  );
};

const ProjectCard = forwardRef(({ project }, ref) => {
  const Icon = project.icon;
  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
    >
      <TiltCard className="rounded-3xl">
        <article className="group h-full flex flex-col rounded-3xl overflow-hidden glass gradient-border hover:shadow-[0_20px_60px_-20px_rgba(167,139,250,0.6)] transition-shadow duration-500">
          <div className="relative h-52 overflow-hidden">
            {project.image ? (
              <img
                src={project.image}
                alt={`${project.title} preview`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            ) : (
              <ProjectCover title={project.title} icon={project.icon} cover={project.cover} />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
            <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-semibold bg-black/60 backdrop-blur text-white border border-white/15">
              {project.category}
            </span>
            {project.liveLink && (
              <span className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/90 text-white">
                <span className="w-1.5 h-1.5 rounded-full bg-white" /> Live
              </span>
            )}
          </div>

          <div className="p-6 flex flex-col flex-1" style={{ transform: "translateZ(30px)" }}>
            <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
              <Icon className="w-5 h-5 text-accent" strokeWidth={2} />
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed flex-1">{project.description}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.technologies.map((t) => (
                <span key={t} className="chip !text-[11px] !px-2.5">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-5">
              <LinkButtons githubLink={project.githubLink} liveLink={project.liveLink} />
            </div>
          </div>
        </article>
      </TiltCard>
    </motion.div>
  );
});
ProjectCard.displayName = "ProjectCard";

export const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(
    () => (activeCategory === "All" ? projects : projects.filter((p) => p.category === activeCategory)),
    [activeCategory],
  );
  const visible = showAll ? filtered : filtered.slice(0, INITIAL_VISIBLE);

  return (
    <section className="py-28 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="eyebrow">03 — Work</span>
          <h2 className="section-title">
            Featured <span>Projects</span>
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            Real products from my GitHub — from multi-tenant SaaS to cross-platform mobile apps.
          </p>
        </motion.div>

        <div className="space-y-28">
          {featuredProjects.map((project, index) => (
            <FeaturedProject key={project.title} project={project} index={index} />
          ))}
        </div>

        <motion.div
          className="mt-32 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl md:text-4xl font-bold text-white">
            More from my <span className="gradient-text">GitHub</span>
          </h3>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setShowAll(false);
                }}
                className={`relative px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                  activeCategory === cat ? "text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                {activeCategory === cat && (
                  <motion.span
                    layoutId="activeCategory"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{cat}</span>
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-14 flex flex-wrap justify-center gap-4">
          {filtered.length > INITIAL_VISIBLE && (
            <button onClick={() => setShowAll((s) => !s)} className="btn-primary">
              {showAll ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              {showAll ? "Show less" : `Show all ${filtered.length} projects`}
            </button>
          )}
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary">
            <FaGithub className="w-4 h-4" />
            Visit my GitHub
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
