import { MotionConfig } from "framer-motion";
import Services from "./components/Services";
import Hero, { Navigation } from "./components/Hero";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { Label, Reveal, Ribbon } from "./components/Shared";
import { skills } from "./components/Skills";
import Experience from "./components/Experience";
import { GITHUB_URL } from "./data/projects";

function About() {
  return (
    <section className="wrap block-section" id="about">
      <div className="split">
        <Label>About Me</Label>
        <Reveal>
          <h2>
            I’m Houssam, a full-stack developer based in <b>Morocco.</b> I build
            tools for learning centers, local shops and communities.
          </h2>
          <p>
            I work across the stack, from mobile interfaces in Flutter and React
            Native to APIs built with TypeScript, Node.js and MongoDB. My work
            also includes ERP systems, e-commerce and AI assistants using
            Gemini, Claude and voice.
          </p>
          <div className="actions">
            <a href={GITHUB_URL}>GitHub ↗</a>
            <a href="#contact">Contact ↘</a>
          </div>
        </Reveal>
      </div>
      <Ribbon items={skills} logos />
    </section>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Projects />
        <Services />
        <div className="wrap pb-[clamp(85px,10vw,180px)]">
          <Experience />
        </div>
      </main>
      <Contact />
    </MotionConfig>
  );
}
