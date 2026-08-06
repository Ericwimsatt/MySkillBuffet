---
name: create-theme-choices
description: Create a visual design-language exploration for a new web surface, including coherent mobile adaptations. Use when a user wants multiple UI themes, palettes, hero/content panel variants, responsive/mobile options, or a visual direction index. Use $adapt-to-mobile for the responsive audit and refinement of each selected direction.
---

# Create Theme Choices

Use this skill as the `create_theme_choices` workflow. Create eight materially different landing-page compositions. Color, typography, imagery, and button styling alone do not count as meaningful differences. Each direction must have a distinct hero geometry, content hierarchy, navigation treatment, proof presentation, and scroll rhythm.
Each theme’s opening section must be at least 100svh tall, fill the viewport edge to edge, and be presented as a complete first-screen landing page. It must not be nested inside a rounded card, constrained showcase panel, or shared page container.
Each theme must use a different structural archetype.
No shared hero/content template may be reused across more than one theme.
Each theme must be implemented in its own namespaced HTML/CSS structure before combination.
The combined page must be one continuous vertical document. Render the eight themes sequentially in normal document flow, with each theme occupying its own full-screen section. Do not add a global navigation bar, sticky header, tabs, jump links, theme picker, or floating navigation controls. The user should move between themes only by scrolling vertically.
Reject any direction that still looks similar when reduced to a thumbnail.

Each theme will have a full-screen desktop hero, at least one additional full-screen content panel, visible component choices, and one scrollable phone mockup. The goal is to give the user a lot of choices for visual direction. User will normally pick a few to explore deeper after the initial pass. This skill is for brand new surfaces, or for taking existing apps in an entirely new visual direction. (not for incremental changes)

## Required workflow

1. Run `$impeccable init` in the target directory to create a `PRODUCT.md` file if it doesn't already exist. If you can't run Impeccable, alert the user that you can't run impeccable and end the process.
2. Create a theme-exploration folder.
3. Create a plan matrix with 16 different themes. For each theme include:
- title
- a 2–4 sentence description of the aura, emotions, and novel qualities that set the direction apart
- Hero Page Geometry (Full Bleed, Split Screen, Image with Small Text Box, Collage, etc.)
- Navigation Model for the proposed landing page (Floating, Vertical Rail, Oversized Menu, Hidden, Editorial Index, etc.). This describes the theme concept only; it does not authorize navigation in the combined explorer.
- Proof / Content Model (Product Artifact, Dashboard, Comparison, Narrative, Stats, Editorial Evidence, etc.)
- Scroll Behavior
- Signature Motif / Material (Paper, Chrome, Tape, Grid, Glass, Ink, Stadium Lighting, etc.)
- Typography Attitude (Editorial Serif, Utilitarian Mono, Oversized Grotesk, Handwritten, etc.)
- Mobile First View (What appears in the first screenful on a phone)
- Mobile Proof Treatment (How product evidence becomes visual and usable on a phone)
- Mobile Signature (What desktop motif survives or transforms on mobile)
- Reference Vocabulary (era, medium, place, object, or cultural artifact that informs the direction)
- Risk Level (Safe, Distinct, or Longshot)
4. Write the complete matrix to `theme-exploration/plan_matrix.md`.
5. From the 16 candidates, choose the 8: three safe directions, three directions most structurally distinct from those, and two longshots that are more unconventional. No two selected themes may share the same hero geometry, navigation model, proof model, or scroll rhythm.
6. Add a clearly labeled `SELECTED 8` section to `plan_matrix.md`, including the selection rationale. Verify that the file exists and is non-empty before generating any theme pages. Do not proceed if the matrix was not written successfully.
7. Continue working without waiting for user approval.
8. Before generating theme pages, invoke `$adapt-to-mobile` as the mobile adaptation workflow. The matrix and phone previews remain part of this exploration, but each selected direction must preserve its visual grammar while adapting hierarchy, content priority, touch behavior, safe areas, overflow, and edge states for phones.
9. Now generate landing pages for each selected theme.
For each theme
  a. Use `$impeccable` to generate a theme in its own namespaced HTML/CSS structure. Include a full-screen hero page and at least one additional full-screen content panel beneath it. Treat this like designing the top of a landing page. If designs require images, use placeholders from assets/images.
  b. At the bottom of the theme page, add a section showing the palette and key motifs.
  c. Create a mobile landing-page preview, not a component card. It must show the first viewport and at least two additional scrollable sections inside a phone frame.

    The preview must include:
    - a visually composed mobile hero
    - the theme’s primary visual motif, image, texture, or product artifact
    - the main product proof treatment
    - a mobile CTA or action
    - at least three visually distinct content blocks
    - the mobile-specific adaptation described in the matrix
    Do not use a mostly white phone containing only text. Every mobile preview must have intentional background treatment, visual hierarchy, and at least one substantial visual element.
    Reuse or reinterpret the theme’s primary visual asset in the mobile preview. If the desktop theme has no image, create a CSS-based visual composition such as a chart, artifact, diagram, collage, scorebug, map, texture, or product screenshot. Text alone does not count as visual content.
    Structure the phone preview with a `.phone-content` wrapper containing the mobile hero, proof block, supporting evidence or interaction block, and CTA/closing transition. Do not apply `min-height: 100%` to every direct child of the phone; direct children must flow naturally so the preview does not develop large blank gaps.
  d. Invoke `$adapt-to-mobile` for the selected theme’s desktop composition and phone preview. Audit the transformation rather than merely shrinking the desktop layout. Confirm:
    - the primary task and proof remain available;
    - secondary content has an intentional mobile treatment;
    - visual anchors and the design language survive;
    - navigation and actions are touch-friendly and reachable;
    - there is no accidental horizontal overflow;
    - image crops, viewport height, safe areas, focus states, and long content behave correctly;
    - the mobile preview communicates the same product story as the desktop theme.
  e. Capture a full-size 1440×900 screenshot, a thumbnail screenshot, and a 390×844 mobile screenshot of the theme.
  f. Review the theme for novelty. Compare its full-size screenshot to all previously accepted themes and compare its thumbnail to every selected theme. If it shares the same dominant silhouette, hero geometry, proof model, or scroll rhythm as another theme, reject it and regenerate it. If regeneration fails, replace it with the strongest unused candidate from the matrix.
  g. Review each phone preview at a glance. Reject it if it appears mostly blank, contains only text and borders, lacks the theme’s dominant visual motif, or does not communicate how the hero and proof sections transform on mobile. Regenerate the mobile preview independently while preserving the desktop theme direction.

