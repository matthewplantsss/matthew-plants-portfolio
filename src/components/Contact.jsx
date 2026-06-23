import {
  ArrowUpRight,
  Code2,
  Mail,
} from "lucide-react";

export default function Contact() {
  return (
    <section
      className="section contact-section"
      id="contact"
    >
      <div className="contact-card">
        <div>
          <p className="eyebrow">
            Contact
          </p>

          <h2>
            Let’s build something useful.
          </h2>

          <p>
            I am interested in software development,
            data analysis, business analysis, and
            technology-focused opportunities.
          </p>
        </div>

        <div className="contact-actions">
          <a
            className="primary-button"
            href="mailto:matthewplants96@gmail.com"
          >
            <Mail size={18} />
            Send an email
          </a>

          <a
            className="secondary-button"
            href="https://github.com/matthewplantsss"
            target="_blank"
            rel="noreferrer"
          >
            <Code2 size={18} />
            GitHub profile
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
