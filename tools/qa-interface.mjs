#!/usr/bin/env node
/**
 * Analog Bibles Textbook QA Interface (CLI + programmatic API + local HTTP JSON server).
 *
 * Provides clean, self-contained single-exercise packets (question, figures,
 * worked reference answer, detailed derivation, and grading notes) and
 * validates/records strictly structured QA verdicts bound to file SHA-256 hashes.
 *
 * Note: Automated QA verdicts are stored separately from `review-status.json`
 * and never grant human approval (see REVIEW_STATUS.md).
 */

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import http from "node:http";
import { fileURLToPath } from "node:url";
import { hashQuestion, evaluateReview } from "../site/review-status.mjs";

export const PACKET_SCHEMA_VERSION = "analog-bibles.qa.packet.v1";
export const VERDICT_SCHEMA_VERSION = "analog-bibles.qa.verdict.v1";

export const BOOKS = ["razavi", "gray", "allen"];
export const VERDICT_VALUES = ["PASS", "MINOR_ISSUE", "MAJOR_ISSUE", "NEEDS_HUMAN"];
export const CHECK_METHODS = ["symbolic", "numeric_python", "spice", "inspection"];
export const ISSUE_SEVERITIES = ["minor", "major", "missing_asset"];
export const ISSUE_CATEGORIES = [
  "answer_error",
  "derivation_gap",
  "rubric_ambiguity",
  "bilingual_mismatch",
  "missing_figure",
  "formatting",
  "other",
];

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const DEFAULT_ROOT = path.resolve(__dirname, "..");

const PLOT_PROMPT_RE =
  /\b(?:sketch|plot|draw|graph)\b|画出|绘制|作图|草图|波形|特性曲线/iu;

/**
 * Split a golden_solution markdown file into reference answer body and grading notes,
 * matching the production reader splitter in `site/public/app.js`.
 */