10. Combine the theme HTML files into one larger `theme_choice.html` file. Preserve each theme’s full-screen geometry and render themes sequentially in normal vertical document flow. Do not add global explorer navigation, sticky headers, tabs, jump links, theme pickers, or floating navigation controls. Review to make sure each section does not inherit styles or scripts from other files.

## Bundled resources

- `assets/images/`: generic local SVG artwork. Transparent cutouts are for inline composition; wide backgrounds are for hero atmosphere and are intentionally replaceable.
- `assets/images/*.jpg`: a neutral local image library sourced from Unsplash, covering forest, lava, ocean, work, desert, and warrior contexts. Use `manifest.json` for source, photographer, and alt-text metadata; do not assign these images to a theme before a direction is chosen.
- `scripts/create_theme_choices.py`: copies the template and images to a destination.
- `scripts/download_theme_assets.mjs`: refreshes the local Unsplash image library from the pinned manifest when assets need to be re-downloaded.
- `../sync.mjs`: installs every top-level skill folder in this repository into the local Codex skills directory. Run it through the root npm script after changing any skill.
- `references/asset-contract.md`: path and replacement rules for reusable artwork.

## Output contract

Deliver a working `theme_choice.html`, `plan_matrix.md`, local image references, and a short README naming the eight directions, selection rationale, and recommended direction. The final handoff must link to both `theme_choice.html` and `plan_matrix.md`. Keep exploration choices documented in the matrix rather than adding navigation controls to the immersive combined page.

## Updating the installed skill

From the repository root, run:

```bash
npm run sync
```

The script discovers every direct child of `skills/` containing a `SKILL.md`, replaces the matching installed skill directory, and preserves the source repository as the editable authority. Set `CODEX_HOME` to install into another Codex home. You can also run `node skills/sync.mjs` directly.
