import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Code2,
} from "lucide-react";

export default function ProjectCard({
  project,
}) {
  const [activeImageIndex, setActiveImageIndex] =
    useState(0);

  const images = project.images || [];

  function showPreviousImage() {
    setActiveImageIndex((currentIndex) =>
      currentIndex === 0
        ? images.length - 1
        : currentIndex - 1
    );
  }

  function showNextImage() {
    setActiveImageIndex((currentIndex) =>
      currentIndex === images.length - 1
        ? 0
        : currentIndex + 1
    );
  }

  return (
    <article className="project-card">
      <div className="project-gallery">
        <img
          src={images[activeImageIndex]}
          alt={`${project.title} screenshot ${
            activeImageIndex + 1
          }`}
          className="project-image"
        />

        <span className="project-category">
          {project.category}
        </span>

        {images.length > 1 ? (
          <>
            <button
              type="button"
              className="gallery-button gallery-previous"
              onClick={showPreviousImage}
              aria-label={`Show previous ${project.title} screenshot`}
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              className="gallery-button gallery-next"
              onClick={showNextImage}
              aria-label={`Show next ${project.title} screenshot`}
            >
              <ChevronRight size={20} />
            </button>

            <div className="gallery-counter">
              {activeImageIndex + 1} /{" "}
              {images.length}
            </div>
          </>
        ) : null}
      </div>

      <div className="project-card-content">
        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <ul className="project-highlights">
          {project.highlights.map(
            (highlight) => (
              <li key={highlight}>
                {highlight}
              </li>
            )
          )}
        </ul>

        <div className="technology-list">
          {project.technologies.map(
            (technology) => (
              <span key={technology}>
                {technology}
              </span>
            )
          )}
        </div>

        <div className="project-actions">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
          >
            <Code2 size={18} />
            GitHub
          </a>

          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={18} />
              Live Demo
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
