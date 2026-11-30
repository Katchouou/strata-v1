# Common Layout Foundation and Adaptive Reasoning

The existing layouts.md, measurements.json, screenshots, and react-workflow-regression.json remain the original references. Common Layout provides the base structure, and its coverage is not limited to the current four categories. Adding new layout categories does not change approved component appearance or measurement data.

## Classification

Direct Match means a reference pattern can reasonably carry the core task, reusing the applicable shell, region relationships, and components. Adapted Match means the task is similar but the regions, hierarchy, density, or component combination need adjustment; keep the applicable constraints and explain the changes. New Pattern means the existing patterns cannot reasonably carry the core flow, and a new structure must be derived. Classify by user, task, information architecture, action order, content type, and region dependencies, not by degree of visual similarity.

For example, task settings can be a Direct Match; an edit form that needs a live summary on the side can be an Adapted Match; a workbench for cross-object batch comparison, conflict resolution, and release review may be a New Pattern. The examples only help with classification; specific requirements still need to be verified.

## Inheritance

| Category | Current evidence and scope | How to use |
| --- | --- | --- |
| Global Invariants | Molar dark semantic tokens, real component APIs, consistency of synonymous icons, and standard component appearance, as confirmed by the README, component docs, and icon-policy | Inherited by all applicable Molar pages; explicit user changes are handled according to the approval policy |
| Pattern Constraints | Component sizes and roles specified in the Header/Navigation/SidePanel docs; panel position, node axis, and selection behavior within the workflow recipe | Inherited only when that pattern is adopted. ToolHeader and immersive tool pages have different roles and cannot be forced into the admin shell |
| Reference Measurements | 1440×900, x/y coordinates, sample content heights, the 241 on each side of the settings column, sample row counts | Used as check values for that viewport. 241 should be derived from the centering formula, not hard-coded for other widths |
| Flexible Regions | New patterns composed from tokens as allowed by the README, main content flexibility described in the original recipes, settings column max-width, and business replacement | Partitioning, content width, scroll relationships, and density may be adjusted without changing business meaning or existing specifications |
| Example Content | content placeholder text, team names, record counts, a selected or error row in the sample | Replace according to the business; don't force new tasks to carry over demo errors or fields |

The admin recipes' 20 margin, 52 Header, and 12 gap are the baseline of the confirmed admin pattern. That does not make them globally mandatory values for immersive tool pages or any future page. Identical measurements in a single sample do not prove a global specification. When information is insufficient, record the evidence gap and don't raise the specification level on your own.

## Derivation process

First determine the information and actions needed to complete the task, then keep the applicable shell and components, and design the hierarchy and dependencies of each region. Check one by one: primary and secondary actions, scanning order, information density, expansion for long content, independent scrolling, available space for popovers, different viewports, and the effect of states such as loading/error/expanded on sizes. When responsive breakpoints have no design basis, mark them as implementation assumptions and run verification; don't attribute them to Figma rules.

A Direct Match is usually AUTO APPLY. In an Adapted Match, local adaptations that don't change the task's meaning can be applied automatically, with the inherited constraints and differences recorded. Significant New Patterns, and changes to first-level navigation or core workflows, go to PROPOSE & CONFIRM: first complete the local structure that can be verified independently, then summarize the recommendation and alternatives in natural language. Permissions, security, irreversible consequences, or specification conflicts are handled as BLOCK / ESCALATE for the relevant parts.

When local cases are insufficient, follow the external research process in decision-engine.md. External patterns only help with reasoning about task structure and interaction; keep using Molar components and icons. Approving a page does not automatically approve a new Common Layout. Only when the user explicitly approves it as a reusable pattern are the applicable conditions, reference pages, component dependencies, rule version, and regression recorded, and it is then promoted to a formal Pattern.

## Acceptance check

Direct Match verifies real imports, matching regions and measurements, and the full path of the core task. Adapted Match verifies which constraints remain in effect, where things were adjusted for the business, and scrolling and action reachability under high density/long text/error states. New Pattern verifies goal fit, research evidence, solution comparison, approval boundaries, and unapproved status. All three scenarios evaluate Design Goal/UX and provide runtime checks; for unapproved new interactions, only an isolated Proposal may be made, which must not change existing pages or public APIs.