export function splitSolution(text) {
  if (!text) return { body: "", grading: "" };
  const heading = /^##[ \t]+(?:Grading notes|评分说明)[ \t]*(?:\r?\n|$)/m.exec(text);
  const body = (heading ? text.slice(0, heading.index) : text)
    .replace(/^#[ \t]+[^\r\n]*(?:\r?\n|$)/, "")
    .replace(/^## Reference answer\s*\r?\n/m, "")
    .trim();
  const grading = heading ? text.slice(heading.index + heading[0].length).trim() : "";
  return { body, grading };
}

/**
 * Compute a deterministic single SHA-256 digest representing the full file hash map
 * of a question directory.
 */
export function computeDirectoryDigest(fileHashes) {
  const canonical = Object.keys(fileHashes)
    .sort()
    .map((name) => `${name}:${fileHashes[name]}`)
    .join("\n");
  return crypto.createHash("sha256").update(canonical).digest("hex");
}

function readOptionalUtf8(filePath) {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : null;
}

function isPlainObject(v) {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

/**
 * Deterministic PRNG (Mulberry32) from arbitrary string/number seed.
 */
function makeRng(seed) {
  let h;
  if (seed === undefined || seed === null || seed === "") {
    h = crypto.randomBytes(4).readUInt32LE(0);
  } else {
    const digest = crypto.createHash("sha256").update(String(seed)).digest();
    h = digest.readUInt32LE(0);
  }
  return () => {
    h |= 0;
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Load lightweight catalog metadata for all problems across Razavi, Gray, and Allen.
 */
export function loadCatalog(root = DEFAULT_ROOT) {
  const exercises = JSON.parse(fs.readFileSync(path.join(root, "exercises.json"), "utf8"));
  const difficulty = JSON.parse(fs.readFileSync(path.join(root, "difficulty.json"), "utf8"));
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "review-status.json"), "utf8"));
  const records = manifest.records || {};

  const items = [];
  const byId = new Map();

  for (const book of BOOKS) {
    const bookDiff = difficulty[book] || {};
    for (const [level, ids] of Object.entries(bookDiff)) {
      for (const id of ids) {
        const dir = path.join(root, book, id);
        if (!fs.existsSync(dir)) continue;
        const exMeta = exercises[id] || {};
        const fileHashes = hashQuestion(dir);
        const review = evaluateReview(records[id], fileHashes);
        const entry = {
          id,
          book,
          chapter: exMeta.ch ?? null,
          exercise: exMeta.ex ?? null,
          difficulty: level,
          reviewStatus: review.status,
          dir,
          fileHashes,
          contentHash: computeDirectoryDigest(fileHashes),
        };
        items.push(entry);
        byId.set(id, entry);
      }
    }
  }
  return { root, items, byId };
}

/**
 * Build a complete, self-contained QA packet for a single textbook exercise.
 */
export function getQuestionPacket(id, options = {}) {
  const root = options.root || DEFAULT_ROOT;
  const lang = options.lang || "both";
  const includeDetailed = options.includeDetailed !== false;
  const includeRubric = options.includeRubric !== false;
  const catalog = options.catalog || loadCatalog(root);

  const entry = catalog.byId.get(id);
  if (!entry) {
    throw new Error(`Unknown question ID: ${id}`);
  }

  const dir = entry.dir;
  const files = Object.keys(entry.fileHashes).sort();

  const instrEn = readOptionalUtf8(path.join(dir, "instruction.md"));
  const instrZh = readOptionalUtf8(path.join(dir, "instruction.zh.md"));
  const goldenEnRaw = readOptionalUtf8(path.join(dir, "golden_solution.md"));
  const goldenZhRaw = readOptionalUtf8(path.join(dir, "golden_solution.zh.md"));
  const detailEn = readOptionalUtf8(path.join(dir, "detailed_solution.md"));
  const detailZh = readOptionalUtf8(path.join(dir, "detailed_solution.zh.md"));

  const goldenEn = splitSolution(goldenEnRaw);
  const goldenZh = splitSolution(goldenZhRaw);

  const problemFigures = files
    .filter((f) => /^(?:figure|reference)-.*\.(?:png|jpe?g|webp|svg)$/i.test(f))
    .map((name) => ({
      name,
      relPath: `${entry.book}/${entry.id}/${name}`,
      absPath: path.join(dir, name),
      kind: name.startsWith("reference-") ? "reference_figure" : "problem_figure",
    }));

  const solutionFigures = files
    .filter((f) => /^solution-.*\.(?:svg|png|jpe?g|webp)$/i.test(f))
    .map((name) => ({
      name,
      relPath: `${entry.book}/${entry.id}/${name}`,
      absPath: path.join(dir, name),
      language: name.endsWith(".zh.svg") || name.includes(".zh.") ? "zh" : "en",
    }));

  const pickLang = (enVal, zhVal) => {
    if (lang === "en") return { en: enVal };
    if (lang === "zh") return { zh: zhVal };
    return { en: enVal, zh: zhVal };
  };

  const missingRequiredFiles = ["instruction.md", "golden_solution.md", "detailed_solution.md"].filter(
    (name) => !Object.hasOwn(entry.fileHashes, name)
  );
  const asksToPlot = PLOT_PROMPT_RE.test(instrEn || "") || PLOT_PROMPT_RE.test(instrZh || "");

  const packet = {
    schemaVersion: PACKET_SCHEMA_VERSION,
    id: entry.id,
    book: entry.book,
    chapter: entry.chapter,
    exercise: entry.exercise,
    difficulty: entry.difficulty,
    reviewStatus: entry.reviewStatus,
    directory: dir,
    contentHash: entry.contentHash,
    fileHashes: entry.fileHashes,
    question: pickLang(instrEn, instrZh),
    problemFigures,
    referenceAnswer: pickLang(goldenEn.body || null, goldenZh.body || null),
    ...(includeRubric ? { rubric: pickLang(goldenEn.grading || null, goldenZh.grading || null) } : {}),
    ...(includeDetailed ? { detailedSolution: pickLang(detailEn, detailZh) } : {}),
    solutionFigures,
    automatedChecks: {
      missingRequiredFiles,
      asksToPlot,
      hasSolutionFigure: solutionFigures.length > 0,
      hasEnRubric: Boolean(goldenEn.grading),
      hasZhRubric: Boolean(goldenZh.grading),
      hasZhQuestion: Boolean(instrZh),
      hasZhReference: Boolean(goldenZh.body),
      hasZhDetailed: Boolean(detailZh),
    },
  };

  return packet;
}

/**
 * Sample N random textbook exercises with optional filters (book, review status, difficulty,
 * stratified across books, and excluding already-audited IDs).
 */
export function sampleQuestionPackets(options = {}) {
  const root = options.root || DEFAULT_ROOT;
  const catalog = options.catalog || loadCatalog(root);
  const count = Math.max(1, Number(options.count ?? 1));
  const bookFilter = (options.book || "all").toLowerCase();
  const statusFilter = (options.status || "all").toUpperCase();
  const difficultyFilter = (options.difficulty || "all").toLowerCase();
  const excludeIds = new Set(options.excludeIds || []);
  const stratifyByBook = Boolean(options.stratifyByBook);
  const rng = makeRng(options.seed);

  let pool = catalog.items.filter((item) => {
    if (bookFilter !== "all" && item.book !== bookFilter) return false;
    if (statusFilter !== "ALL" && item.reviewStatus !== statusFilter) return false;
    if (difficultyFilter !== "all" && item.difficulty !== difficultyFilter) return false;
    if (excludeIds.has(item.id)) return false;
    return true;
  });

  const shuffle = (arr) => {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  };

  let chosen = [];
  if (stratifyByBook && bookFilter === "all") {
    const perBook = new Map(BOOKS.map((b) => [b, shuffle(pool.filter((x) => x.book === b))]));
    let idx = 0;
    while (chosen.length < count) {
      let progressed = false;
      for (const b of BOOKS) {
        if (chosen.length >= count) break;
        const arr = perBook.get(b);
        if (idx < arr.length) {
          chosen.push(arr[idx]);
          progressed = true;
        }
      }
      if (!progressed) break;
      idx++;
    }
  } else {
    chosen = shuffle(pool).slice(0, count);
  }

  return chosen.map((entry) =>
    getQuestionPacket(entry.id, {
      root,
      catalog,
      lang: options.lang || "both",
      includeDetailed: options.includeDetailed !== false,
      includeRubric: options.includeRubric !== false,
    })
  );
}

/**
 * Strictly validate an agent's structured QA verdict against `analog-bibles.qa.verdict.v1`
 * and verify the referenced question ID and contentHash against the current repository.
 */
export function validateVerdict(verdict, options = {}) {
  const errors = [];
  if (!isPlainObject(verdict)) {
    return { valid: false, errors: ["Verdict must be a JSON object"] };
  }

  if (verdict.schemaVersion !== VERDICT_SCHEMA_VERSION) {
    errors.push(`schemaVersion must be "${VERDICT_SCHEMA_VERSION}"`);
  }
  if (typeof verdict.id !== "string" || !verdict.id.trim()) {
    errors.push("id must be a non-empty string");
  }
  if (!BOOKS.includes(verdict.book)) {
    errors.push(`book must be one of: ${BOOKS.join(", ")}`);
  }
  if (typeof verdict.checkedAt !== "string" || !Number.isFinite(Date.parse(verdict.checkedAt))) {
    errors.push("checkedAt must be a valid ISO-8601 timestamp");
  }
  if (typeof verdict.checker !== "string" || !verdict.checker.trim()) {
    errors.push("checker must be a non-empty string");
  }
  if (typeof verdict.contentHash !== "string" || !/^[a-f0-9]{64}$/.test(verdict.contentHash)) {
    errors.push("contentHash must be a 64-char lowercase hex SHA-256 digest");
  }
  if (!VERDICT_VALUES.includes(verdict.overallVerdict)) {
    errors.push(`overallVerdict must be one of: ${VERDICT_VALUES.join(", ")}`);
  }

  if (!isPlainObject(verdict.checks)) {
    errors.push("checks must be an object");
  } else {
    for (const field of [
      "answerCorrect",
      "derivationSound",
      "bilingualConsistent",
      "figuresComplete",
      "rubricConsistent",
    ]) {
      if (typeof verdict.checks[field] !== "boolean") {
        errors.push(`checks.${field} must be a boolean`);
      }
    }
  }

  if (!isPlainObject(verdict.independentCheck)) {
    errors.push("independentCheck must be an object");
  } else {
    if (!CHECK_METHODS.includes(verdict.independentCheck.method)) {
      errors.push(`independentCheck.method must be one of: ${CHECK_METHODS.join(", ")}`);
    }
    if (typeof verdict.independentCheck.summary !== "string" || !verdict.independentCheck.summary.trim()) {
      errors.push("independentCheck.summary must be a non-empty string");
    }
    if (typeof verdict.independentCheck.matchesReference !== "boolean") {
      errors.push("independentCheck.matchesReference must be a boolean");
    }
  }

  if (!Array.isArray(verdict.issues)) {
    errors.push("issues must be an array");
  } else {
    verdict.issues.forEach((issue, idx) => {
      if (!isPlainObject(issue)) {
        errors.push(`issues[${idx}] must be an object`);
        return;
      }
      if (!ISSUE_SEVERITIES.includes(issue.severity)) {
        errors.push(`issues[${idx}].severity must be one of: ${ISSUE_SEVERITIES.join(", ")}`);
      }
      if (!ISSUE_CATEGORIES.includes(issue.category)) {
        errors.push(`issues[${idx}].category must be one of: ${ISSUE_CATEGORIES.join(", ")}`);
      }
      if (typeof issue.file !== "string" || !issue.file.trim()) {
        errors.push(`issues[${idx}].file must be a non-empty string`);
      }
      if (typeof issue.description !== "string" || !issue.description.trim()) {
        errors.push(`issues[${idx}].description must be a non-empty string`);
      }
      if (typeof issue.suggestedFix !== "string") {
        errors.push(`issues[${idx}].suggestedFix must be a string`);
      }
    });
  }

  if (typeof verdict.conclusion !== "string" || !verdict.conclusion.trim()) {
    errors.push("conclusion must be a non-empty string");
  }

  // Consistency rules between verdict level and issues/booleans
  if (verdict.overallVerdict === "PASS" && Array.isArray(verdict.issues) && verdict.issues.some((i) => i?.severity === "major")) {
    errors.push("overallVerdict cannot be PASS when major issues are reported");
  }
  if (verdict.checks?.answerCorrect === false && verdict.overallVerdict === "PASS") {
    errors.push("overallVerdict cannot be PASS when checks.answerCorrect is false");
  }

  // Verify against live catalog if available
  const verifyCatalog = options.verifyCatalog !== false;
  if (verifyCatalog && typeof verdict.id === "string" && verdict.id.trim()) {
    const catalog = options.catalog || loadCatalog(options.root || DEFAULT_ROOT);
    const entry = catalog.byId.get(verdict.id);
    if (!entry) {
      errors.push(`Question ID "${verdict.id}" does not exist in catalog`);
    } else {
      if (verdict.book && verdict.book !== entry.book) {
        errors.push(`book "${verdict.book}" does not match catalog book "${entry.book}"`);
      }
      if (verdict.contentHash && verdict.contentHash !== entry.contentHash) {
        errors.push(`contentHash mismatch for ${verdict.id}: expected ${entry.contentHash}`);
      }
    }
  }

  return { valid: errors.length === 0, errors };
}

/**
 * Validate and append a structured verdict record to a JSONL audit log.
 */
export function recordVerdict(verdict, outPath, options = {}) {
  const check = validateVerdict(verdict, options);
  if (!check.valid) {
    const err = new Error(`Invalid verdict: ${check.errors.join("; ")}`);
    err.validationErrors = check.errors;
    throw err;
  }
  const absOut = path.resolve(outPath);
  fs.mkdirSync(path.dirname(absOut), { recursive: true });
  fs.appendFileSync(absOut, JSON.stringify(verdict) + "\n", "utf8");
  return { ok: true, outPath: absOut, id: verdict.id, overallVerdict: verdict.overallVerdict };
}

/**
 * Read all JSONL verdicts from a file (keeping latest verdict per question ID if dedupe=true).
 */
export function readVerdicts(filePath, { dedupe = true } = {}) {
  if (!fs.existsSync(filePath)) return [];
  const raw = fs
    .readFileSync(filePath, "utf8")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => JSON.parse(line));
  if (!dedupe) return raw;
  const latest = new Map();
  for (const row of raw) latest.set(row.id, row);
  return [...latest.values()];
}

/**
 * Aggregate structured summary statistics over a list of validated verdicts.
 */
export function summarizeVerdicts(verdicts) {
  const byVerdict = Object.fromEntries(VERDICT_VALUES.map((v) => [v, 0]));
  const byBook = Object.fromEntries(
    BOOKS.map((b) => [b, { total: 0, PASS: 0, MINOR_ISSUE: 0, MAJOR_ISSUE: 0, NEEDS_HUMAN: 0 }])
  );
  const byCategory = {};
  const checkPassCounts = {
    answerCorrect: 0,
    derivationSound: 0,
    bilingualConsistent: 0,
    figuresComplete: 0,
    rubricConsistent: 0,
  };
  const flagged = [];

  for (const v of verdicts) {
    if (byVerdict[v.overallVerdict] !== undefined) byVerdict[v.overallVerdict]++;
    if (byBook[v.book]) {
      byBook[v.book].total++;
      if (byBook[v.book][v.overallVerdict] !== undefined) byBook[v.book][v.overallVerdict]++;
    }
    for (const key of Object.keys(checkPassCounts)) {
      if (v.checks?.[key]) checkPassCounts[key]++;
    }
    for (const issue of v.issues || []) {
      byCategory[issue.category] = (byCategory[issue.category] || 0) + 1;
    }
    if (v.overallVerdict !== "PASS" || (v.issues && v.issues.length > 0)) {
      flagged.push({
        id: v.id,
        book: v.book,
        overallVerdict: v.overallVerdict,
        answerCorrect: v.checks?.answerCorrect,
        issues: v.issues,
        conclusion: v.conclusion,
      });
    }
  }

  return {
    totalChecked: verdicts.length,
    byVerdict,
    byBook,
    checkPassCounts,
    issueCountsByCategory: byCategory,
    flaggedCount: flagged.length,
    flagged,
  };
}

/**
 * Lightweight local-only HTTP JSON API server for agent/tool integration.
 */
export function createQaServer(options = {}) {
  const root = options.root || DEFAULT_ROOT;
  const outPath = options.outPath || path.join(root, ".qa-audits", "verdicts.jsonl");
  const catalog = loadCatalog(root);

  const sendJson = (res, status, payload) => {
    const body = JSON.stringify(payload, null, 2);
    res.writeHead(status, {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Length": Buffer.byteLength(body),
    });
    res.end(body);
  };

  const server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url || "/", `http://${req.headers.host || "127.0.0.1"}`);
      const pathname = url.pathname;

      if (req.method === "GET" && pathname === "/api/qa/health") {
        return sendJson(res, 200, {
          ok: true,
          packetSchema: PACKET_SCHEMA_VERSION,
          verdictSchema: VERDICT_SCHEMA_VERSION,
          totalProblems: catalog.items.length,
        });
      }

      if (req.method === "GET" && pathname === "/api/qa/sample") {
        const count = Number(url.searchParams.get("count") || 1);
        const book = url.searchParams.get("book") || "all";
        const status = url.searchParams.get("status") || "all";
        const difficulty = url.searchParams.get("difficulty") || "all";
        const seed = url.searchParams.get("seed") || undefined;
        const lang = url.searchParams.get("lang") || "both";
        const stratifyByBook = url.searchParams.get("stratify") === "1" || url.searchParams.get("stratify") === "true";
        const excludeAudited = url.searchParams.get("exclude_audited") === "1";
        const excludeIds = excludeAudited ? readVerdicts(outPath).map((v) => v.id) : [];

        const packets = sampleQuestionPackets({
          root,
          catalog,
          count,
          book,
          status,
          difficulty,
          seed,
          lang,
          stratifyByBook,
          excludeIds,
        });
        return sendJson(res, 200, count === 1 ? packets[0] ?? null : { count: packets.length, packets });
      }

      if (req.method === "GET" && pathname.startsWith("/api/qa/problem/")) {
        const id = decodeURIComponent(pathname.slice("/api/qa/problem/".length));
        const lang = url.searchParams.get("lang") || "both";
        if (!catalog.byId.has(id)) {
          return sendJson(res, 404, { ok: false, error: `Unknown question ID: ${id}` });
        }
        const packet = getQuestionPacket(id, { root, catalog, lang });
        return sendJson(res, 200, packet);
      }

      if (req.method === "POST" && pathname === "/api/qa/verdict") {
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        const bodyText = Buffer.concat(chunks).toString("utf8");
        let verdict;
        try {
          verdict = JSON.parse(bodyText);
        } catch {
          return sendJson(res, 400, { ok: false, error: "Request body must be valid JSON" });
        }
        const check = validateVerdict(verdict, { root, catalog });
        if (!check.valid) {
          return sendJson(res, 422, { ok: false, errors: check.errors });
        }
        const saved = recordVerdict(verdict, outPath, { root, catalog });
        return sendJson(res, 201, saved);
      }

      if (req.method === "GET" && pathname === "/api/qa/summary") {
        const verdicts = readVerdicts(outPath);
        return sendJson(res, 200, summarizeVerdicts(verdicts));
      }

      return sendJson(res, 404, { ok: false, error: "Not found" });
    } catch (err) {
      return sendJson(res, 500, { ok: false, error: err.message });
    }
  });

  return server;
}

