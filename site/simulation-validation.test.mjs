import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { assessSimulation, isPublishable, readJson } from "./simulation-validation.mjs";
import { copySimulations, simulationRows } from "./simulation-assets.mjs";
import { hashQuestion } from "./review-status.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const exercises = readJson(path.join(root, "exercises.json"));
const difficulty = readJson(path.join(root, "difficulty.json"));
const approved = ["G045", "R713", "grsim-03-04", "grsim-07-01"];

test("only current, explicitly human-approved simulations with approved questions are published", () => {
  const rows = simulationRows(root, exercises, difficulty);
  assert.deepEqual(rows.filter(({ state }) => isPublishable(state)).map(({ id }) => id).sort(), approved);
  for (const id of approved) {
    const { state } = rows.find((row) => row.id === id);
    assert.equal(state.automated, "passed");
    assert.equal(state.review, "passed");
    assert.equal(state.questionReview, "APPROVED");
    assert.equal(state.approval.provenance.kind, "explicit-chat-confirmation");
  }
  for (const review of ["pending", "stale", "changes-requested"]) {
    assert.equal(isPublishable({ automated: "passed", review, questionReview: "APPROVED" }), false);
  }
  assert.equal(isPublishable({ automated: "passed", review: "passed", questionReview: "UNREVIEWED" }), false);
});

test("publication fails closed for edited drawing, model, numerical evidence, teaching or question", (t) => {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), "bibles-sim-gate-"));
  t.after(() => fs.rmSync(fixture, { recursive: true, force: true }));
  const copy = (name) => {
    const target = path.join(fixture, name);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.cpSync(path.join(root, name), target, { recursive: true });
  };
  const sourceName = "simulations/grsim-03-04";
  copy(sourceName);
  const source = path.join(fixture, sourceName);
  const manifest = readJson(path.join(source, "experiment.json"));
  const validation = readJson(path.join(source, "validation.json"));
  for (const name of Object.keys(validation.evidence.sharedHashes)) copy(name);
  for (const name of Object.keys(validation.evidence.inputHashes)) copy(name);
  copy("tools/check-simulation-drawing.mjs");
  copy("review-status.json");
  copy("gray/grsim-03-04");
  const state = () => assessSimulation(fixture, source, readJson(path.join(source, "experiment.json")), readJson(path.join(source, "teaching.json")));
  assert.equal(isPublishable(state()), true);
  const change = (name, update, check) => {
    const file = path.join(fixture, name);
    const original = fs.readFileSync(file);
    try { fs.writeFileSync(file, update(original.toString())); check(); }
    finally { fs.writeFileSync(file, original); }
  };
  for (const name of ["circuit.cir", "project.icproj.json", "schematic.svg", "checks.json", "result.json"]) {
    change(sourceName + "/" + name, (text) => text + "\n", () => assert.equal(isPublishable(state()), false, name));
  }
  change(sourceName + "/teaching.json", (text) => {
    const notes = JSON.parse(text); notes.model.en += " Changed."; return JSON.stringify(notes);
  }, () => { assert.equal(state().review, "stale"); assert.equal(isPublishable(state()), false); });
  change(sourceName + "/human-review.json", (text) => {
    const record = JSON.parse(text); record.status = "pending"; return JSON.stringify(record);
  }, () => assert.equal(isPublishable(state()), false));
  change("review-status.json", (text) => {
    const record = JSON.parse(text); record.records[manifest.id].status = "UNREVIEWED"; return JSON.stringify(record);
  }, () => assert.equal(isPublishable(state()), false));
  // An uncited answer translation must invalidate both question approval and
  // the simulation approval, even if the changed question is approved again.
  change("gray/grsim-03-04/golden_solution.md", (text) => text + "\n", () => {
    assert.equal(isPublishable(state()), false);
    change("review-status.json", (text) => {
      const record = JSON.parse(text);
      record.records[manifest.id].hashes = hashQuestion(path.join(fixture, "gray", manifest.id));
      return JSON.stringify(record);
    }, () => { assert.equal(state().questionReview, "APPROVED"); assert.equal(state().review, "stale"); });
  });
  assert.equal(isPublishable(state()), true);
});

test("build exports only the four approved labs, reader approval and Canvas instructions", (t) => {
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), "bibles-sim-export-"));
  t.after(() => fs.rmSync(dist, { recursive: true, force: true }));
  fs.mkdirSync(path.join(dist, "sim"));
  const catalog = copySimulations(root, dist, exercises, difficulty);
  assert.deepEqual(Object.keys(catalog).sort(), approved);
  assert.deepEqual(fs.readdirSync(path.join(dist, "sim/data")).sort(), approved);
  for (const id of approved) {
    const manifest = readJson(path.join(dist, "sim/data", id, "experiment.json"));
    assert.equal(manifest.verification, "reviewed");
    assert.equal(manifest.review, undefined);
    assert.ok(manifest.teaching.canvasInstructions.en);
    assert.ok(manifest.teaching.model.zh);
    assert.ok(!fs.existsSync(path.join(dist, "sim/data", id, "human-review.json")));
  }
});
