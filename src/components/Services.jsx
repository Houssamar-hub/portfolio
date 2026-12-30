import { Component, lazy, Suspense, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  Cloud,
  CodeXml,
  Database,
  PenTool,
  Smartphone,
} from "lucide-react";
import { CTA, Label } from "./Shared";
import "./Services.css";

const Signpost = lazy(async () => {
  const context = document.createElement("canvas").getContext("webgl2");
  if (!context) return { default: () => null };
  context.getExtension("WEBGL_lose_context")?.loseContext();
  return import("./Signpost");
});
const services = [
  {
    name: "Web Development",
    icon: CodeXml,
    angle: -5,
    description:
      "I build responsive websites and full-stack web applications, from the first page to the signed-in dashboard.",
    tools: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    name: "Mobile Development",
    icon: Smartphone,
    angle: 3,
    description:
      "I build cross-platform mobile apps for iOS and Android, including tools that work offline.",
    tools: ["Flutter", "Dart", "React Native"],
  },
  {
    name: "SaaS Development",
    icon: Cloud,
    angle: -3,
    description:
      "I build scalable SaaS platforms, dashboards and management systems with team workspaces, permissions and reporting.",
    tools: ["React", "Node.js", "MongoDB"],
  },
  {
    name: "Backend & APIs",
    icon: Database,
    angle: 4,
    description:
      "I design databases and build REST APIs, authentication flows and server-side applications.",
    tools: ["Node.js", "Express", "MongoDB", "MySQL", "PHP", "Python"],
  },
  {
    name: "Graphic Design",
    icon: PenTool,
    angle: -4,
    description:
      "I create visual identities and digital content, from professional photo editing to original campaign artwork.",
    tools: ["Adobe Photoshop"],
  },
];

class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function ServicePost({ selected, choose, reduced }) {
  const stage = useRef(null);
  const buttons = useRef([]);
  const pointer = useRef([0, 0]);
  const [hover, setHover] = useState(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const nearby = useInView(stage, { margin: "450px", once: true });
  const visible = useInView(stage);
  function fail() {
    setFailed(true);
    setReady(false);
    buttons.current.forEach((button) =>
      button?.style.removeProperty("transform"),
    );
  }
  function follow(event) {
    if (reduced || event.pointerType !== "mouse") return;
    const bounds = stage.current.getBoundingClientRect();
    pointer.current = [
      (event.clientX - bounds.left) / bounds.width - 0.5,
      (event.clientY - bounds.top) / bounds.height - 0.5,
    ];
  }
  return (
    <div
      ref={stage}
      className="service-post"
      data-rendered={ready}
      onPointerMove={follow}
      onPointerLeave={() => {
        pointer.current = [0, 0];
        setHover(null);
      }}
    >
      {nearby && !failed && (
        <SceneBoundary onFailure={fail}>
          <Suspense fallback={null}>
            <Signpost
              {...{
                services,
                buttons,
                selected,
                hover,
                pointer,
                visible,
                reduced,
                setReady,
                fail,
              }}
            />
          </Suspense>
        </SceneBoundary>
      )}
      {services.map(({ name, icon: Icon, angle }, index) => (
        <button
          key={name}
          ref={(node) => {
            buttons.current[index] = node;
          }}
          type="button"
          className="service-board"
          style={{ "--row": index, "--angle": `${angle}deg` }}
          data-left={index % 2 === 1}
          aria-pressed={selected === index}
          aria-controls="service-copy"
          onMouseEnter={() => setHover(index)}
          onMouseLeave={() => setHover(null)}
          onFocus={() => setHover(index)}
          onBlur={() => setHover(null)}
          onClick={() => choose(selected === index ? null : index)}
        >
          <span className="service-lettering">
            <small>0{index + 1}</small>
            <Icon aria-hidden strokeWidth={1.65} />
            <span>{name}</span>
          </span>
        </button>
      ))}
    </div>
  );
}

function Trails() {
  return (
    <svg
      className="service-trails"
      viewBox="0 0 200 260"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      aria-hidden
    >
      <path
        strokeDasharray="6 7"
        d="M10 80C88 82 62 5 112 14S121 93 85 67Q58 44 188 42M24 237Q119 264 109 198C101 139 44 183 89 208Q124 225 184 165"
      />
      <path d="m170 30 20 12-18 13m-9 110 23-2-4 22" />
    </svg>
  );
}

export default function Services() {
  const [selected, choose] = useState(null);
  const service = services[selected];
  const reduced = useReducedMotion();
  const transition = { duration: reduced ? 0 : 0.42, ease: [0.2, 0.7, 0.3, 1] };
  return (
    <section
      id="services"
      aria-label="Services"
      onKeyDown={(event) => {
        if (event.key === "Escape") choose(null);
      }}
    >
      <div className="wrap service-layout">
        <div className="service-content">
          <div className="service-intro">
            <Label>MY SERVICES</Label>
            <h2 hidden={!!service}>
              Smart
              <br />
              <b>Solutions.</b>
              <br />
              Real <b>Impact.</b>
            </h2>
            {service && (
              <motion.h2
                className="service-name"
                key={selected}
                initial={{ opacity: 0, y: reduced ? 0 : 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={transition}
              >
                {service.name.split(" ")[0]}
                <br />
                <b>{service.name.substring(service.name.indexOf(" ") + 1)}</b>
              </motion.h2>
            )}
          </div>
          <div id="service-copy" aria-live="polite" aria-atomic="true">
            <motion.div
              key={selected ?? "overview"}
              initial={{ opacity: 0, y: reduced ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={transition}
            >
              {service && <h3>{service.name}</h3>}
              <p>
                {service?.description ??
                  "I design and build websites, mobile apps and software that help businesses manage their day-to-day work."}
              </p>
              {service && (
                <ul>
                  {service.tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              )}
              <CTA href="#contact">
                {service ? "Let's Work Together" : "Start a Project"}
              </CTA>
              {service && (
                <button
                  type="button"
                  className="service-back"
                  onClick={() => choose(null)}
                >
                  <ArrowLeft size={16} /> All services
                </button>
              )}
            </motion.div>
          </div>
        </div>
        <ServicePost {...{ selected, choose, reduced }} />
        {!service && <Trails />}
      </div>
    </section>
  );
}
