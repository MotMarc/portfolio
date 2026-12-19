import Icon from "./Icon";
import OrbitalSphere from "./OrbitalSphere";
import { profile } from "../content";
import type { OpenProject } from "../hooks/useProjectNavigation";

export default function Hero({ selectedProject, onOpenProject }: {
  selectedProject: number;
  onOpenProject: OpenProject;
}) {
  return (
    <section className="hero identity-hero" aria-labelledby="hero-heading">
      <div className="hero-sticky-stage">
        <div className="identity-layout">
          <div className="identity-copy">
            <h1 id="hero-heading">
              <span className="name-line">
                <span>Marc-Adrian</span>
              </span>
              <span className="name-line name-surname">
                <span>
                  Mot<span className="name-period">.</span>
                </span>
              </span>
            </h1>
            <div className="identity-title hero-enter">
              <p className="professional-title">Software Engineer</p>
              <p className="professional-focus">
                AI & Automation <span>·</span> Cybersecurity
              </p>
            </div>
            <p className="identity-description hero-enter">
              MSci Computer Science at King’s College London. Building thoughtful
              software with a practical, commercial perspective.
            </p>
            <p className="identity-availability hero-enter">
              <span aria-hidden="true" />
              Graduate & junior opportunities{" "}
              <span className="availability-separator">·</span>{" "}
              <span className="availability-date">Summer 2027</span>
            </p>
            <div className="identity-actions hero-enter">
              <a
                href={profile.cv}
                className="button button-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                View CV <Icon name="arrow" />
              </a>
              <a href="#contact" className="work-link">
                Get in touch <Icon name="arrow" />
              </a>
            </div>
          </div>
          <OrbitalSphere selectedProject={selectedProject} onOpenProject={onOpenProject} />
        </div>
        <dl className="identity-details hero-enter">
          <div>
            <dt className="mono">Based in</dt>
            <dd>London, UK</dd>
          </div>
          <div>
            <dt className="mono">Education</dt>
            <dd>King’s College London</dd>
          </div>
          <div>
            <dt className="mono">Expected graduation</dt>
            <dd>June 2027</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
