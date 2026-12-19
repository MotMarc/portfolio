import { useEffect } from "react";
import Header from "./components/Header";
import Icon from "./components/Icon";
import Hero from "./components/Hero";
import About from "./components/About";
import Work, { SectionLabel } from "./components/Work";
import Education from "./components/Education";
import Skills from "./components/Skills";
import PageIndex from "./components/PageIndex";
import usePageMotion from "./hooks/usePageMotion";
import { profile } from "./content";
import RevealText from "./components/RevealText";
import MotionPreference from "./components/MotionPreference";
import useProjectNavigation from "./hooks/useProjectNavigation";

export default function App() {
  const activeChapter = usePageMotion();
  const { selected, navigationRequest, openProject, selectProject } = useProjectNavigation();
  useEffect(() => {
    const sectionId = window.location.hash.slice(1);
    if (!sectionId || sectionId.startsWith("project-panel-")) return;
    const frame = requestAnimationFrame(() => {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div id="top" />
      <Header activeChapter={activeChapter} />
      <PageIndex activeChapter={activeChapter} />
      <main id="main" className="container">
        <Hero selectedProject={selected} onOpenProject={openProject} />
        <Work selected={selected} onSelect={selectProject} navigationRequest={navigationRequest} />
        <About />
        <Education />
        <Skills />
        <section
          className="contact-section section"
          id="contact"
          aria-labelledby="contact-heading"
        >
          <SectionLabel number="05">Get in touch</SectionLabel>
          <div className="contact-content">
            <div>
              <h2 id="contact-heading" data-reveal="heading">
                <RevealText>Let’s connect.</RevealText>
              </h2>
              <p className="contact-invitation" data-reveal>
                If you’re hiring for a graduate or junior role, I’d welcome a
                conversation.
              </p>
            </div>
            <div className="contact-details">
              <a href={`mailto:${profile.email}`} className="email-link" data-reveal>
                {profile.email}
                <Icon name="arrow" />
              </a>
              <div className="social-links" data-reveal>
                <a
                  className="text-link"
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub <Icon name="arrow" />
                </a>
                <a
                  className="text-link"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn <Icon name="arrow" />
                </a>
              </div>
              <a
                className="cv-download"
                data-reveal
                href={profile.cv}
                download="Marc_Adrian_Mot_CV.pdf"
              >
                <span>
                  <strong>Download CV</strong>
                  <span className="mono">PDF · 1 page</span>
                </span>
                <Icon name="down" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer container">
        <a
          className="wordmark"
          href="#top"
          aria-label="Marc-Adrian Mot, back to top"
        >
          MAM<span>.</span>
        </a>
        <p>© {new Date().getFullYear()} Marc-Adrian Mot</p>
        <div className="footer-actions">
          <MotionPreference />
          <a className="back-to-top mono" href="#top">
            Back to top <Icon name="up" />
          </a>
        </div>
      </footer>
    </>
  );
}
