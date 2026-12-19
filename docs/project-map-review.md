# Interactive project map

**Motion update:** the subsequent user request replaces the fixed-point behaviour described in this original review. Points are now attached to wireframe curves and share the canvas projection throughout rotation and scrolling. See [Skills and sphere review](skills-and-sphere-review.md) for the current implementation and verification.

The hero now maps all ten projects onto the existing sphere. Horizontal labels are Software engineering and AI & automation; vertical labels are Product & experience and Cybersecurity. Positions describe project focus qualitatively and do not claim measured scores. Numbering follows the project list, with GAP first and Stride second.

The map's points are native links with accessible project names, 40–44px targets, visible keyboard focus, and a name/category readout. Activating a point selects the corresponding project, scrolls to its browser, and moves keyboard focus to its panel. Project hashes support refresh, direct links, modified clicks, and Back/Forward. Mobile navigation lands at the Work heading so it is not clipped by the fixed header.

## Visual reference and fidelity review

Preview-only concept generated with the built-in ImageGen tool:
`/Users/bot/.codex/generated_images/01a28e02-7e2a-75e3-b3c0-294999c24131/exec-42cb29f2-edc3-4053-b43d-662a4d720d6c.png`

The brief specified the existing ivory, forest and copper palette; a wireframe sphere; four labelled axis endpoints; ten numbered project points; an active halo; and an open project readout below a fine rule. It prohibited tutorial copy, cards, gradients, extra tags and invented claims. The concept is a design reference, not a runtime asset.

The Browser/IAB connection was unavailable, so verification used local Chrome through Playwright. The concept and the latest desktop, mobile, dark-theme and scrolled screenshots were inspected directly with `view_image`. The concept's native dimensions are 1254 × 1254; the complete page was checked at that viewport, with a separate element screenshot for the map at its natural responsive size. The normal desktop viewport was 1536 × 1024. Temporary screenshots and the QA harness were removed after review.

| Comparison | Evidence and result |
| --- | --- |
| Palette | Ivory background, forest labels and copper points match the concept and existing site tokens. Dark mode uses the existing sage and warm copper variants. |
| Container | The diagram remains open in the right hero column. The readout uses one fine rule, with no card or panel background. |
| Typography | Monospaced uppercase axis labels and point numbers pair with DM Sans project names. Existing name typography and hero copy remain intact. |
| Labels and numbering | All four endpoint labels and points 01–10 are present. The active point has a copper halo; the readout uses the original project title and category. |
| Sphere treatment | Intentionally retained the user's existing eight-ring animated sphere rather than replacing it with the concept's regular globe meridians. The canvas remains code-native and responds to pointer and scroll. |
| Meaning during motion | Axis labels and project positions stay upright and fixed relative to one another while the wireframe rotates and unfolds. A subtle active-point projection connects the point to both axes. |
| Responsive layout | The map fills the mobile content width, with unobstructed point centres and no horizontal overflow. The desktop sphere is sized to leave room for the readout without losing the pinned hero. |
| Navigation landing | Fixed the initial mobile landing that clipped the Work heading. The final heading is fully visible below the header. |

Above-the-fold copy review: existing name, title, professional focus, biography, availability, actions, navigation and education details were preserved. Added copy consists only of the four requested axis labels, project numbering, and existing project titles/categories in the readout. The explanatory accessibility description is visually hidden. No hover/tap instructions were added to the visible page.

The implementation was visually verified against the map concept within the existing approved hero. Intentional differences are the retained orbital geometry, responsive sizing, and active-point projection. No material visual mismatches remain within this scope.

## Functional verification

- Production TypeScript/Vite build passes.
- All ten desktop points select, focus and scroll to the correct project under OS Reduce with the site's Full preference enabled.
- All ten points work through touch activation on a 390px mobile viewport; the mobile project selector closes on navigation.
- Keyboard Enter activation, project-tab Arrow/Home/End controls, browser Back/Forward, direct project links and refresh preserve the expected selection.
- Hover previews remain stable while moving to the readout, and the readout link opens the previewed project.
- Reduced mode pauses the sphere without disabling project links. System mode follows the OS preference. Full retains the sphere and page scroll effects.
- Point centres remain unobstructed, labels remain within the viewport, and no horizontal overflow occurs at widths 320, 390, 650, 768, 1024, 1280, 1440 and 1536px.
- Checked light/dark themes, the desktop pinned hero, the scrolling sphere transformation, and the corrected 320px mobile project destination.
- No browser runtime errors occurred in the interaction checks.
