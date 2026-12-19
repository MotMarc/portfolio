# Site-wide motion review

## Diagnosis and implementation

The reported missing motion was reproduced with `prefers-reduced-motion: reduce`: the CSS media rules, page-motion hook and sphere each independently disabled animations. The site now resolves one shared preference before rendering. System follows the OS; Full explicitly opts this site into all animation; Reduced disables it. The footer control persists the choice locally. `?motion=full` enables the full preview once, then removes the parameter so a later selection survives refresh. The computer's accessibility settings are unchanged.

About's heading and copy now move at different speeds throughout the section. Education uses opposing text movement, Skills keeps its staggered logo movement active over more of the reveal, and Contact reveals the email, social links and CV separately. Hero and project timelines retain their existing behaviour. No hosting or deployment was performed during this revision.

## Visual comparison

Compared the existing hero sphere and About concepts using `view_image` with the current browser renders at the concepts' native 1536×1024 viewport:

- Hero: `/Users/bot/.codex/generated_images/01a28e02-7e2a-75e3-b3c0-294999c24131/exec-b44ea650-01b8-43f4-9ffd-34445532efb6.png`
- About: `/Users/bot/.codex/generated_images/01a28e02-7e2a-75e3-b3c0-294999c24131/exec-70131d33-4e2e-47ba-a946-3dd925e187dc.png`

| Comparison | Review |
| --- | --- |
| Copy | Existing name, Software Engineer title, career text, degrees and contact details retained. Above-the-fold text matches the pre-change implementation. |
| Layout | Sphere introduction, split About layout, ruled education rows, categorized logos and project browser retained. |
| Typography | DM Sans, IBM Plex Mono and serif accents retain the existing hierarchy and line wrapping. |
| Palette | Ivory, forest, copper and dark-theme tokens preserved. |
| Assets | Existing sphere, skill marks, screenshots and original CV preserved. |
| Motion | Each chapter has observable intermediate scroll states; moving back restores the same transforms. Full mode works even when the OS requests reduced motion. |
| Responsive | Inspected desktop and mobile screenshots, including the footer at 320px. No horizontal overflow. |

Intentional deviations from the older concepts remain the already requested Software Engineer title and current copy/layout refinements. The only new visible control is Motion in the footer, needed to offer an explicit accessible override. Intermediate animation positions deliberately differ from the static concepts. No remaining material layout, asset or typography mismatch was found in this revision.

## Validation

Local Chrome was controlled through Playwright because the built-in browser host was unavailable. Screenshots were inspected with `view_image`; temporary QA files were removed after review.

- Reproduced System-mode suppression and verified Full mode under the same reduced-motion environment.
- Checked distinct, reversible scroll states in Hero, Work, About, Education, Skills and Contact; verified sphere animation runs in Full and pauses in Reduced.
- Checked stored preference, consumed preview URL, live OS preference changes, and operation when localStorage is blocked.
- Checked all ten project selections, keyboard navigation, image viewer dismissal and focus restoration, and skill tooltips.
- Checked widths 320, 390, 650, 768, 1024, 1280, 1440 and 1536 without horizontal overflow.
- Production TypeScript/Vite build passed. Existing non-blocking Lucide client-directive warnings remain. No browser runtime errors were recorded.
