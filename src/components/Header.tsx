import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { profile } from "../content";
import { chapters } from "../hooks/usePageMotion";

export default function Header({ activeChapter }: { activeChapter: string }) {
  const [dark, setDark] = useState(
    document.documentElement.dataset.theme === "dark",
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", dark ? "#171e1a" : "#f5f3ed");
    try {
      localStorage.setItem("mam-theme", dark ? "dark" : "light");
    } catch {
      /* Storage is optional. */
    }
  }, [dark]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1001px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="header-inner container">
        <a
          href="#top"
          className="wordmark"
          aria-label="Marc-Adrian Mot, home"
          onClick={() => setMenuOpen(false)}
        >
          MAM<span>.</span>
        </a>
        <div className="header-controls">
          <nav
            id="main-navigation"
            className={`navigation ${menuOpen ? "is-open" : ""}`}
            aria-label="Main navigation"
          >
            {chapters.map((chapter) => (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                aria-current={
                  activeChapter === chapter.id ? "location" : undefined
                }
                onClick={() => setMenuOpen(false)}
              >
                {chapter.id === "work" ? "Work" : chapter.label}
              </a>
            ))}
          </nav>
          <a
            href={profile.cv}
            className="header-cv"
            target="_blank"
            rel="noopener noreferrer"
          >
            View CV
          </a>
          <button
            className="theme-toggle"
            onClick={() => setDark(!dark)}
            aria-label={`Switch to ${dark ? "light" : "dark"} theme`}
            title={`Switch to ${dark ? "light" : "dark"} theme`}
          >
            <Icon name={dark ? "sun" : "moon"} />
          </button>
          <button
            ref={menuButton}
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
      </div>
      <span className="reading-progress" aria-hidden="true" />
    </header>
  );
}
