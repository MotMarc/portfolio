# Marc-Adrian Mot — portfolio

A responsive portfolio built with React, TypeScript, and Vite. Its visual identity combines an animated orbital sphere, warm paper, forest green, copper accents, and serif typography. Includes local fonts, light and dark themes, keyboard-accessible navigation, and the owner's downloadable CV.

## Deployment

Live portfolio: [marc-adrian-mot.vercel.app](https://marc-adrian-mot.vercel.app/).

[Open with full motion](https://marc-adrian-mot.vercel.app/?motion=full) to explicitly enable animations for this site, including on devices that request reduced motion.

Vercel project `marc-adrian-mot` is connected to `MotMarc/portfolio`. Pushes to the production branch, `main`, trigger automatic builds and deployments. The build settings are versioned in `vercel.json`: `npm ci`, `npm run build`, and output directory `dist`.

## Development

Requires Node.js 22.12+ (or a supported newer version).

```sh
npm install
npm run dev
```

```sh
npm run build
npm run preview
```

The production output is `dist/` and can be hosted on any static website host.

## Content

Edit `src/content.ts` for contact links and education. The eleven projects are in `src/projects.ts`, including short descriptions, categories, confirmed technologies and image captions. IBM · AI Agent Personalities is first, marked Ongoing and explicitly identified as an IBM-proposed research project, followed by GAP and Stride. Optional status appears in the project list, mobile selector, details and sphere readout. The project browser uses a numbered list on desktop and an expandable list on mobile. Arrow keys, Home and End navigate the project tabs. Each gallery has selectable thumbnails and a full-size viewer with keyboard navigation, Escape dismissal and original-image links.

The 21 supplied screenshots are served unchanged from `public/projects/`. `src/projects.css` applies per-image focal crops, desktop frames and portrait phone frames. AI for non-deterministic board games and IBM · AI Agent Personalities use explicitly labelled project illustrations. The research cover is an optimised WebP; its generation brief is recorded in `docs/ai-agent-personalities.md`. No live-demo or repository links have been invented. Project and gallery transitions respect reduced-motion preferences.

The introduction's sphere is an interactive map of all eleven projects. Its horizontal axis runs from Software engineering to AI & automation; its vertical axis runs from Product & experience to Cybersecurity. Each project's initial `map` coordinates in `src/projects.ts` describe its qualitative focus, not measured scores. `src/orbitalGeometry.ts` attaches those positions to the nearest wireframe curve. The points and canvas use the same projection, rotation, scale and scroll morph on every animation frame, so the points remain on the sphere as it moves. Copper points share the project list's numbering. Hover or keyboard focus updates the name/category readout and holds idle motion for selection; scrolling still moves the geometry together. Selecting a point opens and focuses the matching project panel. Axis labels stay upright.

`src/hooks/useProjectNavigation.ts` shares selection between the map and project browser, handles `#project-panel-{id}` links, and restores project selection on refresh or browser history navigation. Modified clicks retain native new-tab behaviour. `src/project-map.css` styles the axes, project links and readout, with 40–44px targets and upright labels on mobile.

Edit `src/skills.ts` for the 105 skills across 11 categories. The list combines owner-supplied skills, CV/project-supported knowledge and adjacent tools added at the owner's request for review. Development tools include OpenAI Codex and Claude Code; Software engineering and Computer science have separate categories. Names appear on hover, keyboard focus, or touch; Escape and clicking outside dismiss them. Brand logos are served locally from `public/logos/`, with source attribution and licenses included there. Conceptual and management skills use Lucide symbols. See `docs/skills-and-sphere-review.md` for the review additions and motion verification.

The original CV is served unchanged from `public/documents/Marc_Adrian_Mot_CV.pdf`. Its path is configured in `src/content.ts`, with view links in the header, introduction, and About section, and a download link in Contact.

Page composition is in `src/App.tsx`, with introduction and About copy in `src/components/Hero.tsx` and `src/components/About.tsx`. Base design tokens and responsive styles are in `src/styles.css`; scroll transitions are in `src/motion.css`, and the hero and expanded About layouts are in `src/identity.css`. `src/hooks/usePageMotion.ts` handles section reveals, active navigation, and reading progress.

`src/scroll-effects.css` defines continuous, reversible scroll choreography. The desktop introduction stays pinned for approximately one viewport of scrolling while the name separates into layers and the sphere enlarges, rotates and unfolds into curves. Pinning is enabled only when the entire introduction fits the viewport; phones and short windows keep normal document flow.

Section headings reveal word by word, the project browser rises and opens into position, the dark About panel expands to full width, education entries slide in, and skill logos cascade into place. These effects follow the current scroll position in both directions, rather than playing a timed entrance. `RevealText.tsx` supplies the word masks. The motion hook caches layout coordinates, remeasures after fonts or layout changes, and updates CSS variables in a scroll-scheduled animation frame. The last section finishes revealing before the end of the page. Keyboard focus immediately restores interactive content to its complete appearance.

`src/components/OrbitalSphere.tsx` draws the wireframe sphere behind the project's accessible DOM links. It shares the introduction's scroll progress and responds to the pointer. Its animation pauses offscreen and in background tabs. The footer’s Motion control offers System, Full and Reduced. System follows the visitor’s OS preference; Full explicitly enables the complete experience for this site, and Reduced removes pinning, parallax and reveal effects. The preference persists locally and applies consistently to CSS, scroll timelines and the sphere. A preview link with `?motion=full` opts into Full mode once and removes that parameter from the address, so later choices survive refresh. Scrolling remains native; no wheel or touch events are intercepted.

Fonts: DM Sans and IBM Plex Mono, distributed under the SIL Open Font License. Fonts are served locally; there are no analytics, external font requests, or contact-form services.

For a full-motion local preview, open http://localhost:5173/?motion=full. This does not change the computer’s accessibility settings.
