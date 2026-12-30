import portrait from "../assets/portrait.webp";
import react from "../assets/orbit/react.svg";
import typescript from "../assets/orbit/typescript.svg";
import node from "../assets/orbit/nodejs.svg";
import flutter from "../assets/orbit/flutter.svg";
import mongo from "../assets/orbit/mongodb.svg";
import javascript from "../assets/orbit/javascript.svg";
import tailwind from "../assets/orbit/tailwindcss.svg";
import git from "../assets/orbit/git.svg";
import redux from "../assets/orbit/redux.svg";
import photoshop from "../assets/orbit/photoshop.svg";
import "./SkillsOrbit.css";

const icons = [react, typescript, node, flutter, mongo, javascript, tailwind, git, redux, photoshop];

export default function SkillsOrbit() {
  return (
    <div className="skills-orbit">
      <img
        className="portrait"
        alt="Rim-lit silhouette of Houssam Elarsaoui"
        src={portrait}
        width="1086"
        height="1448"
        fetchpriority="high"
      />
      {icons.map((icon, index) => (
        <span
          key={icon}
          className="orbit-tile"
          aria-hidden="true"
          style={{ "--offset": `${index / icons.length}turn` }}
        >
          <img src={icon} alt="" />
        </span>
      ))}
    </div>
  );
}
