import Icon from "./Icon";
import { SectionLabel } from "./Work";
import { profile } from "../content";
import RevealText from "./RevealText";

const interests = [
  {
    title: "Software engineering",
    description:
      "Interfaces, APIs and dependable systems. From React and Python to testing and concurrency.",
  },
  {
    title: "AI & automation",
    description:
      "Deep learning, language processing and retrieval-augmented generation, applied to practical problems.",
  },
  {
    title: "Cybersecurity",
    description:
      "Information security, cryptography and the principles behind trustworthy software.",
  },
];

export default function About() {
  return (
    <section
      className="about-section perspective-section section"
      id="about"
      aria-labelledby="about-heading"
    >
      <span className="about-monogram" aria-hidden="true">
        M
      </span>
      <SectionLabel number="02">About</SectionLabel>
      <div className="about-intro">
        <h2 id="about-heading" data-reveal="heading">
          <RevealText>Technical thinking.</RevealText>
          <RevealText className="serif-accent" offset={2}>
            Commercial perspective.
          </RevealText>
          <span className="perspective-accent" aria-hidden="true" />
        </h2>
        <div className="about-copy" data-reveal>
          <p className="about-lead">
            I’m Marc-Adrian, an MSci Computer Science student at King’s College
            London.
          </p>
          <p>
            My background in Computer Science with Management combines technical
            problem-solving with an understanding of how organisations work.
          </p>
          <p>
            I’m seeking graduate schemes and graduate or junior roles in London
            from summer 2027, with a focus on AI and automation, software
            engineering, and cybersecurity.
          </p>
          <a
            href={profile.cv}
            className="text-link about-cv"
            target="_blank"
            rel="noopener noreferrer"
          >
            View CV <Icon name="arrow" />
          </a>
        </div>
      </div>
      <div className="interests">
        <h3 className="mono interests-label" data-reveal>
          Areas of interest
        </h3>
        <div className="interest-columns">
          {interests.map((interest, index) => (
            <article className="interest" key={interest.title} data-reveal>
              <span className="interest-number mono">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h4>{interest.title}</h4>
              <p>{interest.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
