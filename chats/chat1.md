# CleanMyMac Research Project

_Started 2026-04-23 19:26 UTC_

---

## User

List all the features and views of CleanMyMac by Setapp via research. We will make our own but we start as with many projects by cloning something already good as our starting point for OSS software: then mockup how this looks with short explainers for each feature so we can then fan out the delegation to agents afterwards. Show states for UI pre, review, during and after.

## Assistant

I'll research CleanMyMac's features and views, then create original wireframes for an open-source alternative. I won't recreate their branded UI — instead I'll design our own visual language while covering the same feature surface area.

_[tool: update_todos]_

_[tool: web_search]_

_[tool: web_search]_

I have enough research. Let me now lay out the plan and build the wireframes. I'll snip the older exploration tool output after building.

_[tool: snip]_

I'll plan out the design system and build the wireframes now. Aesthetic: **low-fi hand-sketched wireframe** — off-white paper tone, ink black, one warm accent (burnt orange oklch) for interactive highlights, Caveat for handwritten notes + Kalam for labels + JetBrains Mono for data/file paths. Clean sketchy borders via dashed/wavy strokes.

App name is **CleanMYmacFree** — original OSS alternative, not a CleanMyMac clone. Six modules, each with pre → during → review → after states.

_[tool: copy_starter_component]_

Now I'll write the wireframe components. I'll split into a few files to keep things manageable.

_[tool: write_file]_

Now I'll build the main wireframe file with all six modules and their states.

_[tool: write_file]_

_[tool: snip]_

_[tool: write_file]_

_[tool: snip]_

_[tool: done]_

_[tool: snip]_

_[tool: fork_verifier_agent]_

Laid out **CleanMYmacFree** wireframes as a pan/zoom canvas with 6 sections:

- **Feature map** — the 8-module inventory + guiding principles (local-first, transparent, undoable, OSS-auditable)
- **Onboarding + Menu bar** — first-run permissions, ambient system monitor
- **Smart Care** — all 4 states: pre-scan → scanning → review → after
- **Cleanup** — pre-scan + two-pane review with file drill-down
- **Protection** — pre-scan (monitor toggles, scan depth) + review with red threat surfacing
- **Performance** — pre-run (live vitals + tasks) + after (recap + heavy consumers)
- **Other modules** — Applications, Space Lens, Cloud Cleanup, My Clutter, Settings

Each artboard has a short `note` explainer for agent handoff. Low-fi sketch aesthetic: paper tone + ink + single burnt-orange accent, Caveat/Kalam/JetBrains Mono, dashed borders, striped placeholders instead of drawn icons.

**Ready to delegate** — drag artboards to reorder, double-click to focus fullscreen. Let me know which modules to deepen first (e.g. full state-set for Cleanup/Protection, or novel interaction variants).

## User

OK perfect - How do i get things out of Claude Design now though? Concise answer.

## Assistant

A few options depending on what you want:

- **Download the project** — grab a zip of all files (HTML, CSS, JSX). Good for self-hosting or archiving.
- **Save as standalone HTML** — bundles everything into one offline-ready `.html` file you can share or open anywhere.
- **Save as PDF** — print-ready export, good for reviews/handoff docs.
- **Export as PPTX** — if you want the wireframes as slides in PowerPoint/Keynote.
- **Send to Canva** — opens the design in an editable Canva file.
- **Handoff to Claude Code** — packages the project for a developer to pick up and build.

Which one do you want? I'll kick it off.

