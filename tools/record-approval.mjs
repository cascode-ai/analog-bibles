#!/usr/bin/env node
/**
 * Append compact 1-line approvals to a reviewer/channel JSONL log under `reviews/`.
 *
 *   node tools/record-approval.mjs --reviewer "Zhishuai Zhang" --agent "Gemini Neon [Antigravity]" razavi/R001 allen/A117
 *   node tools/record-approval.mjs --reviewer "Zhishuai Zhang" --agent "Claude Opus 5.6 [Claude Code]" --file zhishuai-claude.jsonl razavi/R001
 *   node tools/record-approval.mjs --compact
 *
 * Each line records a single 16-hex directory digest (`sha`) instead of listing every file hash:
 *   {"id":"R001","sha":"9f86d081884c7d65","by":"Zhishuai Zhang","ai":"Gemini Neon [Antigravity]","at":"2026-12-23T00:15:00Z"}
 *
 * Each reviewer/channel appends only to its own `.jsonl` file in `reviews/`, leaving the root
 * `review-status.json` frozen as a read-only baseline. Multiple colleagues or agents can approve
 * problems concurrently (including co-signing the same question) with zero git merge conflicts.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  hashQuestion,
  mergeHistory,
  questionDigest,
  REVIEWS_DIR,
} from "../site/review-status.mjs";

export { mergeHistory };

const defaultRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const COMPACTED_FILE = "0000-compacted.jsonl";

function slugify(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Derive a stable shard filename from reviewer + optional AI family.
 * Examples:
 *   ("Zhishuai Zhang", "Gemini Neon [Antigravity]")      -> "zhishuai-zhang-gemini.jsonl"
 *   ("Zhishuai Zhang", "Claude Opus 5.6 [Claude Code]")  -> "zhishuai-zhang-claude.jsonl"
 *   ("Mengmeng Luo", "none")                        -> "mengmeng-luo.jsonl"
 */
export function channelFilename(reviewer, agent) {
  const revSlug = slugify(reviewer) || "reviewer";
  const trimmedAgent = String(agent ?? "").trim();
  if (!trimmedAgent || trimmedAgent.toLowerCase() === "none") return `${revSlug}.jsonl`;
  const family = slugify(trimmedAgent.split(/[\s[\]/-]+/)[0]);
  return family ? `${revSlug}-${family}.jsonl` : `${revSlug}.jsonl`;
}

function resolveShardPath(root, fileOption, reviewer, agent) {
  const dir = path.join(root, REVIEWS_DIR);
  fs.mkdirSync(dir, { recursive: true });
  if (!fileOption) return path.join(dir, channelFilename(reviewer, agent));
  const clean = path.basename(fileOption.trim());
  if (!clean || !clean.endsWith(".jsonl")) {
    throw new Error(`--file must be a .jsonl filename inside ${REVIEWS_DIR}/ (got "${fileOption}")`);
  }
  return path.join(dir, clean);
}

export function appendApprovals(root, { reviewer, agent, questions, fileOption = "", approvedAt = new Date().toISOString().replace(/\.\d{3}Z$/, "Z") }) {
  if (!reviewer || !agent || !questions.length) {
    throw new Error('Usage: --reviewer "<name>" --agent "<model [effort]>" (or "none") [--file <shard.jsonl>] <book/ID>…');
  }
  const target = resolveShardPath(root, fileOption, reviewer, agent);
  const lines = questions.map((question) => {
    const id = path.basename(question);
    const sha = questionDigest(hashQuestion(path.join(root, question)));
    return JSON.stringify({ id, sha, by: reviewer, ai: agent, at: approvedAt });
  });
  const needsLeadingNewline = fs.existsSync(target) && fs.statSync(target).size > 0 &&
    !fs.readFileSync(target, "utf8").endsWith("\n");
  fs.appendFileSync(target, (needsLeadingNewline ? "\n" : "") + lines.join("\n") + "\n", "utf8");
  return { count: lines.length, file: path.relative(root, target), approvedAt };
}

/**
 * Compact all `reviews/*.jsonl` shard files into a single deduplicated, sorted
 * `reviews/0000-compacted.jsonl`, keeping every distinct review event intact.
 */
export function compactReviews(root) {
  const reviewsDir = path.join(root, REVIEWS_DIR);
  if (!fs.existsSync(reviewsDir)) {
    return { events: 0, removedShards: 0, file: path.join(REVIEWS_DIR, COMPACTED_FILE) };
  }
  const shardFiles = fs.readdirSync(reviewsDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".jsonl"))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b));
  if (!shardFiles.length) {
    return { events: 0, removedShards: 0, file: path.join(REVIEWS_DIR, COMPACTED_FILE) };
  }

  const dedup = new Map();
  for (const name of shardFiles) {
    for (const raw of fs.readFileSync(path.join(reviewsDir, name), "utf8").split(/\r?\n/)) {
      const line = raw.trim();
      if (!line) continue;
      const ev = JSON.parse(line);
      const dedupKey = `${ev.id}|${ev.status ?? "APPROVED"}|${ev.by ?? ev.humanApproval?.reviewer ?? ""}|${ev.at ?? ev.humanApproval?.approvedAt ?? ev.updatedAt ?? ""}`;
      dedup.set(dedupKey, ev);
    }
  }

  const sorted = [...dedup.values()].sort((a, b) => {
    const idCmp = String(a.id).localeCompare(String(b.id));
    if (idCmp !== 0) return idCmp;
    const tsA = Date.parse(a.at ?? a.humanApproval?.approvedAt ?? a.updatedAt ?? 0) || 0;
    const tsB = Date.parse(b.at ?? b.humanApproval?.approvedAt ?? b.updatedAt ?? 0) || 0;
    return tsA - tsB;
  });

  const compactedPath = path.join(reviewsDir, COMPACTED_FILE);
  const toRemove = shardFiles.filter((name) => name !== COMPACTED_FILE);
  fs.writeFileSync(compactedPath, sorted.map((ev) => JSON.stringify(ev)).join("\n") + (sorted.length ? "\n" : ""), "utf8");
  for (const shard of toRemove) fs.unlinkSync(path.join(reviewsDir, shard));
  return { events: sorted.length, removedShards: toRemove.length, file: path.join(REVIEWS_DIR, COMPACTED_FILE) };
}

function main(rawArgs) {
  const args = [...rawArgs];
  if (args[0] === "--compact") {
    const res = compactReviews(defaultRoot);
    console.log(`Compacted ${res.events} review events into ${res.file} (folded ${res.removedShards} shard files).`);
    return;
  }

  const option = (name) => {
    const at = args.indexOf(name);
    return at < 0 ? "" : args.splice(at, 2)[1] ?? "";
  };
  const reviewer = option("--reviewer").trim();
  const agent = option("--agent").trim();
  const fileOption = option("--file").trim();
  const res = appendApprovals(defaultRoot, { reviewer, agent, fileOption, questions: args });
  console.log(`Appended ${res.count} approvals by ${reviewer} to ${res.file} at ${res.approvedAt}.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2));
}
