---
name: design-chooser
description: Present visual design alternatives in a live chooser with collapsible controls and multiple simultaneous previews. Use for comparing or mixing layouts, palettes, typography, component treatments, and other visual directions before the user selects a design.
---

# Design Chooser

Use this for visual decisions. For strategy, architecture, and other nonvisual decisions, use the applicable decision workflow. This offshoot of Chooser inherits its emphasis on meaningful diversity and stable option IDs. The user can explore the full set and make their own selection.

1. Use the supplied options or design a set of materially distinct choices for the requested axes. Carry through any explicitly supplied options. Use the same representative content and states across variants so the visual differences are easy to judge. Include only axes relevant to the brief.
2. Copy the entire [chooser shell](assets/chooser/index.html) directory into the project as a separate preview surface. Populate [options.js](assets/chooser/options.js) with project options and replace [preview.html](assets/chooser/preview.html) with the real design fixture. Reuse the shell and preview adapter.
3. Default to one independently adjustable selector per axis. For typography, curate heading/body font pairs and expose relevant weight, size, and leading choices separately. Use weights supported by the supplied font files. Give meaningful layout and palette differences names the user can recognize in the copied selection.
4. Verify that changing any selector updates the live design while pinned previews retain their settings. Check the panel toggle, simultaneous previews, copy, and the phone and desktop viewport presets. Open at least one standalone preview and verify that it matches the selection and responds to the browser viewport.
5. Give the user the live chooser link and point out **Pin preview**, **Design controls**, and **Copy selection**. Stop at the design review unless the user also requests implementation. Hand off any final selection with stable IDs and the visual details the implementation needs.

## Plug in a design

- In `options.js`, set `title`, `preview`, and `groups`. Each group has a unique `id`, a `label`, a `default` matching an option ID, and an `options` array. Each option has an `id` and `label`. Keep IDs stable for links.
- The preview adapter puts the selected option ID in a root attribute such as `data-layout="split"`. An option can also provide `vars` with CSS custom properties such as `{'--paper': '#fcfaf5'}` and `swatches` for the palette samples shown under that selector. Keep variables owned by one axis when possible.
- For structural changes, use root attributes to change the layout in one fixture, or set `src` on individual layout options to point to distinct preview documents. Each preview document must load the shared `options.js` followed by `preview.js` using classic deferred scripts and resolve both relative to itself. Use same-origin preview paths. Keep project assets inside the preview documents.
- For complete fixed designs, a single group with one option per design can point to separate documents. For a mix-and-match study, keep the other axes available across all layouts. Preview paths can contain a query string. The URL fragment carries chooser settings.
- The bundled fixture is illustrative. Replace its content, options, and assets before presenting a project chooser. The shell opens directly as HTML for static fixtures. Use the project's local preview server when assets or application behavior require HTTP, and deliver its chooser URL.
