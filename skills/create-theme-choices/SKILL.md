---
name: create-theme-choices
description: Create a visual design-language exploration for a new web surface. Use when a user wants multiple UI themes, palettes, hero/content panel variants, responsive/mobile options, or a visual direction index. This skill delegates visual-world decisions to Impeccable and produces a self-contained HTML showcase with reusable local assets.
---

# Create Theme Choices

Use this skill as the `create_theme_choices` workflow. Create eight materially different landing-page compositions. Color, typography, imagery, and button styling alone do not count as meaningful differences. Each direction must have a distinct hero geometry, content hierarchy, navigation treatment, proof presentation, and scroll rhythm. 
Most theme’s opening section should be at least 100svh tall and presented as a complete first-screen landing page.
Each theme must use a different structural archetype.
No shared hero/content template may be reused across more than one theme.
Each theme must be implemented in its own namespaced HTML/CSS structure before combination.
The combined page should show one theme at a time, with clear navigation between full-screen directions.
Reject any direction that still looks similar when reduced to a thumbnail.

Each theme will have a hero panel (fullscreen desktop) at least 1 additional content panels, visible component choices, and three scrollable phone mockups. The goal is to give the user a lot of choices for visual direction. User will normally pick a few to explore deeper after the initial pass. This skill is for brand new surfaces, or for taking existing apps in an entirely new visual direction. (not for incremental changes)

## Required workflow

1. Run `$impeccable init` in the target directory to create a `PRODUCT.md` file if it doesn't already exist. If you can't run Impeccable, alert the user that you can't run impeccable and end the process.
2. Create a plan matrix, with 16 different themes. For each theme include a 
-title
-description, 2-4 sentences, describe the aura, emotions evoked anything distinct about this design that sets it apart or makes it novel
-Hero Page Geometry (3 words), (Full Bleed, SplitScreen, Image with small text box, collage, etc.)
-Content Panel Geometry Description (3 words)
-Scroll behavior
-Border behavior (shape, thickness, no borders, etc.)
-dominant visual element (or anything continuous throughout sections)
3. From this list of 16, choose the 8. Choose 3 safe ones that will be good and consistent, choose 3 that are the most distinct from those 3. Choose 2 longshots, that are a bit more out of the box.
4. Show the user the matrix of the 8 that you chose, and continue working (don't wait for their approval)
5. Create a theme-exploration folder.
6. Now generate landing pages for each theme. 
For each theme
  a. Use `$impeccable` to generate a theme, ask it to generate a new index.html(in theme-exploration folder) as a mockup for the theme, including a hero page(generally fullscreen), and an additional content panel (also generally fullscreen under the hero). so user can see if they like it. If designs require images, use placeholders from assets/images. Treat this like designing the top of a landing page.
  b. Once its generated, if the design't doesn't show a color palette, ask for a color palette. Show the palette at te bottom of the image
  c. Under the desktop view, mockup the mobile view of this theme. It should be shown inside a scrollable phone-shaped frame.
  d. Take pictures of the theme, a full size 1440×900 screenshot and a thumbnail size
  e. Review the theme for novelty. compare the full size screenshot to the last theme. Compare the thumbnail to all the other themes. If it has the same dominant silhouette as another theme, or looks to similar, reject the theme and try to regenerate it again, if it can't be done choose one of the rejected themes from the matrix.

7. Combine the theme html files into 1 larger theme_choice.html file, review to make sure each section isn't inheriting styles or scripts from other files.

## Bundled resources

- `assets/images/`: generic local SVG artwork. Transparent cutouts are for inline composition; wide backgrounds are for hero atmosphere and are intentionally replaceable.
- `assets/images/*.jpg`: a neutral local image library sourced from Unsplash, covering forest, lava, ocean, work, desert, and warrior contexts. Use `manifest.json` for source, photographer, and alt-text metadata; do not assign these images to a theme before a direction is chosen.
- `scripts/create_theme_choices.py`: copies the template and images to a destination.
- `scripts/download_theme_assets.mjs`: refreshes the local Unsplash image library from the pinned manifest when assets need to be re-downloaded.
- `scripts/sync_skill.mjs`: installs the current skill folder into the local Codex skills directory. Run it through the root npm script after changing this skill.
- `references/asset-contract.md`: path and replacement rules for reusable artwork.

## Output contract

Deliver a working `theme_choice.html`, local image references, and a short note naming the eight directions and the recommended direction. Keep all exploration choices visible outside the demo panels so the page can be used as a design decision surface.

## Updating the installed skill

From the repository root, run:

```bash
npm run sync
```

The script replaces only the installed `create-theme-choices` directory and preserves the source repository as the editable authority. Set `CODEX_HOME` to install into another Codex home. You can also run `node skills/create-theme-choices/scripts/sync_skill.mjs` directly.
