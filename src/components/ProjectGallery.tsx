import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  X,
} from "lucide-react";
import type { Project } from "../projects";

export default function ProjectGallery({ project }: { project: Project }) {
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const image = project.images[selected];
  const multiple = project.images.length > 1;

  useEffect(() => {
    if (!expanded) return;
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    element?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [expanded]);

  function step(direction: number) {
    setSelected(
      (current) =>
        (current + direction + project.images.length) % project.images.length,
    );
  }

  return (
    <>
      <figure
        className="project-gallery"
        style={{ "--project-surface": project.surface } as CSSProperties}
      >
        {project.proposedBy && (
          <div className="project-proposer">
            <span className="project-proposer-name">{project.proposedBy}</span>
            <span className="project-proposer-label mono">Proposed research project</span>
            {project.status && <span className="project-proposer-status mono">{project.status}</span>}
          </div>
        )}
        <button
          type="button"
          className={`project-preview project-preview--${image.presentation ?? "screen"}`}
          style={image.aspectRatio ? { aspectRatio: image.aspectRatio } : undefined}
          onClick={() => setExpanded(true)}
          aria-label={`Enlarge ${project.title}: ${image.caption}`}
        >
          <span className="project-preview-viewport">
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: image.position ?? "50% 0%" }}
            />
          </span>
        </button>
        <figcaption className="project-gallery-bar">
          {multiple && (
            <div
              className="project-thumbnails"
              role="group"
              aria-label={`${project.title} images`}
            >
              {project.images.map((item, index) => (
                <button
                  type="button"
                  key={item.src}
                  className="project-thumbnail"
                  aria-label={`Show ${item.caption}`}
                  aria-pressed={selected === index}
                  onClick={() => setSelected(index)}
                >
                  <img
                    src={item.src}
                    alt=""
                    loading="lazy"
                    style={{ objectPosition: item.position ?? "50% 0%" }}
                  />
                </button>
              ))}
            </div>
          )}
          <span
            className="project-image-caption"
            aria-live="polite"
            aria-atomic="true"
          >
            {image.caption}
          </span>
          <button
            className="project-expand"
            type="button"
            onClick={() => setExpanded(true)}
            aria-label={`View ${image.caption} full size`}
          >
            <Maximize2 size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </figcaption>
      </figure>
      <dialog
        ref={dialog}
        className="project-lightbox"
        aria-labelledby={`gallery-title-${project.id}`}
        onClose={() => setExpanded(false)}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            step(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        <div className="lightbox-header">
          <p id={`gallery-title-${project.id}`}>{project.title}</p>
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setExpanded(false)}
            aria-label="Close image viewer"
            autoFocus
          >
            <X size={24} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
        <div className="lightbox-media">
          {expanded && <img src={image.src} alt={image.alt} />}
        </div>
        <div className="lightbox-footer">
          <div
            className="lightbox-caption"
            aria-live="polite"
            aria-atomic="true"
          >
            <span className="mono">
              {selected + 1} / {project.images.length}
            </span>
            <span>{image.caption}</span>
          </div>
          <div className="lightbox-actions">
            <a
              href={image.src}
              target="_blank"
              rel="noopener noreferrer"
              className="lightbox-original"
              aria-label="Open original image in a new tab"
            >
              Original <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            {multiple && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous image"
                >
                  <ArrowLeft size={22} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next image"
                >
                  <ArrowRight size={22} aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
