import portrait from "../assets/portrait.webp";
import react from "../assets/orbit/react.svg";
import typescript from "../assets/orbit/typescript.svg";
import node from "../assets/orbit/nodejs.svg";
import flutter from "../assets/orbit/flutter.svg";
import mongo from "../assets/orbit/mongodb.svg";
import javascript from "../assets/orbit/javascript.svg";
import tailwind from "../assets/orbit/tailwindcss.svg";
import git from "../assets/orbit/git.svg";
import next from "../assets/orbit/nextjs.svg";
import python from "../assets/orbit/python.svg";
import mysql from "../assets/orbit/mysql.svg";
import php from "../assets/orbit/php.svg";
import photoshop from "../assets/orbit/photoshop.svg";
import "./SkillsOrbit.css";

const technologies = [
  ["JavaScript", javascript],
  ["TypeScript", typescript],
  ["React.js", react],
  ["Next.js", next],
  ["Node.js", node],
  ["Python", python],
  ["MongoDB", mongo],
  ["MySQL", mysql],
  ["PHP", php],
  ["Flutter", flutter],
  ["Tailwind CSS", tailwind],
  ["Git", git],
  ["Adobe Photoshop", photoshop],
];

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
      {technologies.map(([name, logo], index) => (
        <span
          key={name}
          className="orbit-tile"
          data-name={name}
          style={{ "--offset": `${index / technologies.length}turn` }}
        >
          <span className="orbit-glass">
            <img src={logo} alt={name} draggable="false" />
          </span>
        </span>
      ))}
    </div>
  );
}
