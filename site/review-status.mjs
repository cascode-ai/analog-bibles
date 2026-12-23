import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

export const STATUSES = ["UNREVIEWED", "IN_REVIEW", "NEEDS_REVISION", "APPROVED"];
export const REVIEW_SCOPE = "question-directory-v1";
export const AGENT_REQUIRED_AFTER = "2026-12-22T23:00:00Z";
export const REVIEWS_DIR = "reviews";
export const LEGACY_MANIFEST = "review-status.json";

const AGENT_REQUIRED_AFTER_MS = Date.parse(AGENT_REQUIRED_AFTER);
const UTC_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/;
const COMPACT_SHA = /^[a-f0-9]{16}(?:[a-f0-9]{48})?$/;
const object = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const sha256 = (bytes) => crypto.createHash("sha256").update(bytes).digest("hex");

// Hash raw bytes, including translations, grading notes, figures and netlists.
// Relative paths and the exact file set are part of the approval contract.
export function hashQuestion(dir, prefix = "") {
  const hashes = {};
  for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const name = prefix + entry.name;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) Object.assign(hashes, hashQuestion(full, name + "/"));
    else if (entry.isFile()) hashes[name] = sha256(fs.readFileSync(full));
    else throw new Error(`Unsupported question entry: ${name}`);
  }
  return hashes;
}

// Single 16-hex (64-bit) digest over the whole question directory (filenames + file bytes).
// Any added, removed, renamed, or modified byte changes this digest.
export function questionDigest(hashes) {
  const hash = crypto.createHash("sha256");
  for (const name of Object.keys(hashes).sort()) {
    hash.update(name).update("\0").update(String(hashes[name])).update("\n");
  }
  return hash.digest("hex").slice(0, 16);
}

const approvalEntry = ({ reviewer, agent, approvedAt }) => ({ reviewer, ...(agent && { agent }), approvedAt });
const approvalKey = (approval) => `${approval.approvedAt} ${approval.reviewer}`;

// Oldest first, without duplicates and without the current approval.
export function mergeHistory(current, ...lists) {
  const all = new Map();
  const currentKey = current?.reviewer && current?.approvedAt ? approvalKey(current) : "";
  for (const approval of lists.flat()) {
    if (approval?.reviewer && approval.approvedAt && approvalKey(approval) !== currentKey) {
      all.set(approvalKey(approval), approvalEntry(approval));
    }
  }
  return [...all.values()].sort((a, b) => Date.parse(a.approvedAt) - Date.parse(b.approvedAt));
}

// Normalize a compact JSONL line ({ id, sha, by, ai, at, status? }) into the internal record shape.
function normalizeEvent(raw) {
  if (!object(raw)) return raw;
  if ("humanApproval" in raw || "hashes" in raw) return raw;
  const status = raw.status ?? "APPROVED";
  if (status !== "APPROVED") {
    return { status, ...(raw.at && { updatedAt: raw.at }), ...(raw.updatedAt && { updatedAt: raw.updatedAt }) };
  }
  return {
    status: "APPROVED",
    scope: REVIEW_SCOPE,
    sha: raw.sha,
    humanApproval: {
      kind: "human",
      decision: "APPROVED",
      reviewer: raw.by,
      ...(raw.ai !== undefined && { agent: raw.ai }),
      approvedAt: raw.at,
    },
  };
}

function contentMatches(record, hashes) {
  if (!object(record) || !object(hashes) || !Object.keys(hashes).length) return false;
  if (typeof record.sha === "string") {
    return COMPACT_SHA.test(record.sha) && record.sha.slice(0, 16) === questionDigest(hashes);
  }
  if (!object(record.hashes)) return false;
  const expected = Object.keys(hashes).sort();
  const saved = Object.keys(record.hashes).sort();
  if (expected.length !== saved.length) return false;
  for (let i = 0; i < expected.length; i++) {
    const name = expected[i];
    if (saved[i] !== name || record.hashes[name] !== hashes[name]) return false;
  }
  return true;
}

function eventTimestampMs(event) {
  const ts = event?.humanApproval?.approvedAt ?? event?.updatedAt ?? event?.at;
  if (typeof ts !== "string") return -Infinity;
  const parsed = Date.parse(ts);
  return Number.isFinite(parsed) ? parsed : -Infinity;
}

