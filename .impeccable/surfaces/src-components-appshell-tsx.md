---
version: 1
slug: "src-components-appshell-tsx"
primary_target: "src/components/AppShell.tsx"
related_targets: ["src/styles/tokens.css"]
---

# App shell (Operate)

Scope: global shell (top bar, nav, theme toggle) and the design tokens every page inherits. Mode: Operate. Audience: one HUST student practising IT1110E Python in long desk sessions. Constraints: Vietnamese UI chrome, English problem statements, light + dark, offline fonts, WCAG AA.

## Direction contract

THESIS: The shell is the Python documentation tradition (classic Sphinx docs the student reads daily), not a Moodle course page: a dark teal-ink header, quiet paper ground, and code that always lives in the same pale-green doctest well. Refuses the white-page-with-blue-links LMS and the neon-on-black "hacker" IDE.

OWN-WORLD: Deep teal-ink header (#12343F light / #0A1519 dark), cool paper ground, teal primary (#0B6B6B), Python yellow (#F2C230) reserved for the active-location mark and the brand glyph, doctest-green code wells. Be Vietnam Pro for UI and reading, JetBrains Mono for code, timers and figures. 6–10px radii, hairline borders, soft offset shadows.

STORY: Student opens the app, sees where they are (yellow mark), picks a chapter or the mock exam, and code always looks the same everywhere.

FIRST VIEWPORT: 56px teal-ink top bar: brand glyph + "Ôn thi IT1110E" left, four nav links (Tổng quan, Chuyên đề, Thi thử, Lịch sử) with a 3px yellow underline on the active one, theme toggle right. Below, page title on paper ground in a 1200px container.

FORM: seed: 7c7795d6056eb6bd — grounded candidate 4 of 7 (Python docs tradition), degraded roll, no challengers.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
