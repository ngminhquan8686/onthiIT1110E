---
name: Ôn thi IT1110E
description: Docs-calm practice room with a pixel-art climb — teal-ink shell, dotted paper ground, doctest-green code wells, a pixel layer (chapter glyphs, the snake, the mountain) and Python yellow for “how far you've climbed”.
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
  lg: "12px"
  xl: "16px"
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
    padding: "20px-24px"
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

**North star: "the Python docs, with a mountain to climb."** The base world is unchanged — a dark teal-ink header, a quiet paper ground, code that always sits in the same pale-green *doctest well* — and the 2026-12 refresh (`feature/nang-cap-giao-dien`) adds a second, playful layer on top of it: **pixel art**. The pixel layer carries progress and personality (chapter glyphs, the python-snake mascot, the mountain on the Lộ trình page, stepped progress bars, a pixel burst when a submit is accepted); the docs layer carries reading and work (statements, editor, results). The two never mix inside a single control: buttons, inputs and tabs stay ordinary web controls.

Mode: **Operate** for the workspace and lists (precision first), **Experience** for the Lộ trình page (the scene leads, the UI floats over it).

**Signature moves**
1. *The yellow mark* — Python yellow means "you are here / how far you've climbed": the active-nav underline, the brand glyph, the "Bạn ở đây" pill, the climbed part of the trail, solved dots in the path bar, the hero's primary button and progress ring. Never for warnings.
2. *The doctest well* — every piece of code (editor, sample I/O, inline `code`, solution, submitted code) sits on `--code-bg`.
3. *The pixel layer* — authored sprites (`src/components/PixelArt.tsx`), drawn on a whole-pixel grid with `shape-rendering: crispEdges` / `image-rendering: pixelated`. One glyph per chapter, each chapter with its own hue.
4. *The climb* — `/lo-trinh`: base camp → six chapter camps → the 90-minute mock exam at the summit; a scroll-linked snake marks where you are reading.

### How this was decided (process record)

