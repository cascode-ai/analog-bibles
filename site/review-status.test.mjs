import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { evaluateReview, hashQuestion, loadReviewEvents, questionDigest, reviewLog, scanReviews, REVIEW_SCOPE, AGENT_REQUIRED_AFTER } from "./review-status.mjs";
import { appendApprovals, channelFilename, compactReviews, mergeHistory } from "../tools/record-approval.mjs";
import { parseContentHistory } from "./revision-history.mjs";

const files = ["instruction.md", "golden_solution.md", "detailed_solution.md", "instruction.zh.md", "figure-1.png"];
function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "analog-review-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  for (const book of ["razavi", "gray", "allen"]) fs.mkdirSync(path.join(root, book));
  const dir = path.join(root, "razavi", "R001");
  fs.mkdirSync(dir);
  for (const file of files) fs.writeFileSync(path.join(dir, file), `Original ${file}\n`);
  fs.writeFileSync(path.join(root, "difficulty.json"), JSON.stringify({ razavi: { easy: ["R001"] }, gray: {}, allen: {} }));
  fs.writeFileSync(path.join(root, "exercises.json"), JSON.stringify({ R001: { ch: 1 } }));
  const hashes = hashQuestion(dir);
  const approved = { status: "APPROVED", scope: REVIEW_SCOPE, hashes,
    humanApproval: { kind: "human", decision: "APPROVED", reviewer: "test-human", approvedAt: "2026-11-19T00:00:00Z" } };
  const write = (records) => fs.writeFileSync(path.join(root, "review-status.json"), JSON.stringify({ schemaVersion: 1, records }));
  return { root, dir, hashes, approved, write };
}

test("content history groups bilingual edits by question and commit", () => {
  const commit = "a".repeat(40);
  const earlier = "b".repeat(40);
  const history = parseContentHistory([
    "@@" + commit + " 1600000100", "", "M\tallen/A057/golden_solution.md",
    "M\tallen/A057/golden_solution.zh.md", "A\tallen/A057/figure-01.png",
    "D\tgray/grsim-04-19/diagram.cir", "@@" + earlier + " 1600000000",
    "A\tallen/A057/instruction.md", "A\tallen/A057/detailed_solution.md",
  ].join("\r\n"));
  assert.deepEqual(history.get("allen/A057"), [
    { commit, at: "2020-09-13T12:28:20.000Z", added: false, parts: ["answer", "figures"] },
    { commit: earlier, at: "2020-09-13T12:26:40.000Z", added: true, parts: ["question", "detailed"] },
  ]);
  assert.deepEqual(history.get("gray/grsim-04-19")[0].parts, ["other"]);
  assert.equal(history.has("allen/A141"), false);
});

test("timeline keeps repeat decisions and redacts private fields even after revocation", t => {
  const { root, write, approved } = fixture(t);
  const past = { reviewer: "private@example.com", agent: "hidden@example.com", approvedAt: "2026-10-10T10:00:00Z" };
  write({ R001: { ...approved, history: [past, past] } });
  appendApprovals(root, { reviewer: "test-human", agent: "none", questions: ["razavi/R001"], approvedAt: "2026-12-23T02:00:00Z" });
  fs.writeFileSync(path.join(root, "reviews", "flags.jsonl"), [
    { id: "R001", by: "bad", at: "2026-12-23T02:01:00Z", sha: "a".repeat(16) },
    { id: "R001", status: "NEEDS_REVISION", at: "2026-12-23T02:03:00Z" },
  ].map(x => JSON.stringify(x)).join("\n"));
  const q = scanReviews(root).questions.get("R001");
  assert.equal(q.status, "NEEDS_REVISION");
  assert.equal(q.log, undefined);
  assert.deepEqual(q.timeline.toSorted((a, b) => a.at.localeCompare(b.at)), [
    { status: "APPROVED", at: past.approvedAt },
    { status: "APPROVED", by: "test-human", at: approved.humanApproval.approvedAt },
    { status: "APPROVED", by: "test-human", at: "2026-12-23T02:00:00Z" },
    { status: "NEEDS_REVISION", at: "2026-12-23T02:03:00Z" },
  ]);
});

