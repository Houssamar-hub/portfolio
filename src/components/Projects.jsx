import { useState, useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowLeft, ArrowRight, X, Search } from "lucide-react";
import { portfolio, categories } from "../data/projects";
import { Label, Reveal } from "./Shared";
import TiltCard from "./TiltCard";

const features = {
  NEXORA: ["Offline sales", "Inventory & stock alerts", "Business insights"],
  "IMARA 360": [
    "Project planning",
    "Budgets & site documents",
    "Live collaboration",
  ],
  ReserverDark: [
    "Listings & bookings",
    "Real-time chat",
    "Multilingual AI assistant",
  ],
  "OliveMill Manager": [
    "Arabic RTL interface",
    "Intake & production",
    "Invoicing & statistics",
  ],
  Kenzna: ["Product catalog & cart", "Orders & invoices", "Admin dashboard"],
  WarehouseOS: ["Inventory tracking", "Stock movements", "Order management"],
  "Car Rental Platform": [
    "Interactive maps",
    "Booking calendar",
    "Google OAuth",
  ],
  "Noura Couture": ["Live updates", "Cloudinary media", "Online shopping"],
  "Café Manager": [
    "Drag-and-drop orders",
    "Calendar & analytics",
    "Claude assistant",
  ],
  "CrowdFund Manager": [
    "Campaigns & contributions",
    "Roles",
    "Dashboard charts",
  ],
  "Location Sharck": ["Media uploads", "Statistics dashboards"],
  "Smart Invoice": ["Invoice tracking", "Authentication & validation"],
  "ARSAM Manager": ["Business dashboard", "Secure authentication"],
  "Library Management": ["Book & member records", "Loans", "Validated forms"],
  "SmartAgri Twin AI": ["Digital twin", "Gemini farm analysis"],
  TruckTracker: ["Delivery tracking", "Tab & stack navigation"],
  LogiView: ["Logistics viewer", "Mobile & web support"],
  "Rental Dashboard": ["Booking calendar", "Charts", "Global state"],
  "Easy Shop": ["Online storefront"],
  "Auction Game": ["Interactive auctions", "Confetti effects"],
  AniVerse: ["Anime discovery", "Mock REST API"],
  FilmVault: ["Film browsing", "Saved favorites"],
  "Game API": ["Game discovery", "Public API integration"],
  "Healthcare Pre-Admission": ["Patient workflows", "Interactive dashboards"],
  "SubLedger API": [
    "Subscription ledger",
    "Authentication",
    "Validation & tests",
  ],
  "Expense Tracker API": ["Expense tracking", "Transaction validation"],
  "Mini Digital Wallet": ["Balance management", "Transfers"],
};

const studios = {
  ReserverDark: "#ce9066",
  "OliveMill Manager": "#97a055",
  Kenzna: "#e59d5a",
  WarehouseOS: "#7496c2",
  "Car Rental Platform": "#849daa",
  "Noura Couture": "#c4ad92",
  "Healthcare Pre-Admission": "#96c5cd",
  "Expense Tracker API": "#a5b4d0",
};
function Preview({ project }) {
  const { image, title, cover, icon: Icon, category } = project;
  if (image)
    return (
      <div
        className={studios[title] ? "preview studio" : "preview"}
        style={{ "--studio": studios[title] }}
      >
        <img src={image} loading="lazy" alt={`${title} project artwork`} />
      </div>
    );
  return (
    <div
      className="preview concept"
      style={{ "--from": cover.from, "--to": cover.to }}
      aria-hidden
    >
      <div className={category === "Mobile" ? "device phone" : "device"}>
        <Icon />
        <strong>{title}</strong>
        <div>
          {cover.icons.map((Symbol) => (
            <Symbol key={Symbol.displayName} />
          ))}
        </div>
      </div>
      <small>Concept cover</small>
    </div>
  );
}
function Tags({ project }) {
  return (
    <ul className="tags">
      {project.technologies.map((tech) => (
        <li key={tech}>{tech}</li>
      ))}
    </ul>
  );
}
function Links({ project }) {
  return (
    <div className="actions project-links">
      <a href={project.githubLink} target="_blank" rel="noreferrer">
        GitHub ↗
      </a>
      {project.liveLink && (
        <a href={project.liveLink} target="_blank" rel="noreferrer">
          Live demo ↗
        </a>
      )}
    </div>
  );
}