1. **ui-ux-pro-max** (`--design-system`, query "education coding practice exam focused calm", dials variance 3 / motion 2 / density 6) returned: style **Minimalism & Swiss Style** (light + dark supported, low a11y risk), palette "code green + difficulty amber on dark" (#22C55E / #059669 / #D97706 on #0F172A), Inter, subtle 150–250ms hovers, "avoid pure white backgrounds". Typography search returned **Developer Mono: JetBrains Mono + IBM Plex Sans** as the top pairing for code-heavy tools. Kept: Swiss minimalism, JetBrains Mono for code, green family for code, amber for warning, no pure white, motion 150–250ms, the pre-delivery checklist. Changed: the literal palette (neon green on slate is the generic dark-dev look and fails as a light theme) and the UI face (see Typography).
2. **impeccable** (`context` → no PRODUCT.md/DESIGN.md → `init` → `new-work` world path → `concept-seed --scope direction --mode operate`). The roll ran **degraded** (telemetry off: no catalog challengers, no quality-bar boards). Seven grounded candidates from the student's world, by resonance: 1 vở ô ly + mực tím (school notebook, purple ink), 2 giấy thi (exam answer sheet), 3 the exam-schedule notice board, **4 the Python documentation tradition (classic Sphinx docs)**, 5 Hà Nội enamel street-name plates, 6 SGK textbook covers, 7 HUST campus red brick. The seed assigned **#4** (seed: 7c7795d6056eb6bd). Direction contract lives in `.impeccable/surfaces/src-components-appshell-tsx.md`.
3. **Refresh (2026-12-09):** ui-ux-pro-max `--design-system` for "gamified learning path coding practice pixel art" (variance 6 / motion 5 / density 5) suggested Dark Mode (OLED), a pixel font pair (Press Start 2P / VT323), stagger 30–50ms, reduced-motion, no pure white. Kept: dark night scene for the path, stagger 40ms, reduced motion, pixel motifs. Rejected: pixel fonts (no Vietnamese diacritics; they would break every label) — the pixel voice lives in drawn sprites instead, and JetBrains Mono carries labels/counters. impeccable craft floor applied: no gradient text, no glass, no side-stripe cards, no hard offset block shadows, icons are authored SVG sprites (no emoji), every state colour paired with text.
4. **My calls (no user available to answer; implementer subagent):** PRODUCT.md written from the spec with assumptions marked; the decision page / question round was skipped (nobody could answer it) and the assigned direction was built as-is; app name "Ôn thi IT1110E"; light/dark default follows `prefers-color-scheme`; finish review and documentation done in-thread instead of spawning the shipped reviewer/documenter agents (the task forbids subagents).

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

### Chapter hues
`--ch{2,3,4,5,67,8}-ink` (glyph, bar fill, hover border; ≥3:1 on surface) and `-soft` (tile ground) in both themes: teal, violet, amber, blue, green, rose. Apply with `.ch-tone ch-tone--{id}`, which exposes `--ch-ink` / `--ch-soft`. Text on a soft tile is always `--color-text`.

### Scene (Lộ trình) — theme-independent
`--scene-*`: eight sky bands from `--scene-sky-0` (zenith, near-black indigo) to `--scene-sky-7` (dusk orange at the mountain's foot), stars, moon, far hills, forest / rock / snow each with lit, shade and highlight, `--scene-trail` (cream) and `--scene-trail-done` (Python yellow), `--scene-label` + `--scene-text` for text sitting directly on the art (≥7:1). The scene stays night-styled in light theme; cards and panels floating over it use the theme surface tokens, so their text keeps theme contrast.

### Hero
`--hero-bg / --hero-text / --hero-muted / --hero-border`: the dashboard hero panel, teal ink in both themes (continuity with the shell), with the dotted grid in light ink.

### Ground
`--ground-dot`: the faint 24px dotted grid on the page background (*vở ô ly*, the squared school notebook).

### Code / editor tokens (for the CodeMirror theme)
`--code-bg, --code-border, --code-text, --code-gutter-bg, --code-gutter-text, --code-gutter-border, --code-active-line, --code-active-gutter, --code-selection, --code-cursor, --code-match` and syntax roles `--syntax-{keyword,string,number,comment,function,definition,builtin,constant,operator,punctuation,variable,invalid}`. Keyword is a purple (a nod to *mực tím*, the purple school ink); every syntax colour is ≥4.5:1 on the well in both themes. Build the CodeMirror theme with `EditorView.theme({...})` reading `var(--code-*)` so it switches with `data-theme` without re-creating the editor.

### Named Rules
- **One yellow.** Yellow means "you are here / this is the app". Nothing else gets it.
- **Code lives in the well.** Any monospace code text sits on `--code-bg`. Monospace outside a well is for figures (timers, scores, counts, the course code) and short machine-like labels (`CHẶNG 01 · CH 2`, `PYTHON 3`, `LỜI GIẢI MẪU`).
- **Pixels are drawn, not typed.** Pixel motifs are SVG/canvas sprites on an integer grid; never a pixel font, never emoji.

## Typography

- **UI + reading: Be Vietnam Pro** (400/500/600/700, `@fontsource/be-vietnam-pro`). Deviation from ui-ux-pro-max's IBM Plex Sans, on product grounds: it is drawn by Vietnamese designers for Vietnamese stacked diacritics (ổ, ệ, ử render cleanly at 14px), it reads well in long English statements, and impeccable flags IBM Plex as an overused default.
- **Code, timers, figures: JetBrains Mono Variable** (`@fontsource-variable/jetbrains-mono`), ligatures off, tabular figures. Has Vietnamese glyphs too.
- Both self-hosted; Vite bundles the woff2 files, so the app works offline after first load.

### Hierarchy
Fixed rem scale, ratio ≈1.2: 12 (badges) · 14 (labels, code) · 16 (body, statements) · 18 · 22 (panel titles) · 28 (page h1) · 34 (dashboard headline). Body line-height 1.6, headings 1.25, prose measure 70ch. Headings use `text-wrap: balance`.

## Layout

- 4px spacing scale `--space-1…16`. More space above a heading than below.
- Container `--container` 1200px, page padding 32/24 (mobile 24/16), via `.page`. Pages that need full-bleed (Solve split pane, ExamRoom, Lộ trình) skip `.page` and fill `.shell__main` (a flex column, `flex: 1`).
- Header `--header-h` 56px, sticky. ≤720px the nav drops to its own full-width row of five equal tabs.
- z-index: header 20, path panel / path bar 15, overlay 40, toast 60.
- Page ground: `--color-bg` with the 24px dotted grid.

## Elevation & Depth

Hairline borders do most of the separation; shadows are soft and offset, tinted with shell ink (`--shadow-1` resting cards/buttons, `--shadow-2` hover, `--shadow-3` popovers/dialogs). Dark theme uses black shadows and relies more on surface steps.

## Shapes

Radii `--radius-xs` 4 (inline code, kbd, nav mark, pixel chips), `--radius-sm` 6 (small buttons, focus), `--radius-md` 8 (buttons, wells, inputs), `--radius-lg` 12 (cards, panels), `--radius-xl` 16 (hero, path card, path panel), pill (badges). Pixel elements (step dots, progress-bar notches, camp rings, test-strip squares) are square-cornered on purpose. `--pixel` (4px) is the unit of the pixel layer.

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
Teal-ink top bar: brand glyph + "Ôn thi IT1110E", five links (Tổng quan `/`, **Lộ trình** `/lo-trinh` — featured with a pixel-mountain chip that turns yellow when active, Chuyên đề `/chuong` — also active on `/bai/*`, Thi thử `/thi`, Lịch sử `/lich-su`), theme toggle. ≤720px the five links share one row at 13px. Active link: `aria-current="page"`, white semibold text and the yellow underline. Skip link "Bỏ qua tới nội dung"; focus moves to `<main>` after each route change.

### Pixel art (`PixelArt.tsx`)
`<PixelArt sprite palette px title?>` renders a sprite (array of equal-length strings; `.` transparent, other chars → palette colours; horizontal runs merged). Sprites: `CHAPTER_SPRITES` (◇ control flow, λ functions, Aa strings, [··] collections, folder, cube), `CHECK_SPRITE`, `MOUNTAIN_SPRITE` (nav), `LOCK_SPRITE`, `STAR_SPRITE`, `SNAKE_FRAMES` + `SNAKE_PALETTE` (blue python, yellow belly). `ChapterGlyph` draws a chapter glyph in `currentColor` with `--px-fill` / `--px-hi` secondary colours. Decorative unless `title` is passed.

### Stepped progress bar (`.bar` + `.bar__fill`, ui.css)
8px track, fill width from `--v` (0..1), colour from `--bar-color`, cut into 6px notches by a mask. Always next to the real count it summarises.

### Chapter card (`pages/ChapterCard.tsx`)
Glyph tile (`.ch-tile`, chapter soft + ink), `Ch n`, English title + Vietnamese name, stepped bar, `done/total` and difficulty mix; hover lifts 2px, the border takes the chapter ink and the tile tilts. "Xong" pill when complete.

### Problem list (`ChapterDetail.tsx`)
Rows: check square (filled success + pixel check when solved), mono index `01`, title, difficulty badge with 1–3 signal bars, status text. Header: large glyph tile, titles, bar, "Tóm tắt kiến thức" + primary "Bắt đầu / Bài chưa giải tiếp theo →".

### Workspace additions (`Workspace.tsx`, `TestResults.tsx`)
- Breadcrumb carries the chapter glyph chip; the editor bar title is mono uppercase with a yellow+teal two-pixel mark.
- Results bar shows a **test strip**: one square per test (success / danger / warning / pending, blinking while running). Hidden tests contribute only their verdict colour — nothing else.
- Accepted submit: success banner with a pixel star and a one-shot **PixelBurst** (`Celebration.tsx`, 22 squares, 1s, removed after; renders nothing under reduced motion).
- After any finished submit, a full-width CTA "Xem lời giải chi tiết →" switches the left panel to that tab.

### Detailed solution (`SolutionView.tsx`, `CodeBlock.tsx`, `solution.css`)
Tab "Lời giải chi tiết" — locked (lock sprite, "Tự làm trước đã", ghost "Xem lời giải" → the existing confirm dialog) until the first submit of that problem (`src/store/submitted.ts`, key `it1110e:v1:submitted`), then: a lead note, the explanation Markdown (`### Ý tưởng / Từng bước / Lỗi hay gặp / Độ phức tạp` get pixel icons on tinted squares; ordered lists get numbered squares; fenced code is highlighted), then the reference solution in a `CodeBlock` with line numbers and "Sao chép". `CodeBlock` highlights Python with lezer's `classHighlighter` mapped to the `--syntax-*` tokens (no editor instance). The exam result page reuses `SolutionView` inside a "Lời giải chi tiết" disclosure per question.

### Lộ trình (`pages/path/*`)
- `pathModel.ts` (pure, tested): stops (base, chapters, summit), current stop = first chapter not fully solved, scene layout (switchback camps on a mountain that narrows to the peak), Catmull-Rom trail with monotonic height → arc length, `arcAtY`, `pointAtArc`, `nearestCamp`.
- `sceneArt.ts`: paints the landscape cell by cell on two tiny canvases (sky behind, land in front; one canvas pixel = one art pixel, scaled with `image-rendering: pixelated`), returns twinkling stars and drifting clouds for an SVG overlay between them. Tents, flags (waving 2-frame), campfire and summit star are SVG sprites.
- Camps are HTML buttons over the art (48px targets, `aria-current="step"` on yours); the focused camp gets the **stop card** (theme surface, 16px radius): `CHẶNG 0X · CH N` tag with glyph and "Bạn ở đây", title + Vietnamese name, difficulty counts, stepped bar, primary "Bắt đầu / Tiếp tục / Ôn lại →" to the first unsolved problem, links to the summary and the list, "Tiếp theo: …".
- The snake follows the trail point at the reading line (52% of the viewport; 30% on phones), eased with a 110ms time constant; snaps under reduced motion. Bottom pill bar: ↓/↑ camp steppers, `0X/07` + camp name, one square link per problem (yellow = solved). Collapsible side panel (open by default ≥1180px) lists camps summit-first with bars.
- ≤760px: pixel size 6, the card stacks under the camp at full width, the bar spans the screen.

### Theme toggle (`ThemeToggle.tsx`, `src/theme.ts`)
Stores `'light'|'dark'` under `it1110e:v1:theme`; with no stored choice it follows `prefers-color-scheme` live. An inline script in `index.html` applies the theme before first paint. Switching crossfades colours for 240ms (off under reduced motion).

## Motion

Durations `--dur-fast` 120 / `--dur-base` 180 / `--dur-slow` 240 / `--dur-enter` 420ms; `--ease-out` expo-out for arrivals, `--ease-spring` (small overshoot) for pops (win banner, camp ring, tile tilt).
- **Entrance:** `.rise` (fade + 8px lift via the `translate` property) with `--i` × 40ms stagger — dashboard hero, quick cards, chapter cards, chapter header. The path card re-enters each time the focused camp changes.
- **Pixel motion is stepped** (`steps()`): star twinkle, flag wave, campfire, snake wiggle while moving and idle bob, running test square blink, pixel star spin.
- **One authored moment per surface:** the path (snake + card swap), the accepted submit (burst + banner).
- `prefers-reduced-motion`: tokens go to 0, the global clamp stops animations, the path page turns every sprite animation off explicitly (frame B hidden so the sprite rests on frame A), the snake snaps to the scroll position, the burst is not rendered.

## Do's and Don'ts

### Do:
- Use semantic tokens only; never raw hex in components.
- Keep one primary button per screen.
- Put every code fragment in the doctest well; use mono + tabular figures for timers and scores.
- Pair every state colour with words or an icon.

### Don't:
- Don't use yellow for anything but "you are here / how far you've climbed".
- Don't add gradient text, glass, glow halos, emoji icons, or a coloured bar down one side of a card. The only gradients are the dotted-grid textures.
- Don't put a pixel font anywhere; don't blur or anti-alias pixel art (keep sprite sizes on whole pixels).
- Don't show anything of a hidden test but its number and verdict — not even in the test strip.
- Don't use pure white (`#fff`) as the page ground.
- Don't style the shell like a terminal or IDE; the controls stay ordinary web controls.