// ---------------- CLI ----------------

function parseFlags(argv) {
  const flags = {};
  const positional = [];
  for (let i = 0; i < argv.length; i++) {
    const tok = argv[i];
    if (tok.startsWith("--")) {
      const key = tok.slice(2);
      const next = argv[i + 1];
      if (next !== undefined && !next.startsWith("--")) {
        flags[key] = next;
        i++;
      } else {
        flags[key] = true;
      }
    } else {
      positional.push(tok);
    }
  }
  return { positional, flags };
}

function readStdin() {
  return fs.readFileSync(0, "utf8");
}

function printHelp() {
  console.log(`Analog Bibles Textbook QA Interface

Usage:
  node tools/qa-interface.mjs sample [options]
  node tools/qa-interface.mjs get --id <ID> [--lang both|en|zh]
  node tools/qa-interface.mjs validate [--file <verdict.json>]
  node tools/qa-interface.mjs record --out <verdicts.jsonl> [--file <verdict.json>]
  node tools/qa-interface.mjs summary --file <verdicts.jsonl> [--format json|markdown]
  node tools/qa-interface.mjs serve [--port 4321] [--host 127.0.0.1] [--out <verdicts.jsonl>]

Sample options:
  --count <N>               Number of problems to sample (default: 1)
  --book <all|razavi|gray|allen>
  --status <all|UNREVIEWED|APPROVED|IN_REVIEW|NEEDS_REVISION>
  --difficulty <all|easy|medium|hard|simulation>
  --stratify                Balance sample evenly across all three books
  --seed <string>           Deterministic sampling seed
  --lang <both|en|zh>       Language filter (default: both)
  --exclude-audited <file>  Skip question IDs already recorded in JSONL file
  --compact                 Emit single-line JSON`);
}

