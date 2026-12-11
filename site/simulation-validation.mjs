import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
import { evaluateReview, hashQuestion } from "./review-status.mjs";
import { composeDeck, composeTestbench } from "./public/sim/experiment.js";

export const readText = (file) => fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
export const readJson = (file) => JSON.parse(readText(file));
export const sha256 = (value) => createHash("sha256").update(value).digest("hex");

const sharedFiles = [
  "site/public/sim/experiment.js", "site/public/sim/ngspice.js", "site/public/sim/worker.js",
  "site/public/sim/vendor/ngspice.mjs", "site/public/sim/vendor/ngspice.wasm",
  "site/public/sim/vendor/spinit", "tools/generate-simulations.mjs",
  "site/simulation-validation.mjs", "site/simulation-results.mjs",
];

function fileHash(file) {
  return sha256(/\.(?:md|json|js|mjs|cir|spice|svg|lib|mod)$/i.test(file) || path.basename(file) === "spinit"
    ? readText(file) : fs.readFileSync(file));
}

function resolveSource(root, name) {
  if (typeof name !== "string" || name.split("/").some((part) => !/^[\w.-]+$/.test(part) || part === ".." || part === ".")) {
    throw new Error("Invalid source path: " + name);
  }
  return path.join(root, name);
}

export function localAsset(source, name, suffix) {
  if (typeof name !== "string" || !/^[\w.-]+$/.test(name) || !name.endsWith(suffix)) {
    throw new Error("Invalid experiment asset name: " + name);
  }
  return path.join(source, name);
}

export function defaultDeck(manifest, circuit, template, overrides = {}) {
  const values = Object.fromEntries(manifest.parameters.map(({ id, value }) => [id, value]));
  const deck = composeDeck(composeTestbench(template, manifest.parameters, { ...values, ...overrides }), circuit);
  // The worker runs a self-contained deck. Inline shared models and list their sources.
  if (/^\s*\.(?:include|inc|lib)\b/im.test(deck)) throw new Error("The executable deck must inline its model sources");
  return deck;
}

export function sharedSimulationHashes(root) {
  return Object.fromEntries(sharedFiles.map((name) => [name, fileHash(resolveSource(root, name))]));
}

export function numericEvidence(root, source, manifest, checks, shared = sharedSimulationHashes(root)) {
  const references = checks.references;
  if (!Array.isArray(references) || !references.includes(manifest.book + "/" + manifest.id + "/instruction.md")) {
    throw new Error("The original question must be declared in checks.references");
  }
  const circuit = readText(path.join(source, "circuit.cir"));
  const template = readText(path.join(source, "testbench.cir"));
  return {
    inputHashes: Object.fromEntries(references.map((name) => [name, fileHash(resolveSource(root, name))])),
    sharedHashes: shared, circuitSha256: sha256(circuit), testbenchSha256: sha256(template),
    setupSha256: sha256(JSON.stringify({ analysis: manifest.analysis, parameters: manifest.parameters, plots: manifest.plots })),
    checksSha256: fileHash(path.join(source, "checks.json")),
    deckSha256: sha256(defaultDeck(manifest, circuit, template)),
    resultSha256: fileHash(path.join(source, "result.json")),
  };
}

export function drawingEvidence(root, source, manifest, notes) {
  return {
    projectSha256: fileHash(localAsset(source, manifest.project, ".icproj.json")),
    schematicSha256: fileHash(localAsset(source, manifest.schematic, ".svg")),
    circuitSha256: fileHash(path.join(source, "circuit.cir")),
    testbenchSha256: fileHash(path.join(source, "testbench.cir")),
    setupSha256: sha256(JSON.stringify(manifest.parameters)),
    mappingSha256: sha256(JSON.stringify(notes.drawing)),
    checkerSha256: fileHash(path.join(root, "tools", "check-simulation-drawing.mjs")),
    canvasVersion: manifest.canvasVersion,
  };
}

const hasText = (value) => typeof value === "string" && value.trim().length > 0;
export function validateTeaching(notes) {
  for (const field of ["model", "parameterSource"]) {
    if (!hasText(notes?.[field]?.en) || !hasText(notes[field].zh)) throw new Error("Missing bilingual " + field);
  }
  if (!Array.isArray(notes.coverage) || !notes.coverage.length
      || new Set(notes.coverage.map((part) => part.id)).size !== notes.coverage.length
      || !notes.coverage.every((part) => hasText(part.id) && hasText(part.en) && hasText(part.zh)
        && ["covered", "partial", "uncovered", "theory"].includes(part.status))) {
    throw new Error("Missing or invalid subquestion coverage");
  }
  if (!hasText(notes.drawing?.summary)) throw new Error("Missing drawing correspondence notes");
}

