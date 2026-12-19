import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { projects } from "../projects";
import ProjectGallery from "./ProjectGallery";
import RevealText from "./RevealText";

export function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: ReactNode;
}) {
  return (
    <div className="section-label mono" data-reveal>
      <span>
        {number} / {children}
      </span>
      <span className="section-rule" />
    </div>
  );
}

export default function Work({ selected, onSelect, navigationRequest }: {
  selected: number;
  onSelect: (index: number) => void;
  navigationRequest: number;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  useEffect(() => setMobileOpen(false), [navigationRequest]);

  function chooseProject(index: number) {
    onSelect(index);
    if (window.matchMedia("(max-width: 650px)").matches) {
      setMobileOpen(false);
      mobileToggle.current?.focus({ preventScroll: true });
    }
  }

  function onTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let next: number;
    switch (event.key) {
      case "ArrowDown":
        next = (index + 1) % projects.length;
        break;
      case "ArrowUp":
        next = (index - 1 + projects.length) % projects.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = projects.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    onSelect(next);
    tabs.current[next]?.focus({ preventScroll: true });
    tabs.current[next]?.scrollIntoView({
      block: "nearest",
      behavior: "instant",
    });
  }

  return (
    <section
      className="work-section section"
      id="work"
      aria-labelledby="work-heading"
    >
      <SectionLabel number="01">Selected work</SectionLabel>
      <div className="work-heading-row">
        <h2 id="work-heading" data-reveal="heading">
          <RevealText>A few things I’ve built.</RevealText>
        </h2>
        <span className="mono work-total" data-reveal>
          {projects.length} projects
        </span>
      </div>
      <div className="work-browser" data-reveal>
        <div
          className={`project-navigation${mobileOpen ? " is-expanded" : ""}`}
        >
          <button
            ref={mobileToggle}
            type="button"
            className="project-mobile-toggle"
            aria-expanded={mobileOpen}
            aria-controls="project-index"
            aria-label={`Choose project. Current project: ${projects[selected].title}${projects[selected].status ? `. ${projects[selected].status}` : ""}`}
            onClick={() => setMobileOpen((open) => !open)}
          >
            <span className="mono">
              {String(selected + 1).padStart(2, "0")}
            </span>
            <span>
              {projects[selected].title}
              {projects[selected].status && (
                <span className="project-tab-status mono">{projects[selected].status}</span>
              )}
            </span>
            <ChevronDown size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <ol
            id="project-index"
            className="project-index"
            role="tablist"
            aria-label="Projects"
            aria-orientation="vertical"
          >
            {projects.map((project, index) => (
              <li key={project.id} role="presentation">
                <button
                  ref={(element) => {
                    tabs.current[index] = element;
                  }}
                  className="project-tab"
                  type="button"
                  role="tab"
                  id={`project-tab-${project.id}`}
                  aria-controls={`project-panel-${project.id}`}
                  aria-selected={selected === index}
                  tabIndex={selected === index ? 0 : -1}
                  onClick={() => chooseProject(index)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                >
                  <span className="mono project-tab-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="project-tab-title">
                    {project.title}
                    {project.status && (
                      <span className="project-tab-status mono">{project.status}</span>
                    )}
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="project-tab-arrow"
                    size={19}
                    strokeWidth={1.5}
                  />
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="project-panels">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="project-panel"
              role="tabpanel"
              id={`project-panel-${project.id}`}
              aria-labelledby={`project-tab-${project.id}`}
              hidden={selected !== index}
              tabIndex={0}
            >
              {selected === index && (
                <article className="project-panel-content">
                  <ProjectGallery project={project} />
                  <div className="project-summary">
                    <div className="project-summary-meta mono">
                      <span>
                        {project.category}
                        {project.status && <span className="project-status"> · {project.status}</span>}
                      </span>
                      <span className="project-counter">
                        {String(index + 1).padStart(2, "0")} / {projects.length}
                      </span>
                    </div>
                    <h3>{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    {project.technologies.length > 0 && (
                      <p className="project-stack mono">
                        {project.technologies.join(" / ")}
                      </p>
                    )}
                  </div>
                </article>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
