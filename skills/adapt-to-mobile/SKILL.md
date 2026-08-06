---
name: adapt-to-mobile
description: Adapt an existing desktop web interface or design for phones while preserving its visual identity, hierarchy, content purpose, and core functionality. Use when a user wants a coherent mobile layout, responsive implementation, or mobile design review of an existing surface; do not use for inventing a new visual direction from scratch.
---

# Adapt to Mobile

Adapt the existing surface as a deliberate mobile composition. The result should feel like the same product and design system on a phone, not a shrunken desktop page and not a disconnected redesign.

## Principles

- Preserve the design grammar: palette and color roles, type relationships, imagery, motif, material language,  elevation, and component voice.
- Preserve the purpose and hierarchy before preserving geometry. A desktop split, rail, or dense grid may become a stack, carousel, or disclosure pattern when that better serves the same intent.
- Treat mobile as a re-composition, not a scale transform. Change crop, order, grouping, spacing, alignment, and interaction patterns when necessary, while keeping recognizable anchors.
- Inventory all desktop content and define a priority ladder before hiding anything. Keep the primary task, essential proof, status, and recovery paths available; defer secondary detail through disclosure, tabs, accordions, or a deeper route rather than silently deleting it.
- Never introduce horizontal scrolling for ordinary content. Handle long labels, tables, code, media, and controls intentionally instead of allowing accidental overflow.
- Design for touch and one-handed use: comfortable targets, visible pressed/focus states, adequate spacing, reachable primary actions, and no essential control hidden behind a thumb-awkward corner or gesture-only affordance.
- Respect real phone constraints: safe areas, dynamic viewport units, browser chrome, notches, keyboard appearance, text zoom, reduced motion, contrast, and orientation changes.
- Keep mobile simpler and quieter, but do not sacrifice functionality merely to make the screen sparse. Use progressive disclosure and mobile-native patterns instead of compressed desktop controls.
- Prefer fluid behavior between breakpoints. Add breakpoints for genuine changes in composition, not dancing around magic numbers

## Workflow

1. Inspect the existing implementation and run it if possible. Identify the entry point, styling system, responsive rules, assets, routes, and any existing mobile behavior. If a visual design or screenshot is provided instead of code, document the source dimensions and assumptions.

2. If the interface work is being done in a web project, run `$impeccable init` in the target directory when available and read the resulting `PRODUCT.md`. Use `$impeccable` for the visual and UX audit when available. If it cannot run, continue with the audit below and tell the user in the handoff; do not turn a missing optional tool into a dead end.

3. Make a desktop-to-mobile inventory before editing:
   - content and actions, ranked primary / supporting / secondary;
   - desktop geometry and its intended mobile transformation;
   - visual anchors that must survive;
   - elements that may reorder, collapse, defer, or become scrollable;
   - states and edge cases: loading, empty, error, long text, permissions, and destructive actions.

4. Establish a small breakpoint strategy from the content. Cover at least a narrow phone and a wide phone, and add a tablet/desktop boundary only where composition changes. Prefer CSS functions such as `clamp()`, flexible grids, intrinsic sizing, and container queries when they reduce brittle overrides.

5. Implement the largest structural changes first: page flow, column-to-stack changes, navigation, hero/media treatment, dense data, and action placement. Then refine sizing, type, spacing, cropping, borders, shadows, and motion. Keep selectors and component boundaries maintainable; avoid a phone-only duplicate DOM unless the interaction or semantics truly require it.

6. Adapt common desktop patterns deliberately:
   - horizontal splits usually become an intentional vertical sequence, with the most important side first;
   - wide navigation becomes a discoverable menu, compact bar, or bottom-reachable action pattern;
   - dense grids become a priority-ordered list, cards, summary-plus-detail, or an explicitly scrollable data region;
   - side panels become inline sections, disclosures, sheets, or a clearly reachable secondary route;
   - oversized media keeps its focal subject through a tested crop, not a blind `cover` rule;
   - hover-only meaning becomes visible text, focus, pressed, or touch-safe feedback.

7. Keep the primary action easy to find without making every action sticky. If using fixed or sticky UI, account for safe-area insets, content occlusion, keyboard behavior, and dismissal. Keep persistent actions visually subordinate to the content when that matches the desktop intent.

8. Validate behavior and visual coherence at representative widths, including narrow and wide phones. Check for overflow, clipped content, collapsed controls, unreadable type, poor image crops, excessive scrolling, unreachable actions, fixed-element occlusion, focus order, keyboard navigation, text zoom, reduced motion, and contrast. Test long labels and the non-happy-path states, not only the ideal screenshot.

9. Compare desktop and mobile side by side at the key breakpoint. For every meaningful divergence, be able to state what was preserved, what changed, and why. Remove incidental desktop residue: dead spacing, hover instructions, duplicate controls, unused wrappers, and overrides that only mask a layout problem.

## Output contract

Deliver the adapted implementation or design artifact in the project’s existing conventions. Include:

- a working phone layout with no accidental horizontal scrolling;
- preserved primary content, task flow, and visual identity;
- intentional treatment for secondary content and non-happy-path states;
- responsive behavior between the tested widths, not only one phone screenshot;
- a short handoff noting tested widths, structural transformations, accessibility/interaction checks, and any known limitations or intentionally deferred behavior.

If the user asked for a design guide rather than code changes, produce the inventory, mobile transformation plan, breakpoint rationale, and validation checklist instead of modifying the project.

## Scope boundary

This skill covers mobile information architecture, visual adaptation, responsive layout, and interaction affordances. Do not invent backend behavior, rewrite product requirements, or remove functionality without making the tradeoff explicit. If a mobile change requires a new API, route, or major product decision, identify it as a dependency and keep the design usable with the existing behavior where possible.
