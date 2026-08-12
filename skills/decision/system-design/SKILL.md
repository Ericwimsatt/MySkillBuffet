---
name: system-design
description: Generate and compare viable system-design alternatives using prior art, explicit dependencies, blast radius, and appropriate diagrams. Use only through $decision for architecture and technical design choices.
---

# System Design

Develop a small set of viable architecture choices. This subskill is only for system-design decisions and is routed by `$decision`.

## Workflow

1. Frame the problem, invariants, constraints, scale, failure tolerance, data sensitivity, and success criteria.
2. Brainstorm possible approaches, then review prior art before narrowing. Examine at least 5–6 relevant projects, products, standards, or published implementations. Prefer primary documentation or source repositories. Capture what each uses, why it fits that context, and what does or does not transfer.
3. Create a comparison table of 2–5 viable options. Do not include an option merely for variety: omit routes that fail a hard constraint or are not realistically implementable. An option may be novel if it is viable and the reasoning is explicit.
4. For each option, document the fields below. Estimate blast radius qualitatively (small/medium/large) and explain what would change.
5. Recommend one option, state the key tradeoff, and identify evidence that would change the recommendation.
6. Pass the options to `$multi-choice-cycler`. Use cards that occupy roughly 1/2–3/4 of the horizontal viewport so each option is easy to digest. For small decisions, simplify the card and use a smaller layout while retaining essential fields.

## Required choice fields

Each option must include:

- **Descriptive label** and concise description of the approach.
- **Prior art**: which reviewed project(s) use the technique and why it makes sense there; distinguish evidence from inference.
- **Dependencies**: new dependencies introduced and existing dependencies that can be removed.
- **Cost/blast radius**: estimated effort, operational cost where relevant, affected areas, migration scope, and risk.
- **Detailed change**: concrete components, interfaces, data/state changes, rollout and testing implications.
- **Diagram** when relationships or flow are materially easier to understand visually. Choose the fitting form: Mermaid sequence diagram, flow/graph, entity-relationship diagram, deployment diagram, or another concise system diagram.
- **Tradeoffs**, rejected concerns, and recommendation status.

## Output shape

```yaml
SYSTEM_DESIGN_CHOICES:
  problem: ...
  prior_art_review:
    - project: ...
      technique: ...
      why_it_makes_sense: ...
      source: ...
  options:
    - id: ...
      label: ...
      approach: ...
      prior_art: []
      dependencies:
        add: []
        remove: []
      cost_and_blast_radius:
        size: small | medium | large
        estimate: ...
        affected_areas: []
      detailed_change: ...
      diagram:
        type: ...
        mermaid: ...
      pros: []
      cons: []
      viable: true
  recommendation:
    id: ...
    why: ...
    what_would_change_it: ...
```