function sortEvents(events) {
  return events
    .map((event, index) => ({ event, index, ts: eventTimestampMs(event) }))
    .sort((a, b) => (a.ts !== b.ts ? a.ts - b.ts : a.index - b.index))
    .map(({ event }) => event);
}

/**
 * Load all review events from legacy `review-status.json` (frozen baseline)
 * and append-only `reviews/*.jsonl` shards. Returns Map<questionId, event[]>.
 */
export function loadReviewEvents(root) {
  const byId = new Map();
  const addEvent = (id, record) => {
    if (!byId.has(id)) byId.set(id, []);
    byId.get(id).push(normalizeEvent(record));
  };

  let loadedSource = false;

  const legacyPath = path.join(root, LEGACY_MANIFEST);
  if (fs.existsSync(legacyPath)) {
    const manifest = JSON.parse(fs.readFileSync(legacyPath, "utf8"));
    if (!object(manifest) || manifest.schemaVersion !== 1 || !object(manifest.records)) {
      throw new Error("Invalid review-status.json schema");
    }
    for (const [id, record] of Object.entries(manifest.records)) {
      addEvent(id, record);
    }
    loadedSource = true;
  }

  const reviewsDir = path.join(root, REVIEWS_DIR);
  if (fs.existsSync(reviewsDir)) {
    const entries = fs.readdirSync(reviewsDir, { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.endsWith(".jsonl"))
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b));
    for (const fileName of entries) {
      const fullPath = path.join(reviewsDir, fileName);
      const lines = fs.readFileSync(fullPath, "utf8").split(/\r?\n/);
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        let parsed;
        try {
          parsed = JSON.parse(line);
        } catch (err) {
          throw new Error(`Invalid review JSONL schema in ${REVIEWS_DIR}/${fileName}:${i + 1}: ${err.message}`);
        }
        if (!object(parsed) || typeof parsed.id !== "string" || !parsed.id.trim()) {
          throw new Error(`Invalid review JSONL schema in ${REVIEWS_DIR}/${fileName}:${i + 1}: missing question id`);
        }
        const { id, ...record } = parsed;
        addEvent(id, record);
      }
      loadedSource = true;
    }
  }

  if (!loadedSource) {
    throw new Error(`Missing review manifest schema (expected ${REVIEWS_DIR}/*.jsonl or ${LEGACY_MANIFEST})`);
  }

  for (const [id, events] of byId.entries()) {
    byId.set(id, sortEvents(events));
  }
  return byId;
}

function collectApprovalHistory(events, activeApproval) {
  const lists = [];
  let invalidHistory = false;
  for (const ev of events) {
    if (ev?.history !== undefined) {
      if (!Array.isArray(ev.history)) {
        invalidHistory = true;
      } else {
        for (const past of ev.history) {
          if (!object(past) || typeof past.reviewer !== "string" || !past.reviewer.trim() ||
              !UTC_TIME.test(past.approvedAt) || !Number.isFinite(Date.parse(past.approvedAt)) ||
              (past.agent !== undefined && (typeof past.agent !== "string" || !past.agent.trim()))) {
            invalidHistory = true;
          } else {
            lists.push(past);
          }
        }
      }
    }
    if (ev?.status === "APPROVED" && object(ev.humanApproval) &&
        typeof ev.humanApproval.reviewer === "string" && ev.humanApproval.reviewer.trim() &&
        typeof ev.humanApproval.approvedAt === "string" && UTC_TIME.test(ev.humanApproval.approvedAt) &&
        Number.isFinite(Date.parse(ev.humanApproval.approvedAt))) {
      lists.push(ev.humanApproval);
    }
  }
  if (invalidHistory) return { history: null, invalidHistory: true };
  return { history: mergeHistory(activeApproval, lists), invalidHistory: false };
}

/**
 * Resolve one question's review event stream against its current directory hashes.
 * - If the newest event explicitly sets a non-APPROVED status, it wins.
 * - Otherwise, prefer the newest valid APPROVED event matching `hashes` so concurrent
 *   approvals of an older snapshot never break a valid approval of the current files.
 * - All earlier valid approvals across all shards are preserved in `history`.
 */
