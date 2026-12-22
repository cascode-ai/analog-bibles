#!/usr/bin/env node
/**
 * Write a maintainer's approval into review-status.json and keep the earlier ones.
 *
 *   node tools/record-approval.mjs --reviewer "Zhishuai Zhang" --agent "Claude Opus 5.6 [extra]" razavi/R001 allen/A117
 *   node tools/record-approval.mjs --rebuild-history
 *
 * The first form is for decisions a person has already made (see REVIEW_STATUS.md);
 * this script never decides anything. The previous approval moves to `history`.
 * The second form restores missing `history` entries from the git log, for records
 * that another tool replaced as a whole. It never touches the current approval.
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { hashQuestion, REVIEW_SCOPE } from "../site/review-status.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const file = path.join(root, "review-status.json");
const entry = ({ reviewer, agent, approvedAt }) => ({ reviewer, ...(agent && { agent }), approvedAt });
const key = (approval) => `${approval.approvedAt} ${approval.reviewer}`;

// Oldest first, without duplicates and without the current approval.
export function mergeHistory(current, ...lists) {
  const all = new Map();
  for (const approval of lists.flat()) {
    if (approval?.reviewer && approval.approvedAt && key(approval) !== key(current)) all.set(key(approval), entry(approval));
  }
  return [...all.values()].sort((a, b) => Date.parse(a.approvedAt) - Date.parse(b.approvedAt));
}

function withHistory(record, history) {
  const { history: _, ...rest } = record;
  return history.length ? { ...rest, history } : rest;
}

function rebuild(records) {
  const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 1 << 28 });
  const past = {};
  for (const commit of git("log", "--format=%H", "--", "review-status.json").split("\n").filter(Boolean)) {
    let old;
    try { old = JSON.parse(git("show", `${commit}:review-status.json`)).records; } catch { continue; }
    for (const [id, record] of Object.entries(old ?? {})) {
      if (record.status === "APPROVED" && record.humanApproval) (past[id] ??= []).push(...(record.history ?? []), record.humanApproval);
    }
  }
  let changed = 0;
  for (const [id, record] of Object.entries(records)) {
    if (record.status !== "APPROVED") continue;
    // The newest commit comes first; reverse so its spelling of an entry wins.
    const next = withHistory(record, mergeHistory(record.humanApproval, (past[id] ?? []).reverse(), record.history ?? []));
    if (JSON.stringify(next) !== JSON.stringify(record)) { records[id] = next; changed++; }
  }
  return changed;
}

function main(args) {
  const manifest = JSON.parse(fs.readFileSync(file, "utf8"));
  if (args[0] === "--rebuild-history") {
    console.log(`History restored for ${rebuild(manifest.records)} records.`);
  } else {
    const option = (name) => { const at = args.indexOf(name); return at < 0 ? "" : args.splice(at, 2)[1] ?? ""; };
    const reviewer = option("--reviewer").trim(), agent = option("--agent").trim();
    if (!reviewer || !agent || !args.length) throw new Error('Usage: --reviewer "<name>" --agent "<model [effort]>" (or "none") <book/ID>…');
    const approvedAt = new Date().toISOString();
    for (const question of args) {
      const id = path.basename(question), old = manifest.records[id];
      const humanApproval = { kind: "human", decision: "APPROVED", reviewer, agent, approvedAt };
      const record = { status: "APPROVED", scope: REVIEW_SCOPE, humanApproval, hashes: hashQuestion(path.join(root, question)) };
      manifest.records[id] = withHistory(record, mergeHistory(humanApproval, old?.history ?? [], old?.humanApproval ?? []));
    }
    console.log(`Recorded ${args.length} approvals by ${reviewer} at ${approvedAt}.`);
  }
  manifest.records = Object.fromEntries(Object.keys(manifest.records).sort().map((id) => [id, manifest.records[id]]));
  fs.writeFileSync(file, JSON.stringify(manifest, null, 2) + "\n");
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
