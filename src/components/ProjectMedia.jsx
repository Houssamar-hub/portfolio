import { useState } from "react";
import {
  CodeXml,
  Layers,
  ChartSpline,
  Palette,
  ShieldCheck,
} from "lucide-react";
import {
  SiReact,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiFlutter,
  SiDart,
  SiAndroid,
  SiNextdotjs,
  SiVite,
  SiExpo,
  SiSocketdotio,
  SiJest,
  SiJavascript,
  SiRedux,
  SiThreedotjs,
  SiZod,
  SiCloudinary,
  SiGooglegemini,
  SiLeaflet,
  SiAxios,
  SiReactrouter,
  SiJsonwebtokens,
} from "react-icons/si";
import nexoArt from "../assets/projects/nexomanager.jpg";
import sanadArt from "../assets/projects/sanad.jpg";
import nexoraArt from "../assets/projects/nexora.jpg";
import imaraArt from "../assets/projects/imara360.jpg";

const artwork = {
  NexoManager: ["#9972d7", nexoArt],
  "SANAD · Dar Aman": ["#cf775e", sanadArt],
  NEXORA: ["#99bb43", nexoraArt],
  "IMARA 360": ["#cea275", imaraArt],
  ReserverDark: ["#a45e95"],
  "OliveMill Manager": ["#989b30"],
  Kenzna: ["#da7d2e"],
  WarehouseOS: ["#2765cf"],
  "Car Rental Platform": ["#5496b7"],
  "Noura Couture": ["#c4ad92"],
  "Healthcare Pre-Admission": ["#4e9dab"],
  "Expense Tracker API": ["#6685af"],
};

const logos = {
  React: SiReact,
  "React 19": SiReact,
  "React Native": SiReact,
  TypeScript: SiTypescript,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  MongoDB: SiMongodb,
  Tailwind: SiTailwindcss,
  Flutter: SiFlutter,
  Dart: SiDart,
  Android: SiAndroid,
  "Next.js": SiNextdotjs,
  Vite: SiVite,
  Expo: SiExpo,
  "Socket.io": SiSocketdotio,
  Jest: SiJest,
  JavaScript: SiJavascript,
  Redux: SiRedux,
  "Three.js": SiThreedotjs,
  Zod: SiZod,
  Cloudinary: SiCloudinary,
  "Gemini AI": SiGooglegemini,
  Leaflet: SiLeaflet,
  Axios: SiAxios,
  "React Router": SiReactrouter,
  JWT: SiJsonwebtokens,
  MERN: Layers,
  "UI/UX": Palette,
  NextAuth: ShieldCheck,
  Recharts: ChartSpline,
  "Chart.js": ChartSpline,
};

export function palette(project) {
  return {
    "--tint": project.cover?.to ?? artwork[project.title]?.[0] ?? "#ff681f",
    "--shade": project.cover?.from ?? "#160a05",
  };
}

export function Stack({ project, compact = false }) {
  const tech = compact
    ? project.technologies.slice(0, 3)
    : project.technologies;
  return (
    <span className={compact ? "mini-stack" : "show-stack"}>
      {tech.map((name) => {
        const Logo = logos[name] ?? CodeXml;
        return (
          <span key={name} title={name}>
            <Logo aria-hidden />
            {!compact && name}
          </span>
        );
      })}
    </span>
  );
}

export function ProjectArt({ project, thumbnail = false }) {
  const { title, cover, icon: Icon, image } = project;
  if (image)
    return (
      <img
        className="show-image"
        decoding="async"
        loading={thumbnail ? "lazy" : "eager"}
        src={image}
        alt={thumbnail ? "" : `${title} project preview`}
      />
    );
  return (
    <div className="show-cover" style={palette(project)} aria-hidden>
      <div
        className={`show-device ${project.category === "Mobile" ? "handset" : ""}`}
      >
        <Icon />
        <strong>{title}</strong>
        <div>
          {cover.icons.map((Symbol, index) => (
            <Symbol key={index} />
          ))}
        </div>
      </div>
      <small>Concept cover</small>
    </div>
  );
}

export function ProjectGallery({ project }) {
  const [view, setView] = useState(0);
  const alternate = artwork[project.title]?.[1];
  const views = alternate
    ? ["Mockup", "Project artwork"]
    : ["Overview", "Detail"];
  return (
    <div className="show-gallery">
      <div className="show-frame">
        {alternate && view === 1 ? (
          <img src={alternate} alt={`${project.title} artwork`} />
        ) : (
          <div className={view ? "magnified" : ""}>
            <ProjectArt project={project} />
          </div>
        )}
      </div>
      {project.image && (
        <div className="show-views">
          {views.map((label, index) => (
            <button
              key={label}
              aria-pressed={view === index}
              onClick={() => setView(index)}
            >
              <img
                src={index && alternate ? alternate : project.image}
                alt=""
              />
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