export function resolveReviewEvents(events, hashes) {
  if (!events || events.length === 0) return undefined;
  const ordered = sortEvents(events);
  if (ordered.length === 1) return ordered[0];

  const latest = ordered[ordered.length - 1];
  let chosen = latest;

  if (latest?.status === "APPROVED" && hashes) {
    for (let i = ordered.length - 1; i >= 0; i--) {
      const candidate = ordered[i];
      if (candidate?.status === "APPROVED" && contentMatches(candidate, hashes) &&
          evaluateReview(candidate, hashes).status === "APPROVED") {
        chosen = candidate;
        break;
      }
    }
  }

  if (!object(chosen) || chosen.status !== "APPROVED") return chosen;

  const { history, invalidHistory } = collectApprovalHistory(ordered, chosen.humanApproval);
  if (invalidHistory) return { ...chosen, history: [{}] };
  const { history: _drop, ...rest } = chosen;
  return history.length ? { ...rest, history } : rest;
}

function approvalMetadataErrors(record) {
  const errors = [];
  const human = record.humanApproval;
  if (!object(human) || human.decision !== "APPROVED" || human.kind !== "human" ||
      typeof human.reviewer !== "string" || !human.reviewer.trim() ||
      typeof human.approvedAt !== "string" ||
      !UTC_TIME.test(human.approvedAt) ||
      !Number.isFinite(Date.parse(human.approvedAt))) errors.push("Missing explicit human approval/identity/UTC timestamp");
  else {
    const requiresAgent = Date.parse(human.approvedAt) >= AGENT_REQUIRED_AFTER_MS;
    if (human.agent !== undefined && (typeof human.agent !== "string" || !human.agent.trim())) {
      errors.push("Invalid agent identity in humanApproval.agent");
    } else if (requiresAgent && (typeof human.agent !== "string" || !human.agent.trim())) {
      errors.push("Missing explicit agent/model identity in humanApproval.agent");
    }
  }
  // Earlier approvals are kept for the record; they do not approve this version.
  if (record.history !== undefined && !(Array.isArray(record.history) && record.history.every((past) => object(past) &&
      typeof past.reviewer === "string" && past.reviewer.trim() && UTC_TIME.test(past.approvedAt) && Number.isFinite(Date.parse(past.approvedAt)) &&
      (past.agent === undefined || (typeof past.agent === "string" && past.agent.trim()))))) errors.push("Invalid approval history");
  if (record.scope !== REVIEW_SCOPE) errors.push("Missing or unsupported approval scope");
  return errors;
}

export function evaluateReview(record, hashes) {
  const errors = [];
  const result = (status = "UNREVIEWED") => ({ status: errors.length ? "UNREVIEWED" : status, errors });
  if (record === undefined) return result();
  if (!object(record) || !STATUSES.includes(record.status)) {
    errors.push("Invalid review record/status");
    return result();
  }
  // AI reports and the presence of metadata never grant human approval.
  if (record.status === "APPROVED") {
    errors.push(...approvalMetadataErrors(record));
    for (const name of ["instruction.md", "golden_solution.md", "detailed_solution.md"]) {
      if (!Object.hasOwn(hashes, name)) errors.push(`Missing required content: ${name}`);
    }
  }
  if (record.sha !== undefined) {
    if (typeof record.sha !== "string" || !COMPACT_SHA.test(record.sha)) {
      errors.push("Invalid directory digest: sha");
    } else if (!Object.keys(hashes).length || record.sha.slice(0, 16) !== questionDigest(hashes)) {
      errors.push("Content changed: directory digest mismatch");
    }
  } else if (record.status === "APPROVED" || record.hashes !== undefined) {
    if (!object(record.hashes) || !Object.keys(record.hashes).length) errors.push("Missing SHA-256 hashes");
    else {
      const expected = Object.keys(hashes).sort();
      const saved = Object.keys(record.hashes).sort();
      if (JSON.stringify(expected) !== JSON.stringify(saved)) errors.push("Reviewed file set changed or incomplete");
      for (const name of saved) {
        if (typeof record.hashes[name] !== "string" || !/^[a-f0-9]{64}$/.test(record.hashes[name])) errors.push(`Invalid SHA-256: ${name}`);
        else if (record.hashes[name] !== hashes[name]) errors.push(`Content changed: ${name}`);
      }
    }
  }
  return result(record.status);
}

