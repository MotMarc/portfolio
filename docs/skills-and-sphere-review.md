# Expanded knowledge and attached project points

## Skills

Expanded the list from 48 to 105 items across 11 categories. Development tools now include OpenAI Codex and Claude Code. Software engineering and Computer science have their own categories, alongside languages, frameworks/backend, AI/ML, data/analytics, cloud, security, design/product and business/management.

Most additions are supported by the supplied CV and project descriptions: TypeScript, FastAPI, Pydantic, Streamlit, Playwright, Azure Container Apps, AI agents, structured outputs, database migrations, data validation, REST APIs, regression testing, debugging, system design, operating systems, memory management, distributed systems, threat modelling, provenance, auditability, product management and financial research.

The owner explicitly requested additional skills for later review. Adjacent tools included on that basis are NumPy, pandas, Matplotlib, scikit-learn, pytest, Jupyter, Visual Studio Code and Postman. These are editable in `src/skills.ts`; no proficiency ratings, certifications or additional employment claims were added.

Technology marks are served locally with monochrome and colour states. Source links and licenses are documented in `public/logos/README.md`. Knowledge areas use the existing Lucide symbol treatment. Visible names remain in the hover/focus/touch tooltips, with no instructional copy added.

## Sphere behaviour

The original implementation fixed project points to the diagram while the sphere moved independently. The user's correction is implemented through `src/orbitalGeometry.ts`: each project is attached to a permanent ring and angle, chosen near its initial focus position. Both canvas vertices and DOM project links use the same projection, rotation, scaling and scroll morph on the same animation frame.

There is no separate CSS canvas transform to drift away from the points. Extra canvas drawing space preserves the enlarged scroll silhouette. Axis labels and project numbers remain upright. The initial axis placement communicates each project's focus; subsequent movement follows the sphere.

Pointer hover and keyboard focus hold idle rotation for selection, while scroll transformations continue to move the points and mesh together. Where moving touch targets overlap, pointer activation resolves the nearest visible marker. Keyboard activation retains the focused link's project identity.

## Verification and visual review

Chrome through Playwright was used because the Browser/IAB connection was unavailable. This was a motion correction and content expansion within the existing design; no new layout concept was needed. The existing map concept remains at `/Users/bot/.codex/generated_images/01a28e02-7e2a-75e3-b3c0-294999c24131/exec-42cb29f2-edc3-4053-b43d-662a4d720d6c.png`. The user's requested attached motion supersedes the original fixed-point interpretation.

Visual comparison retains the ivory/forest/copper palette, original orbital geometry, four axis labels, point numbering and readout, typography, logo sizing, open category rows, and responsive spacing. The skills change extends the existing component system rather than introducing a new container style. Hero copy and the remainder of the site are unchanged. Desktop, mobile and dark-theme screenshots were inspected with `view_image`; temporary QA files were removed after verification.

- All ten DOM markers were checked against actual canvas stroke pixels at eight forward/backward scroll positions. The maximum observed separation was 0.33 CSS pixels.
- All ten moving project links opened the correct panels using real desktop pointer events.
- All ten points opened the correct projects through touch at both 320px and 390px widths after correcting overlapping target selection.
- Hover holds idle movement; scrolling still moves the mesh and points together. Keyboard focus, Enter activation and Reduced mode remain functional.
- All 105 skills and 11 categories render. Every brand image decodes successfully. New logo and conceptual tooltips work with keyboard focus, Escape and touch.
- No horizontal overflow was found in the hero or expanded skills at 320, 390, 768, 1024 and 1440px widths.
- Production TypeScript/Vite build passes. No browser runtime errors were observed.

The implementation was visually verified against the existing design with the requested content and motion changes. No material visual mismatches remain in this scope.
