import { MotionConfig } from "framer-motion";
import { Plus } from "lucide-react";
import Hero, { Navigation } from "./components/Hero";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { Label, Reveal, Ribbon } from "./components/Shared";
import { skills } from "./components/Skills";
import { experience } from "./components/Experience";
import { GITHUB_URL } from "./data/projects";

const services = [
  [
    "Full-Stack Web Development",
    "I build React and Next.js applications with authentication, data storage and real-time updates.",
  ],
  [
    "Mobile App Development",
    "I use Flutter and React Native with Expo to build cross-platform apps, including offline-first tools.",
  ],
  [
    "SaaS Development",
    "I design multi-tenant workspaces with role-based access, reporting and billing workflows.",
  ],
  [
    "Backend & API Development",
    "I build REST APIs with Node.js, Express, MongoDB and SQL, with validation and tests.",
  ],
  [
    "UI/UX Implementation",
    "I translate designs into responsive interfaces, from Photoshop assets to accessible components and motion.",
  ],
];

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

function Services() {
  return (
    <section className="wrap block-section" id="services">
      <Label>Services</Label>
      {services.map(([title, description], index) => (
        <Reveal key={title}>
          <details>
            <summary>
              <small>0{index + 1}</small>
              <h3>{title}</h3>
              <Plus aria-hidden />
            </summary>
            <p>{description}</p>
          </details>
        </Reveal>
      ))}
      <div className="split journey" id="experience">
        <Label>Experience & Education</Label>
        <div>
          {experience.map((item) => (
            <Reveal key={item.title} className="entry">
              <small>
                {item.date} · {item.company}
              </small>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              {item.skills && (
                <ul className="tags">
                  {item.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              )}
            </Reveal>
          ))}
        </div>
      </div>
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
      </main>
      <Contact />
    </MotionConfig>
  );
}