// Early approvals carry an account instead of a name. The maintainer confirmed whose
// they are: the first three are Mengmeng Luo (GitHub lmm2024, which uploaded every
// one of them). The records keep their original text.
const REVIEWER_NAMES = {
  "local-admin@example.invalid (local-developer)": "Mengmeng Luo",
  "local-audit-human-reviewer": "Mengmeng Luo",
  "lmm2024": "Mengmeng Luo",
  "Token Zhang (tokenzhang)": "Zhishuai Zhang",
};

function publicApproval({ reviewer, agent, approvedAt }) {
  const name = reviewer.trim();
  const by = Object.hasOwn(REVIEWER_NAMES, name) ? REVIEWER_NAMES[name] : name.includes("@") ? "" : name;
  const ai = !agent || agent.trim() === "none" || agent.includes("@") ? "" : agent.trim();
  return { ...(by && { by }), ...(ai && { ai }), at: approvedAt };
}

// Keep every dated decision, including reviews of prior versions. These events
// never decide the status of the current files. Only evaluateReview does that.
function reviewTimeline(events = []) {
  const decisions = [], approvals = [];
  for (const event of events) {
    if (!STATUSES.includes(event?.status)) continue;
    if (event.status !== "APPROVED") {
      const at = event.updatedAt ?? event.at;
      if (typeof at === "string" && UTC_TIME.test(at) && Number.isFinite(Date.parse(at))) decisions.push({ status: event.status, at });
      continue;
    }
    if (approvalMetadataErrors(event).length) continue;
    const saved = event.sha !== undefined ? typeof event.sha === "string" && COMPACT_SHA.test(event.sha) :
      object(event.hashes) && Object.keys(event.hashes).length &&
      Object.values(event.hashes).every(value => typeof value === "string" && /^[a-f0-9]{64}$/.test(value));
    if (saved) approvals.push(...(event.history ?? []), event.humanApproval);
  }
  for (const approval of mergeHistory(null, approvals)) {
    decisions.push({ status: "APPROVED", ...publicApproval(approval) });
  }
  return decisions;
}

// The last three people who approved the question, newest first. Each appears once,
// with the AI and time of their latest approval; review-status.json keeps the rest.
// Anything else that looks like an email address is never published.
export function reviewLog(record) {
  const people = new Map();
  for (const review of [record.humanApproval, ...(record.history ?? []).toReversed()].map(publicApproval)) {
    if (!people.has(review.by)) people.set(review.by, { ...review, at: review.at.slice(0, 16) + "Z" });
  }
  return [...people.values()].slice(0, 3);
}

export function scanReviews(root) {
  const eventsById = loadReviewEvents(root);
  const difficulty = JSON.parse(fs.readFileSync(path.join(root, "difficulty.json"), "utf8"));
  const exercises = JSON.parse(fs.readFileSync(path.join(root, "exercises.json"), "utf8"));
  const questions = new Map();
  const errors = [];
  const counts = () => Object.fromEntries(STATUSES.map((status) => [status, 0]));
  const total = counts(), groups = {}, byBook = {};
  for (const book of ["razavi", "gray", "allen"]) {
    const indexed = new Set(Object.values(difficulty[book]).flat());
    const actual = fs.readdirSync(path.join(root, book), { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(root, book, entry.name, "instruction.md")))
      .map((entry) => entry.name);
    for (const id of new Set([...indexed, ...actual])) {
      if (!indexed.has(id)) errors.push(`${id}: Question missing from difficulty index`);
      const dir = path.join(root, book, id);
      const hashes = fs.existsSync(dir) ? hashQuestion(dir) : {};
      const record = resolveReviewEvents(eventsById.get(id), hashes);
      const review = evaluateReview(record, hashes);
      if (!fs.existsSync(dir)) review.errors.push("Question directory missing");
      if (review.errors.length) review.status = "UNREVIEWED";
      if (review.status === "APPROVED") review.log = reviewLog(record);
      review.timeline = reviewTimeline(eventsById.get(id));
      questions.set(id, review);
      errors.push(...review.errors.map((message) => `${id}: ${message}`));
      const chapter = exercises[id]?.ch ?? "unknown";
      const group = groups[`${book}/chapter-${chapter}`] ??= counts();
      group[review.status]++;
      const bookCounts = byBook[book] ??= counts();
      bookCounts[review.status]++;
      total[review.status]++;
    }
  }
  for (const id of eventsById.keys()) {
    if (!questions.has(id)) errors.push(`${id}: Review record refers to a nonexistent question`);
  }
  return { questions, errors, total, byBook, groups };
}
