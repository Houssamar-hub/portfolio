import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Code2,
  GraduationCap,
  Laptop,
  PenTool,
  Plus,
  X,
} from "lucide-react";
import { Label } from "./Shared";
import "./Experience.css";

const journey = [
  {
    title: "Baccalauréat Scientifique",
    icon: GraduationCap,
    company: "Education",
    date: "Completed",
    skills: ["Scientific Background"],
    description:
      "Solid foundation in scientific principles and problem-solving.",
  },
  {
    title: "Full Stack Developer (TSDI)",
    icon: Code2,
    company: "École Bill Gates",
    date: "2023 – 2025",
    skills: ["Full-stack web", "Databases"],
    description:
      "Obtained a Specialized Technician diploma in Digital Development, focusing on full-stack web and database technologies.",
  },
  {
    title: "IT Engineering",
    icon: Laptop,
    company: "ENAA",
    date: "2025 – 2026",
    skills: ["3rd Year", "Software engineering", "Web architecture"],
    description:
      "Currently pursuing advanced studies in software engineering and modern web architectures.",
  },
  {
    title: "Freelance Designer",
    icon: PenTool,
    subtitle: "Visual Creator",
    company: "Self-Employed",
    date: "Ongoing",
    skills: ["Photoshop", "Photo retouching", "Montage"],
    description:
      "Specialized in graphic design, professional photo retouching with Photoshop, and visual content montage for digital platforms.",
  },
];

const wrap = (index) => (index + journey.length) % journey.length;

function JourneyCard({ item, index, current, expanded, mobile, select }) {
  const Icon = item.icon;
  const active = current === index;
  const open = active && expanded;
  const reduced = useReducedMotion();
  const offset = wrap(index - current + 1) - 1;
  const flank = index < current ? index : index - 1;
  const positions = current < 2 ? [-36, 24, 39] : [-39, -24, 36];
  return (
    <motion.div
      className="journey-slot"
      data-side={offset}
      style={{
        "--index": index,
        "--step": index - 1.5,
        "--flank": positions[flank] ?? 0,
      }}
      initial={reduced ? false : { opacity: 0, y: 80, rotateX: -38 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reduced ? 0 : 0.8,
        delay: reduced ? 0 : index * 0.13,
        ease: [0.2, 0.75, 0.2, 1],
      }}
    >
      <button
        type="button"
        className="journey-card"
        aria-expanded={open}
        tabIndex={mobile && !active ? -1 : 0}
        aria-hidden={mobile && !active}
        onClick={() => select(index)}
      >
        <span className="journey-top">
          <Icon strokeWidth={1.6} />
          <span />
          {open ? <X /> : <Plus />}
        </span>
        <span className="journey-title">{item.title}</span>
        {item.subtitle && (
          <span className="journey-subtitle">{item.subtitle}</span>
        )}
        <span className="journey-meta">
          {item.company}
          <span>{item.date}</span>
        </span>
        <span className="journey-detail" aria-hidden={!open}>
          {item.description}
          <span>{item.skills.join("  ·  ")}</span>
        </span>
        <span className="journey-number" aria-hidden>
          0{index + 1}
        </span>
      </button>
    </motion.div>
  );
}

const compact = window.matchMedia("(max-width: 900px)");

export default function Experience() {
  const [mobile, setMobile] = useState(compact.matches);
  const [current, setCurrent] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const stage = useRef(null);
  const touch = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const resize = () => setMobile(compact.matches);
    compact.addEventListener("change", resize);
    return () => compact.removeEventListener("change", resize);
  }, []);

  useEffect(() => {
    if (!expanded) return;
    function outside(event) {
      if (
        !stage.current.contains(event.target) ||
        !event.target.closest("button")
      )
        setExpanded(false);
    }
    document.addEventListener("click", outside);
    return () => document.removeEventListener("click", outside);
  }, [expanded]);

  function select(index) {
    setExpanded(index === current ? !expanded : !mobile || expanded);
    setCurrent(index);
  }

  function navigate(index, focus = false) {
    const next = wrap(index);
    setCurrent(next);
    if (focus)
      stage.current
        .querySelectorAll(".journey-card")
        [next].focus({ preventScroll: true });
  }

  function keyboard(event) {
    if (event.key === "Escape") return setExpanded(false);
    const focused = [
      ...stage.current.querySelectorAll(".journey-card"),
    ].indexOf(event.target);
    const from = focused < 0 ? current : focused;
    const keys = {
      ArrowLeft: from - 1,
      ArrowRight: from + 1,
      Home: 0,
      End: journey.length - 1,
    };
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    navigate(keys[event.key], true);
  }

  function parallax(event) {
    if (reduced || mobile || event.pointerType !== "mouse") return;
    const bounds = stage.current.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
    const style = stage.current.style;
    style.setProperty("--yaw", `${horizontal * 7}deg`);
    style.setProperty("--pitch", `${vertical * -7}deg`);
    style.setProperty(
      "--shine",
      `${50 + horizontal * 110}% ${40 + vertical * 110}%`,
    );
  }

  return (
    <section id="experience" aria-labelledby="journey-heading">
      <Label>MY JOURNEY</Label>
      <h2 id="journey-heading">
        Education <b>&</b> Experience
      </h2>
      <div
        className="journey-stage"
        ref={stage}
        data-expanded={expanded}
        onKeyDown={keyboard}
        onPointerMove={parallax}
        onPointerLeave={() => stage.current.removeAttribute("style")}
        onTouchStart={(event) => {
          touch.current = event.touches[0];
        }}
        onTouchEnd={(event) => {
          if (!mobile || !touch.current) return;
          const end = event.changedTouches[0];
          const delta = touch.current.clientX - end.clientX;
          if (
            Math.abs(delta) >
            Math.max(40, Math.abs(end.clientY - touch.current.clientY))
          )
            navigate(current + Math.sign(delta));
        }}
      >
        <div className="journey-deck">
          {journey.map((item, index) => (
            <JourneyCard
              key={item.title}
              {...{ item, index, current, expanded, mobile, select }}
            />
          ))}
        </div>
        {mobile && (
          <div className="journey-controls">
            <button
              type="button"
              aria-label="Previous card"
              onClick={() => navigate(current - 1)}
            >
              <ArrowLeft />
            </button>
            <span aria-live="polite" aria-atomic="true">
              <b>0{current + 1}</b> / 04
              <span className="sr-only"> {journey[current].title}</span>
            </span>
            <button
              type="button"
              aria-label="Next card"
              onClick={() => navigate(current + 1)}
            >
              <ArrowRight />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
