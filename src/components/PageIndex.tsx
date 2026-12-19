import { chapters } from "../hooks/usePageMotion";

export default function PageIndex({
  activeChapter,
}: {
  activeChapter: string;
}) {
  return (
    <nav className="page-index" aria-label="Page sections">
      {chapters.map((chapter) => (
        <a
          key={chapter.id}
          href={`#${chapter.id}`}
          aria-label={chapter.label}
          aria-current={activeChapter === chapter.id ? "location" : undefined}
        >
          <span>{chapter.number}</span>
        </a>
      ))}
    </nav>
  );
}
