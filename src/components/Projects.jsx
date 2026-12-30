import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Info,
  Pause,
  Play,
  Search,
  X,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { portfolio } from "../data/projects";
import { features } from "../data/projectFeatures";
import { palette, ProjectArt, ProjectGallery, Stack } from "./ProjectMedia";
import "./Projects.css";

const filters = {
  "All Projects": null,
  "Full Stack": "Full-Stack",
  SaaS: "SaaS / ERP",
  "Mobile Apps": "Mobile",
  Frontend: "Frontend",
  "Backend & APIs": "Backend",
};

function matches(project, filter, query) {
  const category =
    project.category === "E-commerce"
      ? project.technologies.includes("Express")
        ? "Full-Stack"
        : "Frontend"
      : project.category;
  return (
    (!filters[filter] || filters[filter] === category) &&
    [project.title, project.description, ...project.technologies]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  );
}

function ProjectLinks({ project, open }) {
  return (
    <div className="show-actions">
      {project.liveLink && (
        <a
          className="show-live"
          href={project.liveLink}
          target="_blank"
          rel="noreferrer"
        >
          <ArrowUpRight /> Live Demo
        </a>
      )}
      {project.githubLink && (
        <a href={project.githubLink} target="_blank" rel="noreferrer">
          <FaGithub /> GitHub
        </a>
      )}
      {open && (
        <button onClick={open}>
          <Info /> View Details
        </button>
      )}
    </div>
  );
}

function ProjectDialog({ project, close, step, total, index }) {
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);
  useEffect(() => {
    dialog.current.scrollTop = 0;
    if (!dialog.current.contains(document.activeElement))
      dialog.current.querySelector("button").focus();
  }, [project]);
  return (
    <dialog
      ref={dialog}
      className="show-dialog"
      aria-labelledby="show-title"
      onCancel={close}
      style={palette(project)}
    >
      <div className="show-toolbar">
        <span>
          Project {index + 1} / {total}
        </span>
        <div className="show-controls">
          {total > 1 && (
            <>
              <button aria-label="Previous project" onClick={() => step(-1)}>
                <ChevronLeft />
              </button>
              <button aria-label="Next project" onClick={() => step(1)}>
                <ChevronRight />
              </button>
            </>
          )}
          <button aria-label="Close details" onClick={close}>
            <X />
          </button>
        </div>
      </div>
      <div className="show-detail" key={project.title}>
        <ProjectGallery project={project} />
        <div>
          <div className="show-label">{project.category}</div>
          <h2 id="show-title" aria-live="polite">
            {project.title}
          </h2>
          <p>{project.description}</p>
          <h3>Main features</h3>
          <ul>
            {(
              project.highlights?.map((item) => item.text) ??
              features[project.title]
            ).map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <h3>Technology stack</h3>
          <Stack project={project} />
          <ProjectLinks project={project} />
        </div>
      </div>
    </dialog>
  );
}

function Spotlight({ project, open, reduced }) {
  const reveal = {
    hidden: { opacity: 0, y: reduced ? 0 : 10 },
    visible: { opacity: 1, y: 0 },
  };
  return (
    <>
      <AnimatePresence initial={false}>
        <motion.div
          className="show-scene"
          key={project.title}
          style={palette(project)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.65 }}
        >
          <div className="show-visual">
            <ProjectArt project={project} />
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="show-copy">
        <div className="show-label">
          <span aria-hidden>✦</span> Featured Project
        </div>
        <motion.div
          key={project.title}
          initial={reduced ? false : "hidden"}
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
        >
          <motion.h2 variants={reveal}>{project.title}</motion.h2>
          <motion.div variants={reveal} className="show-category">
            {project.category}
          </motion.div>
          <motion.p variants={reveal}>
            {project.tagline || project.description}
          </motion.p>
          <motion.div variants={reveal}>
            <Stack project={project} />
          </motion.div>
        </motion.div>
        <ProjectLinks project={project} open={open} />
      </div>
    </>
  );
}

