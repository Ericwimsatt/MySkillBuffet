---
name: general
description: Explore general product, naming, process, prioritization, and other non-UI/non-system decisions with diverse viable options, explicit pros and cons, and a recommendation. Use only through $decision.
---

# General Decision

Generate a diverse, viable set of alternatives for decisions that are neither specifically UI nor system design. This subskill is only routed by `$decision`.

## Workflow

1. Restate the problem, desired outcome, constraints, audience, and decision criteria.
2. Brainstorm broadly, then narrow to 2–5 genuinely different viable options. Include a route only if it could reasonably work; record why obvious alternatives were excluded.
3. For each option, give a descriptive label, approach, best-fit conditions, pros, cons, risks, cost or effort, and meaningful consequences. Add a diagram when it clarifies a process, hierarchy, or relationship; diagrams are optional.
4. Recommend one option and say what evidence or changed constraint would alter the recommendation.
5. Pass the result to `$multi-choice-cycler`. Use compact cards for simple decisions and larger cards when the options need more explanation.

## Output shape

```yaml
GENERAL_CHOICES:
  problem: ...
  options:
    - id: ...
      label: ...
      approach: ...
      best_fit: ...
      pros: []
      cons: []
      risks: []
      cost_or_effort: ...
      consequences: ...
      diagram: optional
      viable: true
  recommendation:
    id: ...
    why: ...
    what_would_change_it: ...
```
