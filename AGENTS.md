# Agent Guide — Analog Bibles

Concise operating rules for maintainers and AI agents auditing, fixing, and approving exercises in `cascode-ai/analog-bibles`. See [REVIEW_STATUS.md](REVIEW_STATUS.md) and [SOLUTION_STYLE.md](SOLUTION_STYLE.md) for full specifications.

## 1. Inspecting & sampling exercises

Use the structured QA CLI instead of scraping raw repo directories ad hoc:

```sh
node tools/qa-interface.mjs get --id R001
node tools/qa-interface.mjs sample --count 40 --status UNREVIEWED --seed 20261223
```

## 2. Independent verification standard ("有则改之，无则加勉")

Before editing or approving any problem (`<book>/<ID>/`):

1. **Inspect every image visually**: check all `figure-*.png` scans and authored `solution-*.svg` files (topology, transistor types, node labels, layout dimensions). Do not edit copyrighted textbook `figure-*.png` scans; document genuine textbook errata clearly in `instruction.{md,zh.md}` and the solutions.
2. **Recompute & simulate independently**: verify equations and unrounded arithmetic with Python/SymPy, and run `ngspice` on netlists for simulation problems (`grsim-*`, `alsim-*`, or problems with `.cir` files).
3. **Keep EN & ZH strictly aligned**: match statements, reference answers, detailed steps, SVGs, and separated `## Grading notes` / `## 评分说明` sections; follow [SOLUTION_STYLE.md](SOLUTION_STYLE.md) and keep all KaTeX valid.
4. **Respect the signed `[-2, +2]` rubric scale**: across all 1,824 exercises, `0` is the exact 50% midpoint (`+2` = 100%, `+1` ≈ 75% minor slip, `0` = half of equal-weight parts right, `-2` = fundamental physical error). Do not flag `0` = half-right as inconsistent; fix only genuine tier overlaps, wrong numerical anchors, or EN/ZH mismatches.
5. **Check required plots**: if a prompt asks to sketch/plot/draw, verify clean bilingual `solution-*.svg` plots exist and render without label overlap.

## 3. Recording approvals (dual identity + zero-conflict shards)

Never edit the frozen baseline `review-status.json` in normal PRs. Once the maintainer approves the reviewed/fixed versions, append compact 1-hash records (`id`, `sha`, `by`, `ai`, `at`) to a per-reviewer/channel file under `reviews/`:

```sh
node tools/record-approval.mjs --reviewer "Zhishuai Zhang" --agent "Gemini Neon [Antigravity]" razavi/R001 allen/A117
node tools/record-approval.mjs --reviewer "Zhishuai Zhang" --agent "Claude Opus 5.6 [Claude Code]" gray/G010
node tools/record-approval.mjs --reviewer "Zhishuai Zhang" --agent "MiniMax-Internal-Model [MiniMax Code]" allen/A010
node tools/record-approval.mjs --reviewer "Mengmeng Luo" --agent "none" allen/A020
```

- Both human reviewer (`--reviewer`) and assisting AI in `<Model> [<Tool>]` format (`--agent`, e.g. `"Gemini Neon [Antigravity]"`, `"Claude Opus 5.6 [Claude Code]"`, `"MiniMax-Internal-Model [MiniMax Code]"`, without thinking-effort labels; or `"none"` for human-only) are mandatory for all approvals on/after `2026-12-22T23:00:00Z`.
- Use `--file <name>.jsonl` only if running multiple parallel branches on the same channel; run `node tools/record-approval.mjs --compact` when you want to fold shards into `reviews/0000-compacted.jsonl`.

## 4. Concurrency, git safety & validation gates

- **1 agent per problem** (audit + in-place fix in a single pass, up to 15–20 concurrent workers): each worker edits ONLY its assigned `<book>/<ID>/` directory and never touches shared review files.
- **Stage explicitly**: `git add` only the touched problem directories and your `reviews/<channel>.jsonl` file; never run `git add -A` when other branches or parallel workers are active.
- **Do not modify `site/simulation-validation.mjs`** casually: its SHA-256 is pinned in `sharedHashes` by the published interactive labs (`simulations/*/validation.json`), so changing it withholds those labs until re-generated and re-approved.
- **Required checks before pushing**:
  ```sh
  npm run review:check
  node site/check-math.mjs
  npm test
  ```