test("missing review and Gemini PASS remain unreviewed; explicit human approval is required", (t) => {
  const { hashes, approved } = fixture(t);
  assert.equal(evaluateReview(undefined, hashes).status, "UNREVIEWED");
  assert.equal(evaluateReview({ status: "UNREVIEWED", aiReview: { provider: "Gemini", result: "PASS" } }, hashes).status, "UNREVIEWED");
  assert.equal(evaluateReview({ ...approved, humanApproval: undefined, aiReview: { result: "PASS" } }, hashes).status, "UNREVIEWED");
  assert.equal(evaluateReview(approved, hashes).status, "APPROVED");
});

for (const file of files) test(`changing ${file} invalidates human approval`, (t) => {
  const { dir, approved } = fixture(t);
  fs.appendFileSync(path.join(dir, file), "Changed grading/body/asset\n");
  assert.equal(evaluateReview(approved, hashQuestion(dir)).status, "UNREVIEWED");
});

test("missing/invalid hashes, scope and human approval cannot pass", (t) => {
  const { hashes, approved } = fixture(t);
  for (const change of [
    { hashes: undefined }, { hashes: {} }, { hashes: { ...hashes, "instruction.md": "bad" } },
    { hashes: { "instruction.md": hashes["instruction.md"] } }, { scope: "answer-only" },
    { humanApproval: { ...approved.humanApproval, kind: "Gemini" } },
    { humanApproval: { ...approved.humanApproval, reviewer: " " } },
    { humanApproval: { ...approved.humanApproval, approvedAt: "invalid" } },
  ]) assert.equal(evaluateReview({ ...approved, ...change }, hashes).status, "UNREVIEWED");
});

test("added/removed files and missing core content invalidate approval", (t) => {
  const { hashes, approved } = fixture(t);
  assert.equal(evaluateReview(approved, { ...hashes, "new.md": hashes["instruction.md"] }).status, "UNREVIEWED");
  const missing = { ...hashes };
  delete missing["golden_solution.md"];
  assert.equal(evaluateReview({ ...approved, hashes: missing }, missing).status, "UNREVIEWED");
});

test("the published log names the last three reviewers once each and never includes an email address", (t) => {
  const { root, write, hashes, approved } = fixture(t);
  const at = "2026-11-19T00:00Z";
  const log = (names, history) => reviewLog({ ...approved, humanApproval: { ...approved.humanApproval, ...names }, ...(history && { history }) });
  assert.deepEqual(log({ reviewer: "Zhishuai Zhang", agent: "Claude Opus 5.6 [Claude Code]" }), [{ by: "Zhishuai Zhang", ai: "Claude Opus 5.6 [Claude Code]", at }]);
  assert.deepEqual(log({ reviewer: "Zhishuai Zhang", agent: "none" }), [{ by: "Zhishuai Zhang", at }]);
  assert.deepEqual(log({ reviewer: "someone@example.com" }), [{ at }]);
  assert.deepEqual(log({ reviewer: "Zhishuai Zhang" }, [
    { reviewer: "local-audit-human-reviewer", approvedAt: "2026-11-01T08:30:15.123Z" },
    { reviewer: "local-admin@example.invalid (local-developer)", agent: "Model [Tool]", approvedAt: "2026-11-10T09:00:00Z" },
  ]), [{ by: "Zhishuai Zhang", at }, { by: "Mengmeng Luo", ai: "Model [Tool]", at: "2026-11-10T09:00Z" }]);
  const past = (reviewer, day) => ({ reviewer, approvedAt: `2026-11-${day}T00:00:00Z` });
  assert.deepEqual(log({ reviewer: "A" }, [past("D", "01"), past("C", "02"), past("A", "03"), past("B", "04"), past("C", "05")]).map(({ by, at }) => [by, at]),
    [["A", at], ["C", "2026-11-05T00:00Z"], ["B", "2026-11-04T00:00Z"]]);
  write({ R001: approved });
  assert.deepEqual(scanReviews(root).questions.get("R001").log, [{ by: "test-human", at }]);
  for (const change of [{ status: "IN_REVIEW" }, { hashes: {} }]) {
    write({ R001: { ...approved, ...change } });
    assert.equal(scanReviews(root).questions.get("R001").log, undefined);
  }
  for (const history of [{}, [{}], [{ reviewer: " ", approvedAt: at }], [{ reviewer: "a", approvedAt: "yesterday" }], [{ reviewer: "a", agent: "", approvedAt: "2026-11-01T00:00:00Z" }]]) {
    assert.equal(evaluateReview({ ...approved, history }, hashes).status, "UNREVIEWED");
  }
});

