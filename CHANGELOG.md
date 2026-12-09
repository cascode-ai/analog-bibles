# Changelog

Notable changes to Analog Bibles, newest first, by commit date (UTC+8).

## 2026-12-09

1. Made solution references self-contained by replacing textbook equation, exercise, and figure references with local explanations. After reviewing the wording changes, the maintainer approved the new versions of `R043`, `R082`, `R142`–`R144`, and `R146` ([858b3a26](https://github.com/cascode-ai/analog-bibles/commit/858b3a26cb848eb40e0985ab981e7cefc313c935)).

## 2026-12-08

1. Published revised Razavi solutions and the corresponding approvals from the maintainer’s workbench review for `R064`–`R148` ([#71](https://github.com/cascode-ai/analog-bibles/pull/71)).

## 2026-12-07

1. Published revised Razavi solutions and the corresponding approvals for `R001`–`R060` ([#69](https://github.com/cascode-ai/analog-bibles/pull/69)).

## 2026-12-05

1. Published reviewed Razavi solutions for `R241`–`R260` ([#67](https://github.com/cascode-ai/analog-bibles/pull/67)).

## 2026-12-04

1. Published reviewed Razavi solutions for `R191`–`R210`, `R211`–`R224`, and `R225`–`R240` ([#62](https://github.com/cascode-ai/analog-bibles/pull/62), [#65](https://github.com/cascode-ai/analog-bibles/pull/65), [#66](https://github.com/cascode-ai/analog-bibles/pull/66)).

## 2026-12-03

1. Published reviewed Razavi solutions for `R149`–`R160`, `R161`–`R170`, and `R171`–`R190` ([#59](https://github.com/cascode-ai/analog-bibles/pull/59), [#60](https://github.com/cascode-ai/analog-bibles/pull/60), [#61](https://github.com/cascode-ai/analog-bibles/pull/61)).

## 2026-12-02

1. Audited and refined the remaining 28 Razavi Chapter 3 problems (`R121`–`R148`) with Python/SymPy/SciPy verification: fixed transition-time, slope-sign, rounding, and loop-gain terminology errors (`R123`, `R124`, `R125`, `R127`, `R128`, `R129`, `R131`, `R133`, `R135`, `R136`, `R138`, `R139`, `R140`, `R141`), added 6 pairs of bilingual static SVG plots (`R123`, `R124`, `R125`, `R135`, `R136`, `R139`), localized untranslated Chinese math labels, and removed repetitive boilerplate per `SOLUTION_STYLE.md`.
2. Made `1,824 problems · 3 textbooks` on the homepage a direct link into `/browse` (preserving the selected textbook filter and language), and updated mobile wafer touch handling (`touch-action: pan-y`) so vertical scrolling never gets stuck.
3. Refreshed `share-card.png` to the new dark silicon wafer homepage visual, documented related sites in `README.md`, unified the `/browse` GitHub icon, improved footer contrast over the wafer edge, and added this daily changelog linked from every page's footer.
4. Visual refresh. Homepage: the wafer is exposed by a scan line on first load while the problem count runs up; a textbook filter now turns the wafer to that book's sector and updates the count; filters sit under the count; the footer became one bar on a fade (no text over the wafer); on phones the wafer rises from the bottom edge. Clicking a die floods the screen with the book's colour, which becomes the reader's top bar. Reader (`/browse`): light paper only (dark mode and its switch removed, also on `/analytics` and `/privacy`), serif problem titles, the open textbook's wafer colour as the single accent, and frames removed from the toolbar, panels and formulas. The Privacy link now lives only on `/analytics`, and the privacy notice is a short English-only page.

## 2026-12-01

1. Launched the bilingual interactive 3D silicon wafer homepage (`/` and `/zh/`), mapping all 1,824 problems to individual dies across Razavi, Gray & Meyer, and Allen & Holberg.
2. Simplified the wafer homepage UI: replaced the top-right controls with GitHub and A/文 language icons, removed the About modal, Open library button, ID search box, example chips, difficulty dropdown, and bottom-right caption; made hero text selectable and moved textbook filters to the bottom-left (top-right on half-screen windows).
3. Added 3D pointer-drag rotation with smooth inertia damping, dynamic thin-film specular lighting, and a lazy-loaded bilingual hover preview card showing each die's textbook exercise number, chapter title, and two-line problem snippet.
4. Wired the wafer homepage into the first-party visitor analytics system (`/api/stats`, `/api/track`, `/api/track/load`) and aligned the site footer with Razavi-Bench (`Changelog ↗`, `Razavi-Bench ↗`, `Analog Design Bench ↗`, `Homepage ↗`, `Privacy`, and live visitor counts).
5. Published audited solutions for `G025` and `A002`, showed step counts on detailed solutions, and centered multi-question browse feeds.

## 2026-11-30

1. Unified reader controls and inline image pan/zoom/pinch gestures.
2. Categorized reader feedback forms and closed the feedback dialog automatically after submission.

## 2026-11-29

1. Published audited Razavi solutions `R101`–`R120`.
2. Added the sidebar chapter picker, relocated reader feedback triggers, and included all solution sections in printed/exported output.

## 2026-11-28

1. Published audited Razavi solutions `R071`–`R100`.
2. Added reader export and one-click LaTeX formula copy tools.

## 2026-11-27

1. Published audited Razavi solutions `R051`–`R070`.
2. Localized Chinese grading notes and completed remaining Razavi translations.

## 2026-11-26

1. Published audited Razavi solutions `R031`–`R050`.
2. Added per-question feedback with prefilled GitHub issue links and clarified the reader toolbar hierarchy.

## 2026-11-25

1. Published audited Razavi solutions `R006`–`R030`.
2. Improved textbook problem-number navigation and on-demand Chinese full-text search.

## 2026-11-24

1. Translated `README.md` and per-book READMEs to English and documented worked-solution conventions.

## 2026-11-23

1. Introduced the Analog Bibles op-amp + open-book brand mark, favicons, and dark/light brand assets.
2. Polished reader surfaces and made 10 solutions self-contained without cross-problem references.

## 2026-11-22

1. Completed bilingual worked solutions (`detailed_solution.md` / `detailed_solution.zh.md`), plots, and step circuit diagrams across Gray & Meyer (`G001`–`grsim-12-23`) and Allen & Holberg (`A001`–`alsim`).
2. Corrected 27 Gray & Meyer and Allen & Holberg reference answers found wrong while writing worked derivations.
3. Improved responsive reading context, scroll-position restoration, and reader navigation surfaces.

## 2026-11-21

1. Separated Chinese grading notes cleanly from reference answers.

## 2026-11-20

1. Applied audited Razavi solutions `R001`–`R010`.
2. Upgraded the reader design system and light/dark theme controls.

## 2026-11-19

1. Upgraded `R001`–`R005` solutions with static plots and refined reading typography.

## 2026-11-18

1. Completed Chinese translations across all 1,824 problems (Razavi, Gray & Meyer, and Allen & Holberg).
2. Added first-party visitor analytics (`AnalyticsDO`, `/api/track`, `/api/stats`, `/analytics`, `/privacy`) matching Analog Canvas, with live counts in the bottom bar.
3. Added resizable sidebar width, textbook-order sequential navigation (keeping Random as an option), and verified circuit/ngspice fixes for `R010`, `R685`, Gray, and Allen.
