# Append-only review logs (`reviews/`)

Every new approval is a single ~120-character JSONL line with one directory fingerprint (`sha`), appended to a per-reviewer/channel file:

```jsonl
{"id":"R001","sha":"9f86d081884c7d65","by":"Zhishuai Zhang","ai":"Gemini Neon [Antigravity]","at":"2026-12-23T00:15:00Z"}
```

Add approvals with:

```sh
node tools/record-approval.mjs --reviewer "Zhishuai Zhang" --agent "Gemini Neon [Antigravity]" razavi/R001 allen/A117
node tools/record-approval.mjs --reviewer "Zhishuai Zhang" --agent "Claude Opus 5.6 [Claude Code]" gray/G010
node tools/record-approval.mjs --reviewer "Zhishuai Zhang" --agent "MiniMax-Internal-Model [MiniMax Code]" allen/A010
node tools/record-approval.mjs --reviewer "Mengmeng Luo" --agent "none" allen/A020
```

- **One hash, five fields**: `sha` is the 16-hex SHA-256 digest of the entire question directory (sorted relative filenames + raw bytes). Editing, adding, or deleting any file in the question folder still invalidates the approval immediately, without repeating 6–9 full file hashes per line.
- **Zero merge conflicts**: each reviewer/channel appends only to its own `reviews/<channel>.jsonl` file (or a custom `--file <name>.jsonl`), so parallel PRs and multi-reviewer co-signing of the same question never collide.
- **Frozen baseline**: the root `review-status.json` stays read-only as the historical baseline (preserving simulation validation hashes and backward compatibility).
- **Optional compaction**: run `node tools/record-approval.mjs --compact` whenever you want to fold multiple shard files under `reviews/` into `reviews/0000-compacted.jsonl`.