test("a new approval keeps the earlier ones in order and without duplicates", () => {
  const a = { reviewer: "A", approvedAt: "2026-11-01T00:00:00Z" }, b = { kind: "human", decision: "APPROVED", reviewer: "B", agent: "Model [Tool]", approvedAt: "2026-11-02T00:00:00Z" };
  const now = { reviewer: "C", approvedAt: "2026-11-03T00:00:00Z" };
  assert.deepEqual(mergeHistory(now, [b, a], [now, a]), [a, { reviewer: "B", agent: "Model [Tool]", approvedAt: b.approvedAt }]);
});

test("scanner rejects nonexistent questions, counts effective statuses by book/chapter", (t) => {
  const { root, write, approved } = fixture(t);
  write({ R999: approved });
  let report = scanReviews(root);
  assert.equal(report.total.APPROVED, 0);
  assert.match(report.errors.join("\n"), /nonexistent question/);
  for (const status of ["UNREVIEWED", "IN_REVIEW", "NEEDS_REVISION", "APPROVED"]) {
    write({ R001: { ...approved, status } });
    report = scanReviews(root);
    assert.equal(report.total[status], 1);
    assert.equal(report.groups["razavi/chapter-1"][status], 1);
    assert.deepEqual(report.errors, []);
  }
  write({ R001: { ...approved, hashes: {} } });
  assert.equal(scanReviews(root).total.UNREVIEWED, 1);
  fs.writeFileSync(path.join(root, "review-status.json"), "{}");
  assert.throws(() => scanReviews(root), /schema/);
});

test("approvals on/after AGENT_REQUIRED_AFTER require both human reviewer and agent identity", (t) => {
  const { hashes, approved } = fixture(t);
  const modernMissingAgent = {
    ...approved,
    humanApproval: {
      kind: "human",
      decision: "APPROVED",
      reviewer: "Zhishuai Zhang",
      approvedAt: AGENT_REQUIRED_AFTER,
    },
  };
  const resMissing = evaluateReview(modernMissingAgent, hashes);
  assert.equal(resMissing.status, "UNREVIEWED");
  assert.match(resMissing.errors.join("\n"), /humanApproval\.agent/);

  const modernBlankAgent = {
    ...modernMissingAgent,
    humanApproval: { ...modernMissingAgent.humanApproval, agent: "   " },
  };
  assert.equal(evaluateReview(modernBlankAgent, hashes).status, "UNREVIEWED");

  const modernValid = {
    ...modernMissingAgent,
    humanApproval: { ...modernMissingAgent.humanApproval, agent: "Gemini Neon [Antigravity]" },
  };
  assert.deepEqual(evaluateReview(modernValid, hashes), { status: "APPROVED", errors: [] });

  // Legacy approvals with an explicit valid agent field are also accepted; blank agent is rejected.
  assert.deepEqual(
    evaluateReview({ ...approved, humanApproval: { ...approved.humanApproval, agent: "Claude Opus 5.6 [Claude Code]" } }, hashes),
    { status: "APPROVED", errors: [] }
  );
  assert.equal(
    evaluateReview({ ...approved, humanApproval: { ...approved.humanApproval, agent: "" } }, hashes).status,
    "UNREVIEWED"
  );
});

