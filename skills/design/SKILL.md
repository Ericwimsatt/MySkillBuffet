---
name: design
description: Route design requests to the appropriate visual workflow. Use for creating landing-page directions, selecting among design options, displaying multiple choices, adapting interfaces to mobile, or doing these in sequence.
---

# Design

Use this skill as the entry point for visual design work. Route to the narrowest child workflow and preserve the user’s original requirements when handing off.

## Routing

- For selecting a diverse set of UI directions from a matrix, invoke `$decision` and classify the request as UI.
- For creating a brand-new landing-page direction or implementing selected directions, invoke `$landing-page`.
- For visually comparing alternatives side by side or mixing layout, palette, and typography in a live preview, invoke `$design-chooser`.
- For displaying multiple full-screen or component-level options, invoke `$multi-choice-cycler`.
- For adapting an existing desktop interface or design to phones, invoke `$adapt-to-mobile`.
- If the user wants exploration and mobile adaptation, use `$decision` for the UI choice, then `$landing-page`, then `$adapt-to-mobile`.
- If the request is ambiguous, use the project context: an existing interface means mobile adaptation; a new or undefined surface means theme exploration.

Do not duplicate the child skills’ detailed workflows here. Pass through the user’s requirements, target directory, existing assets, and any relevant design constraints. Keep the child workflow’s output contract and validation requirements intact.

## Examples

- “Give me eight directions for this new landing page” → `$decision` (UI), then `$landing-page`
- “Let me try different layouts and fonts together and compare my favorites” → `$design-chooser`
- “Show me several component alternatives” → `$multi-choice-cycler`
- “Make this dashboard work well on mobile” → `$adapt-to-mobile`
- “Explore a few directions, then make the chosen one responsive” → `$decision` (UI), `$landing-page`, followed by `$adapt-to-mobile`
