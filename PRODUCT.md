# Product

<!-- impeccable:product-schema 1 -->

> Inferred from the spec (`docs/superpowers/specs/2026-12-08-on-thi-nhap-mon-lap-trinh-design.md`) and the task brief; no interview round was possible (written by an implementer subagent). Lines marked *(inferred)* are assumptions to confirm.

## Platform

web

## Users
One Vietnamese university student at HUST/SoICT preparing for the final exam of IT1110E "Introduction to Programming" (Python). Uses it on a laptop at a desk, in long focused sessions, often in the evening *(inferred)*.

## Product Purpose
Practise Python exam problems by chapter (statement left, editor + test results right, Run/Submit) and sit a 90-minute timed mock exam scored by hidden tests. Success: pick a chapter, solve, see immediately which test failed; finish a mock exam and review it.

## Positioning
Runs real Python in the browser (Pyodide in a worker) with LeetCode-style feedback against the exact chapter list of the course slides; the school's Moodle "Online Learning" offers only notebook cells with no practice loop.

## Operating Context
Local only (`npm run dev`), single user, no login, no backend. Problem statements in English like the school's; all UI chrome in Vietnamese. Progress, drafts and exam history in localStorage. Pyodide needs network on first load only.

## Capabilities and Constraints
Chapters 2, 3, 4, 5, 6–7, 8 of the slides. Hidden tests must never be revealed before submit. Code must survive reloads. Infinite loops must not hang the tab.

## Brand Commitments
Must look clearly better than the school's Moodle (plain white, blue links, left course index, Jupyter-like cells). App name "Ôn thi IT1110E" *(inferred)*.

## Evidence on Hand
Lecture slide PDFs in `Slides bài giảng/`. No testimonials, users or metrics exist; none may be invented.

## Product Principles
- The code and the statement are the content; chrome recedes.
- Feedback is immediate and specific (which test, expected vs got).
- Exam mode feels like an exam: time is always visible, nothing leaks.
- Never lose the student's work.

## Accessibility & Inclusion
WCAG 2.1 AA contrast in light and dark; visible keyboard focus; respects `prefers-reduced-motion`; fonts must render Vietnamese diacritics cleanly.
