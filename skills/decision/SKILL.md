---
name: decision
description: Route a problem to the right decision-making workflow and always present viable alternatives through multi-choice-cycler. Use for UI, system-design, or general product and technical decisions.
---

# Decision

Turn a problem into a small, useful set of alternatives the user can compare. This is a router, not an implementation skill: finish by invoking `$multi-choice-cycler` and presenting the options to the user.

## Workflow

1. Start from the problem, desired outcome, constraints, and what is already known. State assumptions that materially affect the choices.
2. Classify the decision as exactly one of:
   - **UI**: visual direction, interaction, layout, component, or design-system choice → `$force-ui-choice`.
   - **System design**: architecture, data flow, infrastructure, integration, storage, API, or reliability choice → `$system-design`.
   - **General**: naming, product, process, content, prioritization, or another decision without a stronger specialized route → `$general`.
3. Invoke only the matching subskill. These subskills are internal to this router and should not be invoked as standalone workflows.
4. Pass the subskill’s resulting options to `$multi-choice-cycler`. Preserve its density rules, keyboard behavior, minimize/discard/restore controls, and responsive presentation.
5. Always make a recommendation. Explain it separately from neutral option descriptions and identify what evidence would change it.
6. Stop after the choice display and recommendation unless the user explicitly asks to implement the selected option.

## Choice-display contract

Every decision must end with a choice display containing a descriptive label, approach description, tradeoffs, recommendation status, and enough implementation detail to make the decision concrete. Match display density to the decision: use larger, digestible cards for complex choices and compact cards for small choices.

## Routing examples

- “Which onboarding layout should we build?” → `$force-ui-choice` → `$multi-choice-cycler`
- “Should this app use a queue or synchronous calls?” → `$system-design` → `$multi-choice-cycler`
- “What are good names for this feature?” → `$general` → `$multi-choice-cycler`
