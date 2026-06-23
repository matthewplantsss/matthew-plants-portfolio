import {
  ArrowDown,
  Code2,
  Mail,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      className="hero-section"
      id="top"
    >
      <div className="hero-content">
        <p className="eyebrow">
          Software Developer · Data Analyst
        </p>

        <h1>
          Building practical software and
          <span> data-driven applications.</span>
        </h1>

        <p className="hero-description">
          I create web applications, desktop software,
          analytics tools, ecommerce systems, and
          operational dashboards using modern
          development technologies.
        </p>

        <div className="hero-actions">
          <a
            className="primary-button"
            href="#projects"
          >
            View my projects
            <ArrowDown size={18} />
          </a>

          <a
            className="secondary-button"
            href="https://github.com/matthewplantsss"
            target="_blank"
            rel="noreferrer"
          >
            <Code2 size={18} />
            View GitHub
          </a>
        </div>

        <a
          className="hero-email"
          href="mailto:matthewplants96@gmail.com"
        >
          <Mail size={17} />
          matthewplants96@gmail.com
        </a>
      </div>

      <div className="hero-visual">
        <div className="code-window">
          <div className="code-window-header">
            <span />
            <span />
            <span />
          </div>

          <pre>
{`const developer = {
  name: "Matthew Plants",
  focus: [
    "Software Development",
    "Data Analytics",
    "Business Solutions"
  ],
  tools: [
    "React",
    "Node.js",
    "Python",
    "SQL",
    "Docker"
  ],
  status: "Building"
};`}
          </pre>
        </div>
      </div>
    </section>
  );
}
