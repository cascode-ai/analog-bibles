import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  PACKET_SCHEMA_VERSION,
  VERDICT_SCHEMA_VERSION,
  loadCatalog,
  getQuestionPacket,
  sampleQuestionPackets,
  validateVerdict,
  recordVerdict,
  readVerdicts,
  summarizeVerdicts,
  createQaServer,
} from "../tools/qa-interface.mjs";

const catalog = loadCatalog();

test("catalog loads all 1,824 textbook exercises across three books", () => {
  assert.equal(catalog.items.length, 1824);
  assert.ok(catalog.byId.has("R001"));
  assert.ok(catalog.byId.has("G001"));
  assert.ok(catalog.byId.has("A001"));
});

test("getQuestionPacket returns separated referenceAnswer, rubric, detailedSolution, figures, and hashes", () => {
  const pkt = getQuestionPacket("R001", { catalog });
  assert.equal(pkt.schemaVersion, PACKET_SCHEMA_VERSION);
  assert.equal(pkt.id, "R001");
  assert.equal(pkt.book, "razavi");
  assert.match(pkt.contentHash, /^[a-f0-9]{64}$/);
  assert.ok(pkt.question.en.length > 20);
  assert.ok(pkt.question.zh.length > 20);
  assert.ok(pkt.referenceAnswer.en.length > 20);
  assert.ok(pkt.rubric.en.length > 10);
  assert.ok(pkt.rubric.zh.length > 10);
  assert.doesNotMatch(pkt.referenceAnswer.en, /^##\s*Grading notes/m);
  assert.doesNotMatch(pkt.referenceAnswer.zh, /^##\s*评分说明/m);
  assert.equal(pkt.automatedChecks.asksToPlot, true);
  assert.equal(pkt.automatedChecks.hasSolutionFigure, true);
  assert.deepEqual(pkt.automatedChecks.missingRequiredFiles, []);
});

test("sampleQuestionPackets supports deterministic seeded stratified sampling", () => {
  const s1 = sampleQuestionPackets({ catalog, count: 9, stratifyByBook: true, seed: "unit-test-seed" });
  const s2 = sampleQuestionPackets({ catalog, count: 9, stratifyByBook: true, seed: "unit-test-seed" });
  assert.equal(s1.length, 9);
  assert.deepEqual(
    s1.map((p) => p.id),
    s2.map((p) => p.id)
  );
  const counts = { razavi: 0, gray: 0, allen: 0 };
  for (const p of s1) counts[p.book]++;
  assert.deepEqual(counts, { razavi: 3, gray: 3, allen: 3 });
});

test("validateVerdict enforces schema, hash integrity, and consistency rules", () => {
  const pkt = getQuestionPacket("R001", { catalog });
  const validVerdict = {
    schemaVersion: VERDICT_SCHEMA_VERSION,
    id: pkt.id,
    book: pkt.book,
    reviewStatus: pkt.reviewStatus,
    checkedAt: "2026-12-22T21:00:00Z",
    checker: "test-checker",
    contentHash: pkt.contentHash,
    overallVerdict: "PASS",
    checks: {
      answerCorrect: true,
      derivationSound: true,
      bilingualConsistent: true,
      figuresComplete: true,
      rubricConsistent: true,
    },
    independentCheck: {
      method: "numeric_python",
      summary: "Verified square-law currents with and without CLM.",
      matchesReference: true,
    },
    issues: [],
    conclusion: "All numerical values, plots, and grading tiers are accurate.",
  };

  assert.deepEqual(validateVerdict(validVerdict, { catalog }), { valid: true, errors: [] });

  const badHash = { ...validVerdict, contentHash: "0".repeat(64) };
  assert.equal(validateVerdict(badHash, { catalog }).valid, false);

  const contradictory = {
    ...validVerdict,
    overallVerdict: "PASS",
    checks: { ...validVerdict.checks, answerCorrect: false },
  };
  assert.equal(validateVerdict(contradictory, { catalog }).valid, false);
});

test("recordVerdict, readVerdicts, summarizeVerdicts, and local HTTP API work end-to-end", async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "ab-qa-test-"));
  const outPath = path.join(tmpDir, "verdicts.jsonl");
  const server = createQaServer({ outPath });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  try {
    const health = await fetch(`${base}/api/qa/health`).then((r) => r.json());
    assert.equal(health.ok, true);
    assert.equal(health.totalProblems, 1824);

    const sample = await fetch(`${base}/api/qa/sample?count=1&seed=http-seed&book=razavi`).then((r) => r.json());
    assert.equal(sample.book, "razavi");

    const verdict = {
      schemaVersion: VERDICT_SCHEMA_VERSION,
      id: sample.id,
      book: sample.book,
      reviewStatus: sample.reviewStatus,
      checkedAt: "2026-12-22T21:05:00Z",
      checker: "http-test",
      contentHash: sample.contentHash,
      overallVerdict: "MINOR_ISSUE",
      checks: {
        answerCorrect: true,
        derivationSound: true,
        bilingualConsistent: true,
        figuresComplete: true,
        rubricConsistent: false,
      },
      independentCheck: {
        method: "inspection",
        summary: "Checked derivation and rubric tiers.",
        matchesReference: true,
      },
      issues: [
        {
          severity: "minor",
          category: "rubric_ambiguity",
          file: "golden_solution.md",
          description: "Example minor rubric wording overlap.",
          suggestedFix: "Clarify boundary between +1 and 0.",
        },
      ],
      conclusion: "Answer is correct; minor rubric wording ambiguity.",
    };

    const postRes = await fetch(`${base}/api/qa/verdict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(verdict),
    });
    assert.equal(postRes.status, 201);

    const summary = await fetch(`${base}/api/qa/summary`).then((r) => r.json());
    assert.equal(summary.totalChecked, 1);
    assert.equal(summary.byVerdict.MINOR_ISSUE, 1);
    assert.equal(summary.flaggedCount, 1);

    // Also verify recordVerdict + readVerdicts directly
    assert.equal(readVerdicts(outPath).length, 1);
    const localSummary = summarizeVerdicts(readVerdicts(outPath));
    assert.equal(localSummary.totalChecked, 1);
  } finally {
    await new Promise((resolve) => server.close(resolve));
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
