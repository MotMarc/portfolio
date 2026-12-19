import { useEffect, useLayoutEffect, useState } from "react";
import type { CSSProperties } from "react";
import { skillCategories } from "../skills";
import { SectionLabel } from "./Work";
import SkillSymbol from "./SkillSymbol";
import RevealText from "./RevealText";

export default function Skills() {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  useEffect(() => {
    const dismissOutside = (event: PointerEvent) => {
      if (
        !(event.target instanceof Element) ||
        !event.target.closest(".skill-item")
      )
        setActiveSkill(null);
    };
    const dismissOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveSkill(null);
    };
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, []);

  useLayoutEffect(() => {
    if (!activeSkill) return;
    const tooltip = document.getElementById(`${activeSkill}-tooltip`);
    if (!tooltip) return;
    const position = () => {
      const anchor = tooltip.parentElement?.getBoundingClientRect();
      if (!anchor) return;
      const width = tooltip.getBoundingClientRect().width;
      const centered = anchor.left + (anchor.width - width) / 2;
      const left = Math.max(
        16,
        Math.min(centered, document.documentElement.clientWidth - width - 16),
      );
      tooltip.style.left = `${left - anchor.left}px`;
    };
    position();
    window.addEventListener("resize", position);
    return () => window.removeEventListener("resize", position);
  }, [activeSkill]);

  return (
    <section
      className="skills-section section"
      id="skills"
      aria-labelledby="skills-heading"
    >
      <SectionLabel number="04">Skills & knowledge</SectionLabel>
      <div className="skills-layout">
        <div className="skills-intro">
          <h2 id="skills-heading" data-reveal="heading">
            <RevealText>Technology</RevealText>
            <RevealText className="serif-accent" offset={1}>
              & business.
            </RevealText>
          </h2>
          <span className="skills-anchor" aria-hidden="true" />
        </div>
        <div className="skill-categories">
          {skillCategories.map((category) => (
            <div className="skill-category" key={category.id} data-reveal>
              <h3 className="skill-category-name">{category.label}</h3>
              <ul className="skill-list" aria-label={category.label}>
                {category.skills.map((skill, index) => {
                  const id = `${category.id}-${skill.slug}`;
                  const active = activeSkill === id;
                  return (
                    <li
                      className="skill-item"
                      key={id}
                      style={{ "--item-index": index } as CSSProperties}
                      onPointerEnter={(event) => {
                        if (event.pointerType !== "touch") setActiveSkill(id);
                      }}
                      onPointerLeave={(event) => {
                        if (
                          event.pointerType !== "touch" &&
                          !event.currentTarget.contains(document.activeElement)
                        ) {
                          setActiveSkill((current) =>
                            current === id ? null : current,
                          );
                        }
                      }}
                    >
                      <button
                        type="button"
                        className={`skill-logo ${active ? "is-active" : ""}`}
                        aria-label={skill.name}
                        aria-describedby={active ? `${id}-tooltip` : undefined}
                        onFocus={() => setActiveSkill(id)}
                        onBlur={() =>
                          setActiveSkill((current) =>
                            current === id ? null : current,
                          )
                        }
                        onClick={() => setActiveSkill(id)}
                      >
                        {skill.symbol ? (
                          <SkillSymbol name={skill.symbol} />
                        ) : (
                          <>
                            <span
                              className="skill-mark"
                              style={{
                                maskImage: `url(/logos/${skill.slug}.svg)`,
                                WebkitMaskImage: `url(/logos/${skill.slug}.svg)`,
                              }}
                              aria-hidden="true"
                            />
                            <img
                              className="skill-color-logo"
                              src={`/logos/${skill.slug}-color.svg`}
                              alt=""
                              width="36"
                              height="36"
                              loading="lazy"
                              aria-hidden="true"
                            />
                          </>
                        )}
                      </button>
                      <span
                        id={`${id}-tooltip`}
                        className={`skill-tooltip ${active ? "is-visible" : ""}`}
                        role="tooltip"
                        hidden={!active}
                      >
                        {skill.name}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
