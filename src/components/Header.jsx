import {
  Code2,
  Mail,
} from "lucide-react";

export default function Header() {
  return (
    <header className="site-header">
      <a
        className="header-brand"
        href="#top"
      >
        <span className="header-logo">
          <Code2 size={21} />
        </span>

        <span>Matthew Plants</span>
      </a>

      <nav className="header-navigation">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>

      <div className="header-actions">
        <a
          href="https://github.com/matthewplantsss"
          target="_blank"
          rel="noreferrer"
          aria-label="Matthew Plants on GitHub"
        >
          <Code2 size={19} />
        </a>

        <a
          href="mailto:matthewplants96@gmail.com"
          aria-label="Email Matthew Plants"
        >
          <Mail size={19} />
        </a>
      </div>
    </header>
  );
}
