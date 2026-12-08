---
name: Ôn thi IT1110E
description: Calm, docs-like practice room for Python exam prep — teal-ink shell, paper ground, doctest-green code wells.
colors:
  paper: "#f3f5f4"
  surface: "#fbfcfb"
  surface-2: "#e9eeec"
  border: "#d3dcd9"
  border-strong: "#7f918b"
  ink: "#142228"
  ink-muted: "#4b5c61"
  shell-teal-ink: "#12343f"
  shell-text: "#e6f0ee"
  accent-teal: "#0b6b6b"
  accent-teal-hover: "#085757"
  accent-soft: "#dceeeb"
  mark-python-yellow: "#f2c230"
  success: "#1b7339"
  danger: "#b42318"
  warning: "#c27c0e"
  code-well: "#eef5e6"
  code-gutter: "#e5eedb"
  dark-paper: "#0d171b"
  dark-surface: "#132126"
  dark-shell: "#0f2b33"
  dark-ink: "#e2ecea"
  dark-accent: "#4cc0b8"
  dark-mark: "#f5cd4a"
  dark-code-well: "#0f1d17"
typography:
  page-title:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  section-title:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
  code:
    fontFamily: "JetBrains Mono Variable, ui-monospace, Consolas, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  xs: "4px"
  sm: "6px"
  md: "8px"
  lg: "10px"
  pill: "999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "6": "24px"
  "8": "32px"
  "12": "48px"
  "16": "64px"
components:
  button-primary:
    backgroundColor: "{colors.accent-teal}"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.accent-teal-hover}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "40px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "24px"
  topbar:
    backgroundColor: "{colors.shell-teal-ink}"
    textColor: "{colors.shell-text}"
    height: "56px"
  code-well:
    backgroundColor: "{colors.code-well}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
---

# Design System: Ôn thi IT1110E

Source of truth for values: `src/styles/tokens.css` (CSS custom properties, light on `:root`, dark on `[data-theme='dark']`). This file explains them; if the two disagree, tokens.css wins and this file is stale.

## Overview

**North star: "the Python docs, not the Moodle course page."** The student already reads docs.python.org-style documentation; the app borrows that tradition's calm — a dark teal-ink header, a quiet paper ground, and code that always sits in the same pale-green *doctest well* — and refuses both the white-page-blue-link LMS look of the school's Moodle and the neon-on-black "hacker IDE" look.

Mode: **Operate** (a tool the student works in for long sessions). Expression lives in four things only: type, palette, density, and one signature move. Layout, navigation and controls stay standard web components.

**Signature move:** *the yellow mark + the doctest well.* Python yellow appears in exactly two places — the brand glyph and the 3px underline marking where you are in the nav (and the skip link / shell focus ring). Every piece of code (editor, sample I/O, inline `code`, test output) lives in the same green-tinted well, so code is findable at a glance on every page.

### How this was decided (process record)

