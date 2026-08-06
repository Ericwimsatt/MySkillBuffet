---
name: design
description: Route design requests to the appropriate visual workflow. Use for creating new visual directions, adapting existing interfaces to mobile, or doing both in sequence.
---

# Design

Use this skill as the entry point for visual design work. Route to the narrowest child workflow and preserve the user’s original requirements when handing off.

## Routing

- For a brand-new visual direction, multiple theme options, or a visual-language exploration, invoke `$create-theme-choices`.
- For adapting an existing desktop interface or design to phones, invoke `$adapt-to-mobile`.
- If the user wants both, invoke `$create-theme-choices` first. After a direction is selected, invoke `$adapt-to-mobile` to audit and refine the chosen direction for phones.
- If the request is ambiguous, use the project context: an existing interface means mobile adaptation; a new or undefined surface means theme exploration.

Do not duplicate the child skills’ detailed workflows here. Pass through the user’s requirements, target directory, existing assets, and any relevant design constraints. Keep the child workflow’s output contract and validation requirements intact.

## Examples

- “Give me eight directions for this new landing page” → `$create-theme-choices`
- “Make this dashboard work well on mobile” → `$adapt-to-mobile`
- “Explore a few directions, then make the chosen one responsive” → `$create-theme-choices`, followed by `$adapt-to-mobile`