export function assessSimulation(root, source, manifest, notes, shared) {
  const result = { automated: "incomplete", review: "pending", reasons: [] };
  try {
    validateTeaching(notes);
    const checks = readJson(path.join(source, "checks.json"));
    const record = readJson(path.join(source, "validation.json"));
    result.record = record;
    if (record.automated === "failed") return { ...result, automated: "failed", reasons: ["Recorded numerical verification failure"] };
    if (record.automated !== "passed" || record.version !== 2 || record.engine !== "ngspice-46" || record.wasm !== "passed") {
      return { ...result, reasons: ["Recreate the versioned native and WASM verification record"] };
    }
    const checkedMeasurements = [...(record.checks ?? []), ...(record.variants ?? []).flatMap((variant) => variant.checks)];
    const specMeasurements = [...(checks.checks ?? []), ...(checks.variants ?? []).flatMap((variant) => variant.checks)];
    const recordedRules = checkedMeasurements.map(({ actual, ...rule }) => rule);
    if (!isDeepStrictEqual(recordedRules, specMeasurements) || !isDeepStrictEqual(
      (record.variants ?? []).map(({ label, parameters }) => ({ label, parameters })),
      (checks.variants ?? []).map(({ label, parameters }) => ({ label, parameters })))) {
      return { ...result, automated: "stale", reasons: ["Measurements or variant definitions changed"] };
    }
    if (!record.checks?.length || !checkedMeasurements.every(
      ({ actual, expected, tolerance }) => [actual, expected, tolerance].every(Number.isFinite)
        && tolerance >= 0 && Math.abs(actual - expected) <= tolerance)) {
      return { ...result, automated: "failed", reasons: ["Invalid or failed recorded measurements"] };
    }
    const evidence = numericEvidence(root, source, manifest, checks, shared);
    for (const [key, value] of Object.entries(evidence)) {
      if (!isDeepStrictEqual(record.evidence?.[key], value)) result.reasons.push("Numerical evidence changed: " + key);
    }
    const drawing = drawingEvidence(root, source, manifest, notes);
    const drawingFile = path.join(source, "drawing-validation.json");
    if (!fs.existsSync(drawingFile)) result.reasons.push("Canvas drawing has no correspondence record");
    else {
      const checked = readJson(drawingFile);
      if (checked.status === "failed") return { ...result, automated: "failed", reasons: checked.reasons };
      for (const [key, value] of Object.entries(drawing)) {
        if (!isDeepStrictEqual(checked.evidence?.[key], value)) result.reasons.push("Drawing evidence changed: " + key);
      }
      if (checked.status !== "passed") result.reasons.push("Drawing correspondence has not passed");
    }
    if (result.reasons.length) return { ...result, automated: "stale" };
    const questionHashes = hashQuestion(path.join(root, manifest.book, manifest.id));
    const questionRecord = readJson(path.join(root, "review-status.json")).records[manifest.id];
    const questionReview = evaluateReview(questionRecord, questionHashes);
    result.questionReview = questionReview.status;
    if (questionReview.status !== "APPROVED") result.reasons.push("Question and answer approval is missing or stale");
    const version = sha256(JSON.stringify({ manifest, evidence, drawing, notes, questionHashes }));
    result.version = version;
    const reviewFile = path.join(source, "human-review.json");
    if (fs.existsSync(reviewFile)) {
      const approval = readJson(reviewFile);
      result.approval = approval;
      if (approval.version !== version) result.review = "stale";
      else if (hasText(approval.reviewer) && hasText(approval.date) && ["passed", "changes-requested"].includes(approval.status)) {
        result.review = approval.status;
      }
    }
    return { ...result, automated: "passed" };
  } catch (error) {
    return { ...result, reasons: [error.code === "ENOENT" ? "Required file is missing: " + path.basename(error.path) : error.message] };
  }
}

export function coverageSummary(rows, difficulty) {
  const candidates = new Set(Object.values(difficulty).flatMap((book) => book.simulation ?? []));
  const published = rows.filter(({ state }) => isPublishable(state));
  const nativePublished = published.filter(({ id }) => candidates.has(id)).length;
  const parts = published.flatMap(({ notes }) => notes.coverage).filter(({ status }) => status !== "theory");
  return {
    candidates: candidates.size, nativePublished, withoutEntry: candidates.size - nativePublished,
    parts: parts.length, partsCovered: parts.filter(({ status }) => status === "covered").length,
    full: published.filter(({ notes }) => notes.coverage.filter(({ status }) => status !== "theory")
      .every(({ status }) => status === "covered")).length,
    published: published.length, humanReviewed: published.filter(({ state }) => state.review === "passed").length,
  };
}

export const isPublishable = (state) => state.automated === "passed" && state.review === "passed" && state.questionReview === "APPROVED";