function ProjectModal({ items, selected, onChange, onClose }) {
  const dialog = useRef(null);
  const project = items[selected];
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);
  function step(direction) {
    dialog.current.scrollTop = 0;
    onChange((selected + direction + items.length) % items.length);
  }
  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === dialog.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
    >
      <div className="dialog-inner">
        <button className="close" aria-label="Close project" onClick={onClose}>
          <X />
        </button>
        <div key={project.title} className="detail">
          <Preview project={project} />
          <div className="detail-body">
            <Label>{project.category}</Label>
            <h2 id="project-title" aria-live="polite">
              {project.title}
            </h2>
            <p>{project.description}</p>
            <ul className="features">
              {(
                project.highlights?.map((item) => item.text) ??
                features[project.title]
              ).map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <Tags project={project} />
            <Links project={project} />
          </div>
        </div>
        {items.length > 1 && (
          <div className="pager">
            <button onClick={() => step(-1)}>
              <ArrowLeft /> Previous
            </button>
            {selected + 1} / {items.length}
            <button onClick={() => step(1)}>
              Next <ArrowRight />
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}

export default function Projects() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState(null);
  const reduced = useReducedMotion();
  const results = portfolio.filter(
    (project) =>
      (category === "All" || category === project.category) &&
      [project.title, project.description, ...project.technologies]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const browsing = expanded || category !== "All" || !!query.trim();
  const visible = browsing ? results : results.slice(0, 8);
  function reset() {
    setExpanded(false);
    setQuery("");
    setCategory("All");
  }
  return (
    <section className="wrap" id="projects">
      <div className="work-heading">
        <div>
          <Label>Projects I’ve Built</Label>
          <h2>
            Selected Work<b>.</b>
          </h2>
        </div>
        <label className="search">
          <Search size={18} />
          <input
            type="search"
            aria-label="Search projects"
            placeholder="Search projects"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </div>
      <div className="filters">
        {categories.map((name) => (
          <button
            key={name}
            aria-pressed={category === name}
            onClick={() => setCategory(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <span className="sr-only" role="status">
        {visible.length} projects shown
      </span>
      <div className="gallery">
        {visible.map((project, index) => (
          <Reveal key={project.title} delay={(index % 2) * 0.08}>
            <motion.article layout={!reduced ? "position" : false}>
              <button
                className="project"
                onClick={() => setSelected(index)}
                aria-label={`View ${project.title}`}
              >
                <TiltCard intensity={reduced ? 0 : 3} className="rounded-2xl">
                  <Preview project={project} />
                </TiltCard>
                <span className="project-title">
                  {project.title}
                  <ArrowUpRight aria-hidden />
                </span>
              </button>
              <p>{project.tagline || project.description.split(/ — |: /)[0]}</p>
              <Tags project={project} />
              <Links project={project} />
            </motion.article>
          </Reveal>
        ))}
      </div>
      {!visible.length && (
        <p>No matching projects. Try another title or technology.</p>
      )}
      <button
        className="all"
        onClick={() => {
          if (browsing) {
            reset();
            document.getElementById("projects").scrollIntoView();
          } else setExpanded(true);
        }}
      >
        {browsing
          ? "← Back to selected work"
          : `View All ${portfolio.length} Projects ↘`}
      </button>
      {selected !== null && (
        <ProjectModal
          items={results}
          selected={selected}
          onChange={setSelected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}
