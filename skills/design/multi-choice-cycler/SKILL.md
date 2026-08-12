---
name: multi-choice-cycler
description: Display multiple design or product options for comparison. Use a body-level fixed control bar for full-screen landing-page choices, or a responsive grid with minimize and carousel controls for component and system-design options.
---

# Multi-Choice Cycler

Present several alternatives without making the switching UI part of the design being evaluated. Choose the display mode from the content and viewport.

## Full-screen landing-page mode

Use `assets/templates/fullscreen-choice-display.html` as the base. Every full-screen option must first be emitted as its own standalone HTML file. Opening that file directly must render the complete landing page without the viewer, wrapper, or choice controls. The viewer then loads those files as full-viewport iframes, keeping each page’s document, styles, scripts, and fixed UI independent. Keep the controls in the viewer’s body-level `.choice-display-chrome` element. The chrome is fixed, visually isolated, and outside the landing-page content flow; do not let landing-page selectors style or position it.

The template uses vanilla HTML, CSS, and JavaScript and works without a build step or external dependency. Replace the example `choices` data with `{ id, title, src }` records pointing to the standalone files. A small inline `html` fallback is supported for quick prototypes, but it is not the required landing-page output. Preserve the navigation behavior:

- `h` moves left;
- `l` moves right;
- left and right arrow buttons do the same;
- `Home` and `End` jump to the first and last choice;
- controls expose an accessible label, current position, and focus state.

Use `aria-live` sparingly for the position indicator and ensure inactive panels are hidden from the accessibility tree. If a landing page needs its own fixed UI, namespace it and keep it below the choice-display chrome’s stacking context.

## Non-full-screen mode

Use a responsive grid by default. Each card should support:

- `Minimize` to reduce an option to its title and status;
- `Discard` to remove an option from the active comparison without deleting its source data;
- restore controls so minimized or discarded options can be reconsidered;
- an active-count indicator and a clear reset action;
- keyboard-focusable controls and a visible selected state.

For complex system-design choices, size each active option to roughly 50–75vw (with a sensible max width) so the full explanation, prior art, dependency list, blast-radius estimate, detailed change, and diagram remain digestible. Use the smaller responsive card size for simple decisions or short options. Do not force every decision into the large format.

Measure the rendered grid after content and fonts load. If the active cards would occupy more than half the viewport vertically, switch the grid into a horizontal carousel with snap points and previous/next controls. A horizontal carousel is allowed for this mode; ordinary card content must not create accidental horizontal overflow outside the intentional carousel region. If the agent has a stronger context-specific layout, it may use one, but it must retain the same minimize, discard, restore, and density safeguards.

## Workflow

1. Identify whether the options are immersive landing pages or compact alternatives.
2. Select full-screen or responsive-grid mode.
3. Create and test each standalone full-screen HTML file independently.
4. Point the viewer at those files with relative `src` paths. Keep option documents isolated so styles and scripts do not leak between choices.
5. Preserve source data separately from visible state. Minimize and discard are presentation state, not destructive edits.
6. Test standalone pages and the viewer: keyboard navigation, arrow controls, focus order, reduced motion, narrow widths, long titles, and the carousel threshold.

## Output contract

Deliver standalone HTML files for full-screen options plus a static viewer HTML file with local CSS/JS or instructions showing exactly how the consuming agent should add options. State which display mode was used and how users can restore minimized or discarded choices.
