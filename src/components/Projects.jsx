import ProjectCard from "./ProjectCard.jsx";
import { projects } from "../data/projects.js";

export default function Projects() {
  return (
    <section
      className="section projects-section"
      id="projects"
    >
      <div className="section-heading">
        <span>Selected work</span>

        <h2>Projects and Applications</h2>

        <p>
          A collection of software, analytics,
          ecommerce, monitoring, and desktop
          applications built across multiple
          technologies.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </div>
    </section>
  );
}
