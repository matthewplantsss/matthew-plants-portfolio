import {
  BarChart3,
  Code2,
  Lightbulb,
  Rocket,
} from "lucide-react";

const strengths = [
  {
    icon: Code2,
    value: "6+",
    label: "Portfolio Applications",
  },
  {
    icon: BarChart3,
    value: "Full Stack",
    label: "Frontend, Backend, and Data",
  },
  {
    icon: Rocket,
    value: "Idea to Launch",
    label: "Complete Project Development",
  },
];

export default function About() {
  return (
    <section
      className="section about-section"
      id="about"
    >
      <div className="about-layout">
        <div className="about-copy">
          <p className="eyebrow">
            About me
          </p>

          <h2>
            I turn ideas into software that feels
            useful, polished, and ready to grow.
          </h2>

          <p className="about-lead">
            I am a software developer and data-focused
            problem solver who enjoys building
            applications that connect technology with
            real business needs.
          </p>

          <p>
            My projects span predictive analytics,
            ecommerce, desktop applications, real-time
            messaging, smart dashboards, and cloud
            monitoring. I focus on creating clear user
            experiences while also understanding the
            systems, databases, and logic working behind
            the interface.
          </p>

          <p>
            With a background in business, customer
            service, sales, and doctoral-level management
            studies, I approach development from both a
            technical and practical perspective. I do not
            just ask whether an application works—I ask
            whether it solves the right problem.
          </p>

          <div className="about-quote">
            <Lightbulb size={22} />

            <span>
              My goal is to build technology that makes
              information easier to understand, decisions
              easier to make, and everyday work easier to
              complete.
            </span>
          </div>
        </div>

        <div className="about-stats">
          {strengths.map((strength) => {
            const Icon = strength.icon;

            return (
              <article
                className="about-stat-card"
                key={strength.label}
              >
                <div className="about-stat-icon">
                  <Icon size={24} />
                </div>

                <strong>{strength.value}</strong>

                <span>{strength.label}</span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
