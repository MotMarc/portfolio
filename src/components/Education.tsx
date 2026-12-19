import { education } from "../content";
import { SectionLabel } from "./Work";
import RevealText from "./RevealText";

export default function Education() {
  return (
    <section
      className="education-section section"
      id="education"
      aria-labelledby="education-heading"
    >
      <SectionLabel number="03">Education</SectionLabel>
      <h2 id="education-heading" data-reveal="heading">
        <RevealText>Academic background.</RevealText>
      </h2>
      <div className="education-list">
        {education.map((qualification) => (
          <article
            className="education-entry"
            key={qualification.degree}
            data-reveal
          >
            <div className="education-institution">
              <p>{qualification.institution ?? qualification.level}</p>
              {qualification.date && (
                <p className="mono">{qualification.date}</p>
              )}
            </div>
            <div className="education-qualification">
              <h3>{qualification.degree}</h3>
              <p>{qualification.classification}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
