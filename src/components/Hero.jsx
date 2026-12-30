import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { animate, useReducedMotion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { GITHUB_URL, portfolio } from "../data/projects";
import portrait from "../assets/portrait.webp";
import { CTA, Label, Ribbon } from "./Shared";

const sections = ["Home", "About", "Projects", "Services", "Contact"];
const specialties = [
  "React",
  "TypeScript",
  "Node.js",
  "Flutter",
  "MongoDB",
  "UI/UX Design",
  "SaaS Development",
  "Full-Stack Development",
].map((name) => ({ name }));

export function Navigation() {
  const [active, setActive] = useState("Home");
  const [open, setOpen] = useState(false);
  const [sticky, setSticky] = useState(false);
  useEffect(() => {
    const targets = sections.map((name) =>
      document.getElementById(name.toLowerCase()),
    );
    function sync() {
      setSticky(window.scrollY > 35);
      const index = targets.findLastIndex(
        (target) =>
          target.getBoundingClientRect().top <= window.innerHeight * 0.35,
      );
      setActive(
        window.scrollY + innerHeight >=
          document.documentElement.scrollHeight - 2
          ? "Contact"
          : sections[Math.max(index, 0)],
      );
    }
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, []);
  return (
    <header
      className={`${sticky ? "sticky-nav" : ""} ${open ? "menu-open" : ""}`}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setOpen(false);
          event.currentTarget.querySelector("button").focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onClick={(event) => {
        if (event.target.closest("a")) setOpen(false);
      }}
    >
      <a className="brand" href="#home">
        HOUSSAM<b>.</b>
      </a>
      <button
        className="burger"
        aria-label="Toggle navigation"
        aria-expanded={open}
        aria-controls="navigation"
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
      </button>
      <nav id="navigation">
        {sections.map((name) => (
          <a
            key={name}
            aria-current={active === name ? "location" : undefined}
            href={"#" + name.toLowerCase()}
          >
            {name}
          </a>
        ))}
      </nav>
      <CTA href="#contact">Let’s Talk</CTA>
    </header>
  );
}

export default function Hero() {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(portfolio.length);
  useEffect(() => {
    if (reduced) return;
    const animation = animate(0, portfolio.length, {
      duration: 0.95,
      onUpdate: (value) => setCount(Math.round(value)),
    });
    return () => animation.stop();
  }, [reduced]);
  function parallax(event) {
    if (!reduced && event.pointerType === "mouse")
      event.currentTarget.style.setProperty(
        "--shift",
        `${(event.clientX / innerWidth - 0.5) * 16}px`,
      );
  }
  return (
    <section id="home">
      <div className="scene" onPointerMove={parallax}>
        <div className="sky" />
        <div className="name">
          <small>Hi, I am</small>
          <h1 aria-label="Houssam Elarsaoui">
            {["Houssam", "Elarsaoui"].map((word) => (
              <svg key={word} viewBox="0 0 320 178" aria-hidden>
                <text
                  x="0"
                  y="155"
                  textLength="315"
                  lengthAdjust="spacingAndGlyphs"
                >
                  {word}
                </text>
              </svg>
            ))}
          </h1>
        </div>
        <img
          className="portrait"
          alt="Rim-lit silhouette of Houssam Elarsaoui"
          src={portrait}
          width="1086"
          height="1448"
          fetchpriority="high"
        />
        <div className="hero-info wrap">
          <div>
            <Label>Available for opportunities</Label>
            <h2>
              Full-Stack Developer
              <br />& SaaS Builder
            </h2>
            <p>I build web and mobile tools for local businesses.</p>
            <div className="actions">
              <CTA href="#projects" icon={ArrowDown}>
                View My Work
              </CTA>
              <a href="#contact">Let’s Talk ↗</a>
            </div>
          </div>
          <aside>
            <Label>Based in Morocco</Label>
            <div>
              <a href="#projects">
                <strong>{count}</strong> Projects <ArrowUpRight size={17} />
              </a>
              <a href={GITHUB_URL} aria-label="GitHub">
                <FaGithub size={21} />
              </a>
            </div>
          </aside>
        </div>
      </div>
      <Ribbon items={specialties} />
    </section>
  );
}