async function runCli() {
  const { positional, flags } = parseFlags(process.argv.slice(2));
  const cmd = positional[0];

  if (!cmd || cmd === "help" || flags.help) {
    printHelp();
    return;
  }

  const root = flags.root ? path.resolve(flags.root) : DEFAULT_ROOT;
  const indent = flags.compact ? 0 : 2;

  if (cmd === "get") {
    const id = flags.id || positional[1];
    if (!id) throw new Error("Missing --id <ID>");
    const packet = getQuestionPacket(id, {
      root,
      lang: flags.lang || "both",
      includeDetailed: flags["no-detailed"] !== true,
      includeRubric: flags["no-rubric"] !== true,
    });
    console.log(JSON.stringify(packet, null, indent));
    return;
  }

  if (cmd === "sample") {
    const count = Number(flags.count ?? 1);
    const excludeIds = flags["exclude-audited"]
      ? readVerdicts(path.resolve(flags["exclude-audited"])).map((v) => v.id)
      : [];
    const packets = sampleQuestionPackets({
      root,
      count,
      book: flags.book || "all",
      status: flags.status || "all",
      difficulty: flags.difficulty || "all",
      stratifyByBook: Boolean(flags.stratify),
      seed: flags.seed,
      lang: flags.lang || "both",
      excludeIds,
      includeDetailed: flags["no-detailed"] !== true,
      includeRubric: flags["no-rubric"] !== true,
    });
    const out = count === 1 && !flags.array ? packets[0] ?? null : { count: packets.length, packets };
    console.log(JSON.stringify(out, null, indent));
    return;
  }

  if (cmd === "validate" || cmd === "record") {
    const raw = flags.file ? fs.readFileSync(path.resolve(flags.file), "utf8") : readStdin();
    const verdict = JSON.parse(raw);
    if (cmd === "validate") {
      const result = validateVerdict(verdict, { root });
      console.log(JSON.stringify(result, null, indent));
      if (!result.valid) process.exitCode = 1;
      return;
    }
    const outPath = flags.out;
    if (!outPath) throw new Error("Missing --out <verdicts.jsonl>");
    const saved = recordVerdict(verdict, outPath, { root });
    console.log(JSON.stringify(saved, null, indent));
    return;
  }

  if (cmd === "summary") {
    const filePath = flags.file || positional[1];
    if (!filePath) throw new Error("Missing --file <verdicts.jsonl>");
    const verdicts = readVerdicts(path.resolve(filePath));
    const report = summarizeVerdicts(verdicts);
    if (flags.format === "markdown") {
      const lines = [
        `# Analog Bibles QA Audit Summary`,
        ``,
        `- **Total checked**: ${report.totalChecked}`,
        `- **Verdicts**: PASS=${report.byVerdict.PASS}, MINOR_ISSUE=${report.byVerdict.MINOR_ISSUE}, MAJOR_ISSUE=${report.byVerdict.MAJOR_ISSUE}, NEEDS_HUMAN=${report.byVerdict.NEEDS_HUMAN}`,
        `- **Answer correct**: ${report.checkPassCounts.answerCorrect}/${report.totalChecked}`,
        `- **Derivation sound**: ${report.checkPassCounts.derivationSound}/${report.totalChecked}`,
        `- **Bilingual consistent**: ${report.checkPassCounts.bilingualConsistent}/${report.totalChecked}`,
        `- **Figures complete**: ${report.checkPassCounts.figuresComplete}/${report.totalChecked}`,
        `- **Rubric consistent**: ${report.checkPassCounts.rubricConsistent}/${report.totalChecked}`,
        ``,
        `## By Book`,
        `| Book | Checked | PASS | MINOR_ISSUE | MAJOR_ISSUE | NEEDS_HUMAN |`,
        `|---|---:|---:|---:|---:|---:|`,
        ...BOOKS.map(
          (b) =>
            `| ${b} | ${report.byBook[b].total} | ${report.byBook[b].PASS} | ${report.byBook[b].MINOR_ISSUE} | ${report.byBook[b].MAJOR_ISSUE} | ${report.byBook[b].NEEDS_HUMAN} |`
        ),
      ];
      if (report.flagged.length) {
        lines.push(``, `## Flagged Problems (${report.flagged.length})`);
        for (const item of report.flagged) {
          lines.push(`- **${item.id}** (${item.book}, ${item.overallVerdict}): ${item.conclusion}`);
        }
      }
      console.log(lines.join("\n"));
    } else {
      console.log(JSON.stringify(report, null, indent));
    }
    return;
  }

  if (cmd === "serve") {
    const port = Number(flags.port ?? 4321);
    const host = flags.host || "127.0.0.1";
    const outPath = flags.out ? path.resolve(flags.out) : path.join(root, ".qa-audits", "verdicts.jsonl");
    const server = createQaServer({ root, outPath });
    server.listen(port, host, () => {
      console.error(`Analog Bibles QA API listening on http://${host}:${port} (store: ${outPath})`);
    });
    return;
  }

  throw new Error(`Unknown command: ${cmd}`);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  runCli().catch((err) => {
    console.error(JSON.stringify({ ok: false, error: err.message }));
    process.exitCode = 1;
  });
}