function ProjectRail({ items, index, select, playing, reduced }) {
  const rail = useRef(null);
  const progress = useRef(null);
  const timer = useRef(null);
  const current = items[index];
  useEffect(() => {
    const strip = rail.current;
    const card = strip.children[index];
    const left = card.offsetLeft - (strip.clientWidth - card.offsetWidth) / 2;
    const jump =
      Math.abs(strip.scrollLeft - Math.max(0, left)) > strip.clientWidth;
    strip.scrollTo({ left, behavior: reduced || jump ? "instant" : "smooth" });
    timer.current = progress.current.animate(
      [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
      { duration: 7000, fill: "both" },
    );
    timer.current.onfinish = () => select((index + 1) % items.length);
    return () => timer.current.cancel();
  }, [current, index, items.length, reduced, select]);
  useEffect(() => {
    if (playing) timer.current.play();
    else timer.current.pause();
  }, [playing, current, index, items.length, reduced]);
  return (
    <div className="show-rail" ref={rail}>
      {items.map((item, position) => (
        <button
          className="show-card"
          key={item.title}
          aria-pressed={index === position}
          onClick={() => select(position)}
        >
          <span className="show-thumb">
            <ProjectArt project={item} thumbnail />
            {position === index && (
              <span ref={progress} className="show-progress" />
            )}
          </span>
          <span className="show-caption">{item.title}</span>
          <span className="show-meta">
            {item.category}
            <Stack project={item} compact />
          </span>
        </button>
      ))}
    </div>
  );
}

export default function Projects() {
  const reduced = useReducedMotion();
  const section = useRef(null);
  const touch = useRef(null);
  const visible = useInView(section, { amount: 0.15 });
  const [filter, setFilter] = useState("All Projects");
  const [query, setQuery] = useState("");
  const [index, select] = useState(0);
  const [details, setDetails] = useState(false);
  const [paused, setPaused] = useState(!!reduced);
  const [interacting, setInteracting] = useState(false);
  const [touching, setTouching] = useState(false);
  const [focused, setFocused] = useState(false);
  const items = portfolio.filter((project) => matches(project, filter, query));
  const project = items[index];
  const total = items.length;
  const playing =
    visible &&
    !paused &&
    !interacting &&
    !touching &&
    !focused &&
    !details &&
    total > 1;
  useEffect(() => {
    if (reduced) setPaused(true);
  }, [reduced]);
  function step(direction) {
    if (total) select((previous) => (previous + direction + total) % total);
  }
  function navigate(event) {
    if (event.target.tagName === "INPUT" || !total) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      const direction = event.key === "ArrowLeft" ? -1 : 1;
      if (event.target.closest(".show-card")) {
        section.current
          .querySelectorAll(".show-card")
          [(index + direction + total) % total].focus({ preventScroll: true });
      }
      step(direction);
    }
  }
  function swipe(event) {
    if (!touch.current) return;
    const end = event.changedTouches[0];
    const distance = touch.current.clientX - end.clientX;
    if (
      Math.abs(distance) > 45 &&
      Math.abs(distance) > Math.abs(touch.current.clientY - end.clientY)
    )
      step(distance > 0 ? 1 : -1);
    touch.current = null;
  }
  const firstDot = Math.max(0, Math.min(index - 2, total - 5));
  return (
    <section
      id="projects"
      ref={section}
      aria-label="Projects"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={navigate}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setInteracting(true);
      }}
      onPointerLeave={() => setInteracting(false)}
      onTouchStart={() => setTouching(true)}
      onTouchEnd={() => setTouching(false)}
      onTouchCancel={() => setTouching(false)}
      onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false);
      }}
    >
      {!project && (
        <div className="show-stage show-empty" role="status">
          <p>
            No matching projects.{" "}
            <button
              onClick={() => {
                setFilter("All Projects");
                setQuery("");
              }}
            >
              Reset filters
            </button>
          </p>
        </div>
      )}
      {project && (
        <div
          className="show-stage"
          onTouchStart={(event) => {
            touch.current = event.touches[0];
          }}
          onTouchEnd={swipe}
          onTouchCancel={() => {
            touch.current = null;
          }}
        >
          <Spotlight
            project={project}
            reduced={reduced}
            open={() => setDetails(true)}
          />
          {total > 1 && (
            <div className="show-player show-controls">
              <button
                aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                onClick={() => {
                  setPaused(!paused);
                  setInteracting(false);
                  setFocused(false);
                }}
              >
                {paused ? <Play /> : <Pause />}
              </button>
              <div className="show-dots">
                {items.slice(firstDot, firstDot + 5).map((item, offset) => (
                  <button
                    key={item.title}
                    aria-label={`Show ${item.title}`}
                    aria-current={item === project}
                    onClick={() => select(firstDot + offset)}
                  />
                ))}
              </div>
              <span>
                {String(index + 1).padStart(2, "0")} / {total}
              </span>
            </div>
          )}
        </div>
      )}
      <div className="show-browse">
        <div className="show-heading">
          <h3>
            Explore My Projects<b>.</b>
          </h3>
          <label>
            <Search />
            <input
              type="search"
              placeholder="Search projects"
              aria-label="Search projects"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                select(0);
              }}
            />
          </label>
          {total > 1 && (
            <div className="show-controls">
              <button aria-label="Previous project" onClick={() => step(-1)}>
                <ChevronLeft />
              </button>
              <button aria-label="Next project" onClick={() => step(1)}>
                <ChevronRight />
              </button>
            </div>
          )}
        </div>
        <div className="show-filters">
          {Object.keys(filters).map((name) => (
            <button
              key={name}
              aria-pressed={filter === name}
              onClick={() => {
                setFilter(name);
                select(0);
              }}
            >
              {name}
            </button>
          ))}
        </div>
        {project && (
          <ProjectRail
            items={items}
            index={index}
            select={select}
            playing={playing}
            reduced={reduced}
          />
        )}
      </div>
      {details && (
        <ProjectDialog
          project={project}
          total={total}
          index={index}
          step={step}
          close={() => setDetails(false)}
        />
      )}
    </section>
  );
}
