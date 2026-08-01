---
name: create-design-language
description: Create a visual design-language exploration for a new web surface. Use when a user wants multiple UI themes, palettes, hero/content panel variants, responsive/mobile options, or a visual direction index. This skill delegates visual-world decisions to Impeccable and produces a self-contained HTML showcase with reusable local assets.
---

# Create Design Language

Use this skill as the `create_design_language` workflow. It creates an exploratory `index.html` with eight materially different themes, each with desktop hero/content panels, visible component choices, and three scrollable phone mockups.

## Required workflow

1. Resolve the destination project and inspect existing product truth, visual tokens, and assets.
2. Load Impeccable before making UI decisions. Run its context setup once for the target, then invoke `$impeccable init` for a new surface when PRODUCT.md is missing or the request is greenfield. Continue through Impeccable’s new-work direction process and load its craft-floor reference immediately before editing UI. Follow the selected direction while keeping all eight themes distinct.
3. Copy `assets/templates/index.html` into the destination as `index.html`. The template is intentionally plain and identical across all eight sections so it does not bias the design exploration. Copy `assets/images/` beside it as `assets/design-language/` unless the project already has an asset convention; pull those assets into the chosen direction only after visual decisions are made.
4. Keep the template’s data model intact: each theme must have a label, palette, a hero panel, a standard content panel, four button choices, four hero-text choices, four content-text-box choices, and three mobile variants.
5. Replace illustrative copy and visual direction data with the user’s product truth. Do not invent claims, testimonials, metrics, or brand assets.
6. Open the generated page at desktop and mobile widths. Check contrast, keyboard focus, panel overflow, and that each phone viewport scrolls independently. Run Impeccable’s detector when available and fix mechanical findings.

## Bundled resources

- `assets/templates/index.html`: framework-free, data-driven showcase template.
- `assets/images/`: generic local SVG artwork. Transparent cutouts are for inline composition; wide backgrounds are for hero atmosphere and are intentionally replaceable.
- `scripts/create_design_language.py`: copies the template and images to a destination.
- `scripts/sync_skill.mjs`: installs the current skill folder into the local Codex skills directory. Run it through the root npm script after changing this skill.
- `references/asset-contract.md`: path and replacement rules for reusable artwork.

## Output contract

Deliver a working `index.html`, local image references, and a short note naming the eight directions and the recommended direction. Keep all exploration choices visible outside the demo panels so the page can be used as a design decision surface.

## Updating the installed skill

From the repository root, run:

```bash
npm run sync
```

The script replaces only the installed `create-design-language` directory and preserves the source repository as the editable authority. Set `CODEX_HOME` to install into another Codex home. You can also run `node skills/create-design-language/scripts/sync_skill.mjs` directly.
