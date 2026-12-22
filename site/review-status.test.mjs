import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { evaluateReview, hashQuestion, reviewCredit, scanReviews, REVIEW_SCOPE, AGENT_REQUIRED_AFTER } from "./review-status.mjs";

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

test("published names come from valid approvals and never include an email address", (t) => {
  const { root, write, approved } = fixture(t);
  const credit = (names) => reviewCredit({ ...approved, humanApproval: { ...approved.humanApproval, ...names } });
  assert.deepEqual(credit({ reviewer: "Zhishuai Zhang", agent: "Claude Opus 5.6 [extra]" }), { by: "Zhishuai Zhang", ai: "Claude Opus 5.6 [extra]" });
  assert.deepEqual(credit({ reviewer: "Zhishuai Zhang" }), { by: "Zhishuai Zhang" });
  assert.deepEqual(credit({ reviewer: "Zhishuai Zhang", agent: "none" }), { by: "Zhishuai Zhang" });
  assert.deepEqual(credit({ reviewer: "local-admin@example.invalid (local-developer)" }), {});
  write({ R001: approved });
  assert.deepEqual(scanReviews(root).questions.get("R001").credit, { by: "test-human" });
  for (const change of [{ status: "IN_REVIEW" }, { hashes: {} }]) {
    write({ R001: { ...approved, ...change } });
    assert.equal(scanReviews(root).questions.get("R001").credit, undefined);
  }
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
    humanApproval: { ...modernMissingAgent.humanApproval, agent: "Gemini Neon [Extra High]" },
  };
  assert.deepEqual(evaluateReview(modernValid, hashes), { status: "APPROVED", errors: [] });

  // Legacy approvals with an explicit valid agent field are also accepted; blank agent is rejected.
  assert.deepEqual(
    evaluateReview({ ...approved, humanApproval: { ...approved.humanApproval, agent: "Claude Opus 5.6 [extra]" } }, hashes),
    { status: "APPROVED", errors: [] }
  );
  assert.equal(
    evaluateReview({ ...approved, humanApproval: { ...approved.humanApproval, agent: "" } }, hashes).status,
    "UNREVIEWED"
  );
});
