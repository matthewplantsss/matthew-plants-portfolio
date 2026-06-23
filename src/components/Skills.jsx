import {
  Box,
  Cloud,
  Code2,
  Database,
  MonitorCog,
  Server,
} from "lucide-react";

import { skills } from "../data/projects.js";

const skillGroups = [
  {
    title: "Frontend",
    icon: Code2,
    skills: [
      "JavaScript",
      "React",
      "Responsive Design",
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      "Node.js",
      "Express",
      "Socket.IO",
    ],
  },
  {
    title: "Data",
    icon: Database,
    skills: [
      "Python",
      "SQL",
      "SQLite",
      "PostgreSQL",
    ],
  },
  {
    title: "Desktop",
    icon: MonitorCog,
    skills: [
      "Electron",
      "macOS Applications",
    ],
  },
  {
    title: "DevOps",
    icon: Cloud,
    skills: [
      "Docker",
      "Prometheus",
      "Grafana",
    ],
  },
  {
    title: "Workflow",
    icon: Box,
    skills: [
      "Git",
      "GitHub",
      "Vite",
    ],
  },
];

export default function Skills() {
  return (
    <section
      className="section skills-section"
      id="skills"
    >
      <div className="section-heading">
        <span>Technology stack</span>

        <h2>Tools and technologies</h2>

        <p>
          Technologies used across my application,
          analytics, database, infrastructure, and
          desktop development projects.
        </p>
      </div>

      <div className="skill-groups">
        {skillGroups.map((group) => {
          const Icon = group.icon;

          return (
            <article
              className="skill-group"
              key={group.title}
            >
              <div className="skill-group-title">
                <Icon size={21} />
                <h3>{group.title}</h3>
              </div>

              <div className="skill-group-list">
                {group.skills.map((skill) => (
                  <span key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      <div className="all-skills">
        {skills.map((skill) => (
          <span key={skill}>
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