1. **ui-ux-pro-max** (`--design-system`, query "education coding practice exam focused calm", dials variance 3 / motion 2 / density 6) returned: style **Minimalism & Swiss Style** (light + dark supported, low a11y risk), palette "code green + difficulty amber on dark" (#22C55E / #059669 / #D97706 on #0F172A), Inter, subtle 150–250ms hovers, "avoid pure white backgrounds". Typography search returned **Developer Mono: JetBrains Mono + IBM Plex Sans** as the top pairing for code-heavy tools. Kept: Swiss minimalism, JetBrains Mono for code, green family for code, amber for warning, no pure white, motion 150–250ms, the pre-delivery checklist. Changed: the literal palette (neon green on slate is the generic dark-dev look and fails as a light theme) and the UI face (see Typography).
2. **impeccable** (`context` → no PRODUCT.md/DESIGN.md → `init` → `new-work` world path → `concept-seed --scope direction --mode operate`). The roll ran **degraded** (telemetry off: no catalog challengers, no quality-bar boards). Seven grounded candidates from the student's world, by resonance: 1 vở ô ly + mực tím (school notebook, purple ink), 2 giấy thi (exam answer sheet), 3 the exam-schedule notice board, **4 the Python documentation tradition (classic Sphinx docs)**, 5 Hà Nội enamel street-name plates, 6 SGK textbook covers, 7 HUST campus red brick. The seed assigned **#4** (seed: 7c7795d6056eb6bd). Direction contract lives in `.impeccable/surfaces/src-components-appshell-tsx.md`.
3. **My calls (no user available to answer; implementer subagent):** PRODUCT.md written from the spec with assumptions marked; the decision page / question round was skipped (nobody could answer it) and the assigned direction was built as-is; app name "Ôn thi IT1110E"; light/dark default follows `prefers-color-scheme`; finish review and documentation done in-thread instead of spawning the shipped reviewer/documenter agents (the task forbids subagents).

## Colors

Strategy: **Restrained with a committed shell** — tinted neutrals, one teal accent for action/selection, a coloured header that owns the top of every screen, and state colours only where they carry meaning. All pairs below are checked ≥4.5:1 (text) or ≥3:1 (non-text) in both themes (120 pairs, script in task-6 report).

### Primary
- **Accent teal** `--color-accent` #0b6b6b (dark #4cc0b8): primary buttons, links (`--color-accent-text`), selection, focus ring, progress. Never decoration.

### Secondary
- **Python yellow (the mark)** `--color-mark` #f2c230 (dark #f5cd4a): active-nav underline, brand glyph, skip link, focus ring inside the shell. Never on paper/surface as text, never for warnings.

### Neutral
- Paper `--color-bg` #f3f5f4 / #0d171b; surface `--color-surface` #fbfcfb / #132126; second layer `--color-surface-2` (toolbars, panel headers, ring track); borders `--color-border` (hairlines) and `--color-border-strong` (input/control boundaries, ≥3:1).
- Ink `--color-text`, `--color-text-muted`, `--color-text-subtle` — all ≥4.5:1 on bg, surface and surface-2.
- Shell `--color-shell` #12343f / #0f2b33 with `--color-shell-text` / `--color-shell-muted`.

### States
`--color-{success,danger,warning,info}` each with `-soft` (fill) and `-text` (text on soft or paper). Exam timer: `--color-timer`, and when ≤10 min `--color-timer-warning` on `--color-timer-warning-bg` (danger family — pair it with a text/icon change, never colour alone).

### Code / editor tokens (for the CodeMirror theme)
`--code-bg, --code-border, --code-text, --code-gutter-bg, --code-gutter-text, --code-gutter-border, --code-active-line, --code-active-gutter, --code-selection, --code-cursor, --code-match` and syntax roles `--syntax-{keyword,string,number,comment,function,definition,builtin,constant,operator,punctuation,variable,invalid}`. Keyword is a purple (a nod to *mực tím*, the purple school ink); every syntax colour is ≥4.5:1 on the well in both themes. Build the CodeMirror theme with `EditorView.theme({...})` reading `var(--code-*)` so it switches with `data-theme` without re-creating the editor.

### Named Rules
- **One yellow.** Yellow means "you are here / this is the app". Nothing else gets it.
- **Code lives in the well.** Any monospace code text sits on `--code-bg`. Monospace outside a well is only for figures (timers, scores, counts, the course code).

## Typography

- **UI + reading: Be Vietnam Pro** (400/500/600/700, `@fontsource/be-vietnam-pro`). Deviation from ui-ux-pro-max's IBM Plex Sans, on product grounds: it is drawn by Vietnamese designers for Vietnamese stacked diacritics (ổ, ệ, ử render cleanly at 14px), it reads well in long English statements, and impeccable flags IBM Plex as an overused default.
- **Code, timers, figures: JetBrains Mono Variable** (`@fontsource-variable/jetbrains-mono`), ligatures off, tabular figures. Has Vietnamese glyphs too.
- Both self-hosted; Vite bundles the woff2 files, so the app works offline after first load.

### Hierarchy
Fixed rem scale, ratio ≈1.2: 12 (badges) · 14 (labels, code) · 16 (body, statements) · 18 · 22 (panel titles) · 28 (page h1) · 34 (dashboard headline). Body line-height 1.6, headings 1.25, prose measure 70ch. Headings use `text-wrap: balance`.

## Layout

- 4px spacing scale `--space-1…16`. More space above a heading than below.
- Container `--container` 1200px, page padding 32/24 (mobile 24/16), via `.page`. Pages that need full-bleed (Solve split pane, ExamRoom) skip `.page` and fill `.shell__main` (a flex column, `flex: 1`).
- Header `--header-h` 56px, sticky. ≤720px the nav drops to its own full-width row of four equal tabs.
- z-index: header 20, overlay 40, toast 60.

## Elevation & Depth

Hairline borders do most of the separation; shadows are soft and offset, tinted with shell ink (`--shadow-1` resting cards/buttons, `--shadow-2` hover, `--shadow-3` popovers/dialogs). Dark theme uses black shadows and relies more on surface steps.

## Shapes

Radii `--radius-xs` 4 (inline code, kbd, nav mark), `--radius-sm` 6 (small buttons, focus), `--radius-md` 8 (buttons, wells, inputs), `--radius-lg` 10 (cards), pill (badges).

## Components

### Buttons (`src/components/ui/Button.tsx`)
`primary` (one per screen: Nộp bài / Bắt đầu), `secondary` (Chạy thử), `ghost` (tertiary), `danger` (kết thúc thi, xoá). Sizes sm 32 / md 40 / lg 48. `loading` shows a spinner, disables, sets `aria-busy`. Use `buttonClass()` on a `<Link>` when the action navigates.

### Badges (`Badge.tsx`)
Tones neutral / accent / success / danger / warning / info, `mono` for figures. Always text, never colour alone. Suggested mapping: easy → success, medium → warning, hard → danger; Passed → success, Wrong Answer / Runtime Error → danger, TLE → warning.

### Cards (`Card.tsx`)
Surface + hairline + `--shadow-1`, padding none/sm/md; `interactive` adds a 1px lift for clickable cards. Never nest cards.

### Progress ring (`ProgressRing.tsx`)
`role="progressbar"` with an explicit Vietnamese `label`; value 0..1; mono figure inside. Use only next to the real count it summarises (e.g. "3/8 bài"), not as decoration.

### Navigation (`AppShell.tsx`)
Teal-ink top bar: brand glyph + "Ôn thi IT1110E", four links (Tổng quan `/`, Chuyên đề `/chuong` — also active on `/bai/*`, Thi thử `/thi`, Lịch sử `/lich-su`), theme toggle. Active link: `aria-current="page"`, white semibold text and the yellow underline. Skip link "Bỏ qua tới nội dung"; focus moves to `<main>` after each route change.

### Theme toggle (`ThemeToggle.tsx`, `src/theme.ts`)
Stores `'light'|'dark'` under `it1110e:v1:theme`; with no stored choice it follows `prefers-color-scheme` live. An inline script in `index.html` applies the theme before first paint. Switching crossfades colours for 240ms (off under reduced motion).

## Motion

Durations `--dur-fast` 120 / `--dur-base` 180 / `--dur-slow` 240ms; `--ease-out` expo-out for arrivals. Motion only for state (hover, nav mark, theme crossfade, ring fill). No page-load choreography. `prefers-reduced-motion` zeroes the duration tokens and clamps all animation/transition globally.

## Do's and Don'ts

### Do:
- Use semantic tokens only; never raw hex in components.
- Keep one primary button per screen.
- Put every code fragment in the doctest well; use mono + tabular figures for timers and scores.
- Pair every state colour with words or an icon.

### Don't:
- Don't use yellow for anything but the mark.
- Don't add gradients, glass, glow, emoji icons, eyebrow/kicker labels above headings, or a coloured bar down one side of a card.
- Don't use pure white (`#fff`) as the page ground.
- Don't style the shell like a terminal or IDE; the controls stay ordinary web controls.
