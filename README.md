# Analog Bibles

Study analog IC design with **1,824 textbook problems in English and Chinese**. Work through a derivation, check a circuit diagram, or run a selected circuit in your browser with ngspice.

[Project website](https://analog-bibles.tokenzhang.com/) · [Browse problems](https://analog-bibles.tokenzhang.com/browse?lang=en) · [中文题库](https://analog-bibles.tokenzhang.com/zh/) · [Simulation Lab](https://analog-bibles.tokenzhang.com/sim/?lang=en) · [Report a correction](https://github.com/cascode-ai/analog-bibles/issues)

Search by textbook reference, problem ID, or keyword. Switch languages without losing your place, hide answers in study mode, copy equations as LaTeX, or export a problem for later study.

## Textbook coverage

| Book | Easy | Medium | Hard | Simulation | Total |
|---|---|---|---|---|---|
| [Razavi — Design of Analog CMOS Integrated Circuits](razavi/) | 338 | 300 | 85 | 0 | 723 |
| [Gray — Analysis and Design of Analog Integrated Circuits](gray/) | 216 | 190 | 26 | 85 | 517 |
| [Allen & Holberg — CMOS Analog Circuit Design](allen/) | 266 | 228 | 63 | 27 | 584 |
| **Total** | 820 | 718 | 174 | 112 | 1824 |

**Simulation** counts textbook exercises that call for simulation. The [lab directory](https://analog-bibles.tokenzhang.com/sim/?lang=en) lists the smaller set you can run in the browser, including examples from other difficulty levels.

The collection draws on the *did-ai-get-hired-today* benchmark. Hard problems come from its final evaluation set (`tasks/`) plus 12 problems with long answers (`hard-questions/`). See [difficulty.json](difficulty.json) and [exercises.json](exercises.json) for the classifications and textbook references.

## Review and corrections

AI assists with solution drafts. Maintainers review individual problem versions, including translations and figures. [Browse reviewed problems](https://analog-bibles.tokenzhang.com/browse?lang=en&reviewed=1) or read [how review works](REVIEW_STATUS.md#how-review-works). Even reviewed solutions can contain errors.

Use **Report a problem** in the reader to open a prefilled GitHub issue. Include the step in question and your reasoning. To propose a correction, edit the files in the problem's folder and check both languages against the [solution style guide](SOLUTION_STYLE.md) (Chinese).

## Repository layout

Each problem has its own folder:

- `instruction.md` / `instruction.zh.md`: the problem statement (English / Chinese)
- `golden_solution.md` / `golden_solution.zh.md`: the reference answer, with grading notes
- `detailed_solution.md` / `detailed_solution.zh.md`: the worked solution, where available
- `figure-*.png`: the problem's figures; `solution-*.svg` and `diagram-*.svg`: plots and step circuit diagrams used in the worked solution

## Run locally

With Node.js 22.13 or newer and npm installed, run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open the local URL printed by Wrangler. The reader and Worker live in [site/](site/). Run `npm run build` to generate `dist/` and `npm test` to rebuild and run the test suite. Browser tests require a Chromium browser. Set `BROWSER_PATH` if it is installed outside the usual locations.

The build generates a lightweight problem index and content-hashed assets for caching. Maintainers review changes in a local workbench. The [deployment workflow](.github/workflows/deploy.yml) rebuilds the site on pushes to `main` and deploys when the required Cloudflare credentials are configured.

## Related Projects

- [Razavi-Bench](https://razavi-bench.tokenzhang.com/) — Analog IC textbook reasoning benchmark
- [Analog Design Bench](https://analog-design-bench.tokenzhang.com/) — End-to-end analog IC design benchmark
- [Analog Canvas](https://analog-canvas.tokenzhang.com/) — Browser-based analog schematic editor
- [Homepage](https://www.tokenzhang.com/) — Token Zhang (张托肯)
- Feedback & corrections: [GitHub Issues](https://github.com/cascode-ai/analog-bibles/issues)

## License & Copyright Notice

- **Code & Simulation Tooling (`MIT`)**: All source code, web reader, build scripts, tooling, and SPICE simulation assets (`site/`, `tools/`, `simulations/`) are licensed under the [MIT License](LICENSE).
- **Original Educational Content (`CC BY 4.0`)**: All original worked derivations (`detailed_solution*.md`), reference answers and grading rubrics (`golden_solution*.md`), maintainer translations, and self-drawn SVG plots/diagrams (`solution-*.svg`, `diagram-*.svg`) are licensed under [CC BY 4.0](LICENSE-CONTENT) — open for redistribution, adaptation, commercial use, and AI/ML model training with attribution.
- **Third-Party Textbook Materials**: Original textbook problem statements and figures (`figure-*.png`) remain the copyright of their respective authors and publishers (McGraw-Hill Education, John Wiley & Sons, and Oxford University Press) and are **excluded** from the MIT and CC BY 4.0 licenses above. They are included solely for educational study and exercise indexing. Rights holders may contact `arcadia16zzs@gmail.com` or open a [GitHub issue](https://github.com/cascode-ai/analog-bibles/issues) for prompt removal.