test("compact 1-hash reviews/*.jsonl supports concurrent appends, co-signing, stale-branch safety, invalidation, and compaction", (t) => {
  const { root, dir, hashes } = fixture(t);
  assert.equal(channelFilename("Zhishuai Zhang", "Gemini Neon [Antigravity]"), "zhishuai-zhang-gemini.jsonl");
  assert.equal(channelFilename("Zhishuai Zhang", "Claude Opus 5.6 [Claude Code]"), "zhishuai-zhang-claude.jsonl");
  assert.equal(channelFilename("Mengmeng Luo", "none"), "mengmeng-luo.jsonl");

  // Reviewer A and Reviewer B concurrently append to separate files for the same question (0 conflict).
  const resA = appendApprovals(root, {
    reviewer: "Zhishuai Zhang",
    agent: "Gemini Neon [Antigravity]",
    questions: ["razavi/R001"],
    approvedAt: "2026-12-23T00:10:00Z",
  });
  const resB = appendApprovals(root, {
    reviewer: "Mengmeng Luo",
    agent: "Claude Opus 5.6 [Claude Code]",
    questions: ["razavi/R001"],
    approvedAt: "2026-12-23T00:15:00Z",
  });
  assert.equal(resA.file, path.join("reviews", "zhishuai-zhang-gemini.jsonl"));
  assert.equal(resB.file, path.join("reviews", "mengmeng-luo-claude.jsonl"));

  // Verify the written line is ultra-compact: 5 fields, single 16-hex directory digest.
  const written = JSON.parse(fs.readFileSync(path.join(root, resA.file), "utf8").trim());
  assert.deepEqual(Object.keys(written), ["id", "sha", "by", "ai", "at"]);
  assert.equal(written.sha, questionDigest(hashes));
  assert.equal(written.sha.length, 16);

  let report = scanReviews(root);
  assert.equal(report.total.APPROVED, 1);
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.questions.get("R001").log, [
    { by: "Mengmeng Luo", ai: "Claude Opus 5.6 [Claude Code]", at: "2026-12-23T00:15Z" },
    { by: "Zhishuai Zhang", ai: "Gemini Neon [Antigravity]", at: "2026-12-23T00:10Z" },
  ]);

  // A later-arriving approval against a stale snapshot (old sha) must not break a current approval.
  fs.appendFileSync(
    path.join(root, "reviews", "colleague-stale.jsonl"),
    JSON.stringify({
      id: "R001",
      sha: "0000000000000000",
      by: "Colleague C",
      ai: "Model [Tool]",
      at: "2026-12-23T00:20:00Z",
    }) + "\n",
    "utf8",
  );
  report = scanReviews(root);
  assert.equal(report.total.APPROVED, 1);
  assert.deepEqual(report.errors, []);
  assert.equal(report.questions.get("R001").log.length, 3);

  // Explicit non-APPROVED status later in time supersedes earlier APPROVED events.
  const revokeFile = path.join(root, "reviews", "zz-flag.jsonl");
  fs.writeFileSync(revokeFile, JSON.stringify({ id: "R001", status: "NEEDS_REVISION", at: "2026-12-23T00:30:00Z" }) + "\n");
  assert.equal(scanReviews(root).total.NEEDS_REVISION, 1);
  fs.rmSync(revokeFile);

  // Compaction folds all shards into 0000-compacted.jsonl without losing status or reviewer log.
  const beforeLog = scanReviews(root).questions.get("R001").log;
  const compacted = compactReviews(root);
  assert.equal(compacted.events, 3);
  assert.equal(compacted.removedShards, 3);
  assert.deepEqual(fs.readdirSync(path.join(root, "reviews")), ["0000-compacted.jsonl"]);
  const afterReport = scanReviews(root);
  assert.equal(afterReport.total.APPROVED, 1);
  assert.deepEqual(afterReport.questions.get("R001").log, beforeLog);

  // Editing any single byte in the question directory invalidates the 1-hash approval immediately.
  fs.appendFileSync(path.join(dir, "instruction.md"), "\nEdit\n");
  assert.equal(scanReviews(root).total.UNREVIEWED, 1);

  // Malformed JSONL fails closed.
  fs.writeFileSync(path.join(root, "reviews", "bad.jsonl"), "{not-json\n");
  assert.throws(() => loadReviewEvents(root), /Invalid review JSONL schema/);
});

test("append-only reviews/*.jsonl layers cleanly on top of frozen baseline review-status.json", (t) => {
  const { root, approved, write } = fixture(t);
  write({ R001: approved });
  const beforeBaseline = fs.readFileSync(path.join(root, "review-status.json"), "utf8");

  appendApprovals(root, {
    reviewer: "Zhishuai Zhang",
    agent: "Gemini Neon [Antigravity]",
    questions: ["razavi/R001"],
    approvedAt: "2026-12-23T01:00:00Z",
  });

  // Frozen baseline file is never touched by appendApprovals.
  assert.equal(fs.readFileSync(path.join(root, "review-status.json"), "utf8"), beforeBaseline);
  const report = scanReviews(root);
  assert.equal(report.total.APPROVED, 1);
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.questions.get("R001").log, [
    { by: "Zhishuai Zhang", ai: "Gemini Neon [Antigravity]", at: "2026-12-23T01:00Z" },
    { by: "test-human", at: "2026-11-19T00:00Z" },
  ]);
});
