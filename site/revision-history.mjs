import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

// Group timelines by chapter to limit the number of static assets. Their hash
// changes on review-only updates independently of the question content version.
export function writeHistory(root, dist, books, index, reviews, hash) {
  const revisions = contentHistory(root, books);
  const dir = path.join(dist, "assets", "history");
  fs.mkdirSync(dir, { recursive: true });
  for (const chapter of Map.groupBy(index, q => q.book + "/" + q.ch).values()) {
    const timelines = {};
    for (const { book, id } of chapter) {
      const events = [...(revisions?.get(book + "/" + id) ?? []), ...reviews.get(id).timeline];
      timelines[id] = events.sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
    }
    const data = JSON.stringify({ complete: revisions !== null, timelines });
    const version = hash(data);
    fs.writeFileSync(path.join(dir, version + ".json"), data);
    for (const q of chapter) q.history = version;
  }
}

// One Git walk for all books. Combined merge diffs include conflict resolutions
// without listing ordinary changes a second time at their merge commit.
function contentHistory(root, books) {
  const git = (...args) => execFileSync("git", args, {
    cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"],
  });
  try {
    if (git("rev-parse", "--is-shallow-repository").trim() !== "false") throw new Error("shallow checkout");
  } catch (error) {
    // Source archives and shallow clones cannot supply a reliable first revision.
    if (process.env.GITHUB_ACTIONS) throw error;
    console.warn("Content history unavailable. Build from a full Git checkout to include it.");
    return null;
  }
  const log = git("log", "--no-color", "--full-history", "--diff-merges=combined", "--no-renames",
    "--format=@@%H %ct", "--name-status", "--", ...books);
  return parseContentHistory(log);
}

export function parseContentHistory(log) {
  const history = new Map();
  let commit, at;
  for (const line of log.split(/\r?\n/)) {
    const header = /^@@([a-f0-9]{40}) (\d+)$/.exec(line);
    if (header) {
      commit = header[1];
      at = new Date(Number(header[2]) * 1000).toISOString();
      continue;
    }
    const [change, name] = line.split("\t");
    if (!name) continue;
    const [book, id, file] = name.split("/");
    if (!commit || !file) continue;
    const key = book + "/" + id;
    if (!history.has(key)) history.set(key, []);
    const revisions = history.get(key);
    if (revisions.at(-1)?.commit !== commit) revisions.push({ commit, at, added: true, parts: [] });
    if (!/^A+$/.test(change)) revisions.at(-1).added = false;
    const part = file.startsWith("instruction.") ? "question"
      : file.startsWith("golden_solution.") ? "answer"
      : file.startsWith("detailed_solution.") ? "detailed"
      : /\.(png|svg|jpe?g|webp)$/i.test(file) ? "figures" : "other";
    const { parts } = revisions.at(-1);
    if (!parts.includes(part)) parts.push(part);
  }
  return history;
}
