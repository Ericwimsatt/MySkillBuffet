---
name: create-design-language
description: Create a visual design-language exploration for a new web surface. Use when a user wants multiple UI themes, palettes, hero/content panel variants, responsive/mobile options, or a visual direction index. This skill delegates visual-world decisions to Impeccable and produces a self-contained HTML showcase with reusable local assets.
---

# Create Design Language

Use this skill as the `create_design_language` workflow. It creates an exploratory `index.html` with eight materially different themes, each with desktop hero/content panels, visible component choices, and three scrollable phone mockups. The goal is to give the user a lot of choices for visual direction. User will normally pick a few to explore deeper after the initial pass. This skill is for brand new surfaces, or for taking existing apps in an entirely new visual direction. (not for incremental changes)

## Required workflow

1. Resolve the destination project and inspect existing product truth, visual tokens, and assets.
2. Load Impeccable before making UI decisions. Run its context setup once for the target, then invoke `$impeccable init` for a new surface when PRODUCT.md is missing or the request is greenfield. Continue through Impeccable’s new-work direction process and load its craft-floor reference immediately before editing UI. Follow the selected direction while keeping all eight themes distinct.
3. Copy `assets/templates/index.html` into the destination as `index.html`. Copy `assets/images/` beside it as `assets/design-language/`. Pull those assets into the chosen direction only after visual decisions are made. Use them as placeholders for real content.
4. All content in the data model must be in the final version. (Label, palette, hero panel, content panel, button design choices, hero text-box design choces, mobile variants) You should change the layout/design/contrast of each section to reflect the theme.

## Bundled resources

- `assets/templates/index.html`: framework-free, data-driven showcase template.
- `assets/images/`: generic local SVG artwork. Transparent cutouts are for inline composition; wide backgrounds are for hero atmosphere and are intentionally replaceable.
- `assets/images/*.jpg`: a neutral local image library sourced from Unsplash, covering forest, lava, ocean, work, desert, and warrior contexts. Use `manifest.json` for source, photographer, and alt-text metadata; do not assign these images to a theme before a direction is chosen.
- `scripts/create_design_language.py`: copies the template and images to a destination.
- `scripts/download_unsplash_assets.mjs`: refreshes the local Unsplash image library from the pinned manifest when assets need to be re-downloaded.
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
