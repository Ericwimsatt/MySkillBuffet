---
name: landing-page
description: Create materially different landing-page directions from a force-ui-choice artifact, using Impeccable for visual direction and deliberate mobile adaptations. Use for brand-new surfaces or major visual-direction changes, not incremental UI polish.
---

# Landing Page

Create landing-page directions from a `FORCE_UI_CHOICE` produced by `$force-ui-choice`. The goal is to make a brand-new surface’s visual language concrete enough to compare, select, and develop further.

## Required input

Before designing, collect or infer:

- product or service and the problem it solves;
- target audience, awareness level, and primary user need;
- conversion goal and primary CTA;
- required proof, content, and trust signals;
- brand constraints, accessibility requirements, and technical constraints;
- image/art direction and content that must be preserved;
- a valid `FORCE_UI_CHOICE`, including selected option IDs and rationale.

If no choice artifact exists, invoke `$decision` and route it as a UI decision before generating pages. Do not silently invent a selection matrix inside this workflow.

## Design rules

- Each selected direction must have a distinct structural archetype. Color, typography, imagery, and button styling alone do not make a distinct direction.
- Each opening section must be at least `100svh`, fill the viewport edge to edge, and be a complete first-screen landing page. Do not nest it inside a rounded showcase card or constrained explorer panel.
- Use a namespaced HTML/CSS structure for every direction before combining them.
- Preserve each direction’s hero geometry, content hierarchy, proof model, navigation concept, signature motif, and scroll rhythm.
- Keep navigation concepts inside the proposed landing-page direction; the combined choice display is responsible for switching between options.
- Reject directions that still look materially similar at thumbnail size.

Run `$impeccable init` in the target directory when available and use the resulting `PRODUCT.md` as the product/design context. If Impeccable is unavailable, continue with the audit below and note the limitation in the handoff.

## Workflow

1. Read and validate the `FORCE_UI_CHOICE`. Confirm it contains exactly the requested number of selections, unique IDs, selection rationale, and a diversity check.
2. Create a landing-page exploration directory.
3. For each selected choice, create an independent landing page with:
   - a full-screen desktop hero;
   - at least one additional full-screen content/proof panel;
   - the primary CTA and a credible proof treatment;
   - a palette and key-motif section;
   - local, replaceable imagery from `assets/images/` when imagery is needed.
4. Use `$adapt-to-mobile` for every selected direction. Mobile is a re-composition, not a shrunken desktop page. Preserve the primary task, proof, visual anchors, reachable actions, safe areas, focus states, long-content behavior, and the absence of accidental horizontal overflow.
5. Build a mobile landing-page preview inside a phone frame. It must show the first viewport and at least two additional naturally flowing sections, with a composed hero, visual motif or artifact, primary proof, CTA, and at least three distinct content blocks. Do not use a mostly blank text-only phone.
6. Capture a 1440×900 screenshot, a thumbnail, and a 390×844 mobile screenshot for each direction when the target environment supports screenshots.
7. Compare directions at full size and thumbnail size. Regenerate or replace any direction that repeats a dominant silhouette, hero geometry, proof model, or scroll rhythm.
8. Keep every accepted direction as a standalone HTML file that renders correctly when opened directly. If `$multi-choice-cycler` is requested, create a separate viewer HTML file that loads those standalone pages; do not make the viewer wrapper the only copy of a direction.

## Landing-page goals

The output should make it easy to answer: what is this, who is it for, why should the user care, what evidence supports it, and what should the user do next? Favor a clear hierarchy, one dominant action, concrete proof over decoration, and a visual system that can extend below the hero. Treat mobile as a first-class composition with progressive disclosure rather than deleting secondary content.

## Bundled resources

- `assets/images/`: generic local artwork and photographs. Read `assets/images/manifest.json` before using a photograph.
- `references/asset-contract.md`: rules for local, replaceable artwork and relative paths.
- `scripts/create_theme_choices.py`: copies the starter showcase and image library into a target directory.
- `scripts/download_theme_assets.mjs`: refreshes the pinned local image library when needed.
- `../../sync.mjs`: installs nested skills from the repository source.

## Output contract

Deliver the standalone landing-page HTML files, `plan_matrix.md` or the consumed `FORCE_UI_CHOICE` record, local image references, and a short handoff naming the selected directions, rationale, tested widths, mobile transformations, and known limitations. If `$multi-choice-cycler` is used, provide its static choice-display page separately from the landing-page files.
