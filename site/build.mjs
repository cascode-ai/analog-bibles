// Writes dist/: the reader page, index.json, and q/<id>/ for every question.
// For a fast page it also writes content-hashed files that browsers may cache
// for good (see _headers below): the page's script and stylesheet, a light
// index without the question texts, the texts for the search box apart, and
// one b/<id>.<hash>.json per question with all its Markdown files.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { scanReviews } from "./review-status.mjs";
import { writeHistory } from "./revision-history.mjs";
import { createMathCheck } from "./check-math.mjs";
import katex from "katex";
import { chapterTitles } from "./chapter-titles.mjs";
import { copySimulations } from "./simulation-assets.mjs";
import { renderSimulationDirectory } from "./simulation-directory.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const books = ["razavi", "gray", "allen"];
const difficulty = JSON.parse(fs.readFileSync(path.join(root, "difficulty.json"), "utf8"));
// Each question's exercise number in its book and its chapter.
const exercises = JSON.parse(fs.readFileSync(path.join(root, "exercises.json"), "utf8"));
const reviews = scanReviews(root);
for (const error of reviews.errors) console.warn(`Review invalidated: ${error}`);

fs.rmSync(dist, { recursive: true, force: true });
fs.cpSync(path.join(root, "site/public"), dist, { recursive: true });
const simulations = copySimulations(root, dist, exercises, difficulty);

const diagrams = (dir, files) => {
  const out = {};
  for (const file of files) {
    const match = file.match(/^(diagram-\d+)\.svg$/);
    if (!match) continue;
    const cir = path.join(dir, `${match[1]}.cir`);
    const first = fs.existsSync(cir) ? fs.readFileSync(cir, "utf8").split("\n")[0] : "";
    out[match[1]] = first.startsWith("*") ? first.replace(/^\*\s*/, "").trim() : "";
  }
  return Object.keys(out).length ? out : undefined;
};

const hash = (data) => crypto.createHash("sha256").update(data).digest("hex").slice(0, 10);
fs.mkdirSync(path.join(dist, "b"), { recursive: true });

const index = [];
const mathCheck = createMathCheck();
const chineseQuestionTexts = {};
for (const book of books) {
  for (const [level, ids] of Object.entries(difficulty[book])) {
    for (const id of ids) {
      const dir = path.join(root, book, id);
      const files = fs.readdirSync(dir).sort();
      fs.cpSync(dir, path.join(dist, "q", id), { recursive: true });
      // Bind both Markdown and figures to the hash of the whole question.
      const h = crypto.createHash("sha256");
      for (const f of files) h.update(f).update("\0").update(fs.readFileSync(path.join(dir, f))).update("\0");
      const v = h.digest("hex").slice(0, 10);
      const md = {};
      for (const f of files) {
        if (!f.endsWith(".md")) continue;
        md[f] = fs.readFileSync(path.join(dir, f), "utf8");
        mathCheck.check(`${book}/${id}/${f}`, md[f]);
      }
      if (md["instruction.zh.md"]) chineseQuestionTexts[id] = md["instruction.zh.md"];
      fs.writeFileSync(path.join(dist, "b", `${id}.${v}.json`), JSON.stringify(md));
      const images = files.filter((f) => /\.(?:png|svg)$/i.test(f));
      if (images.length) {
        const versionDir = path.join(dist, "b", `${id}.${v}`);
        fs.mkdirSync(versionDir);
        for (const image of images) fs.copyFileSync(path.join(dir, image), path.join(versionDir, image));
      }
      index.push({
        v,
        versionedImages: true,
        id,
        reviewStatus: reviews.questions.get(id)?.status ?? "UNREVIEWED",
        // Who approved it, with which AI and when, newest first; approved questions only.
        ...(reviews.questions.get(id)?.log && { reviews: reviews.questions.get(id).log }),
        book,
        ...(Object.hasOwn(simulations, id) ? { sim: 1 } : {}),
        level,
        ex: exercises[id].ex,
        ch: exercises[id].ch,
        // The question text, for the search box.
        t: fs.readFileSync(path.join(dir, "instruction.md"), "utf8"),
        figs: files.filter((f) => f.startsWith("figure-")),
        // Pixel sizes of those figures, so the page can lay them out before they load.
        ...figureSizes(dir, files.filter((f) => f.startsWith("figure-"))),
        refs: files.filter((f) => f.startsWith("reference-")),
        // A worked, step-by-step solution, where one has been written.
        sol: files.includes("detailed_solution.md") ? 1 : 0,
        // A Chinese translation of the question, the answer and, where there
        // is one, the worked solution. Only when all of these are translated:
        // a half-translated question (a translation still in progress) stays
        // in English.
        zh: ["instruction.md", "golden_solution.md", "detailed_solution.md"]
          .filter((f) => files.includes(f))
          .every((f) => files.includes(f.replace(/\.md$/, ".zh.md"))) ? 1 : 0,
        // Drawn diagrams of the worked solution: name -> caption (the first
        // comment line of its netlist), only for those with an SVG.
        diags: diagrams(dir, files),
      });
    }
  }
}
console.log(mathCheck.finish());
// Width and height from each PNG's header; nothing for a question without figures.
function figureSizes(dir, figures) {
  if (!figures.length) return {};
  return { figSizes: figures.map((name) => {
    const png = fs.readFileSync(path.join(dir, name));
    return png.toString("latin1", 1, 4) === "PNG" ? [png.readUInt32BE(16), png.readUInt32BE(20)] : null;
  }) };
}
// Textbook order: book, chapter, then the problems in the order the book has
// them (numbered ids), each chapter's simulation problems after its others.
const bookOrder = Object.fromEntries(books.map((b, i) => [b, i]));
const seq = (q) => (/^[RGA]\d+$/.test(q.id) ? [0, Number(q.id.slice(1))] : [1, q.id]);
index.sort((a, b) => {
  if (a.book !== b.book) return bookOrder[a.book] - bookOrder[b.book];
  if (a.ch !== b.ch) return a.ch - b.ch;
  const [ka, va] = seq(a);
  const [kb, vb] = seq(b);
  if (ka !== kb) return ka - kb;
  return va < vb ? -1 : va > vb ? 1 : 0;
});
writeHistory(root, dist, books, index, reviews.questions, hash);
// The full index stays at /index.json for anyone who reads it directly.
fs.writeFileSync(path.join(dist, "index.json"), JSON.stringify(index));

const siteOrigin = "https://analog-bibles.tokenzhang.com";
const publicPaths = ["/", "/zh/", "/browse", "/sim/", ...index.flatMap(q =>
  ["en", "zh"].map(lang => `/browse?id=${encodeURIComponent(q.id)}&amp;lang=${lang}`))];
fs.writeFileSync(path.join(dist, "sitemap.xml"), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...publicPaths.map(route => `  <url><loc>${siteOrigin}${route}</loc></url>`),
  '</urlset>',
  '',
].join("\n"));

// The page loads a light index (no question texts: they are most of the
// bytes) and fetches the texts only when someone searches.
const light = JSON.stringify(index.map(({ t, ...rest }) => rest));
const search = JSON.stringify(Object.fromEntries(index.map((q) => [q.id, q.t])));
const searchZh = JSON.stringify(chineseQuestionTexts);
const files = {
  index: `/assets/index.${hash(light)}.json`,
  search: `/assets/search.${hash(search)}.json`,
  searchZh: `/assets/searchZh.${hash(searchZh)}.json`,
};
fs.mkdirSync(path.join(dist, "assets"), { recursive: true });
fs.writeFileSync(path.join(dist, files.index.slice(1)), light);
fs.writeFileSync(path.join(dist, files.search.slice(1)), search);
fs.writeFileSync(path.join(dist, files.searchZh.slice(1)), searchZh);

// Keep the template off /browse so the existing assets-first routing sends
// that path to the Worker for per-problem metadata, even without JavaScript.
let html = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const hashedAssets = {};
for (const name of ["app.js", "motion.js", "style.css", "formulas.js", "study-lists.js", "vendor/marked-12.0.2.min.js"]) {
  const data = fs.readFileSync(path.join(dist, name));
  const ext = path.extname(name).slice(1), base = path.basename(name).split(".")[0];
  const hashed = `/assets/${base}.${hash(data)}.${ext}`;
  fs.writeFileSync(path.join(dist, hashed.slice(1)), data);
  hashedAssets[name] = hashed;
  html = html.replace(`"/${name}"`, `"${hashed}"`);
}
const sanitizer = fs.readFileSync(fileURLToPath(import.meta.resolve("dompurify/purify.min.js")));
const sanitizerAsset = `/assets/purify.${hash(sanitizer)}.js`;
fs.writeFileSync(path.join(dist, sanitizerAsset.slice(1)), sanitizer);
html = html.replace('"/purify.js"', `"${sanitizerAsset}"`);
// Keep the reader and build check on the same pinned KaTeX release. The CSS
// references fonts/ relative to itself, so version the whole directory.
const katexDist = path.dirname(fileURLToPath(import.meta.resolve("katex")));
const katexAssets = `/assets/katex-${katex.version}/`;
const katexTarget = path.join(dist, katexAssets.slice(1));
fs.mkdirSync(katexTarget, { recursive: true });
for (const name of ["katex.min.js", "katex.min.css", "fonts"]) {
  fs.cpSync(path.join(katexDist, name), path.join(katexTarget, name), { recursive: true });
}
fs.copyFileSync(path.join(katexDist, "../LICENSE"), path.join(katexTarget, "LICENSE"));
html = html.replaceAll('"/katex/', `"${katexAssets}`);
// Content-hash the Simulation Lab's ngspice WASM and startup script under /assets/
// so Cloudflare Serves them with immutable long-term caching.
const simWasmSrc = path.join(dist, "sim/vendor/ngspice.wasm");
const simSpinitSrc = path.join(dist, "sim/vendor/spinit");
const simWasmData = fs.readFileSync(simWasmSrc);
const simSpinitData = fs.readFileSync(simSpinitSrc);
const simAssets = {
  wasm: `/assets/ngspice.${hash(simWasmData)}.wasm`,
  spinit: `/assets/spinit.${hash(simSpinitData)}.txt`,
};
fs.writeFileSync(path.join(dist, simAssets.wasm.slice(1)), simWasmData);
fs.writeFileSync(path.join(dist, simAssets.spinit.slice(1)), simSpinitData);
fs.rmSync(simWasmSrc);
fs.rmSync(simSpinitSrc);
const simHtmlPath = path.join(dist, "sim/index.html");
let simHtml = fs.readFileSync(simHtmlPath, "utf8");
simHtml = simHtml
  .replace('<!-- simulation-directory -->', () => renderSimulationDirectory(simulations))
  .replace('href="/style.css"', `href="${hashedAssets["style.css"]}"`)
  .replace('<meta charset="utf-8">', `<meta charset="utf-8">\n  <script>window.AB_SIM=${JSON.stringify(simAssets)};</script>`);
fs.writeFileSync(simHtmlPath, simHtml);
const chapterTitlesJson = JSON.stringify(chapterTitles).replaceAll("<", "\\u003c");
// The official Actions workflow builds the commit checked out for this run.
const releaseCommit = process.env.GITHUB_REPOSITORY === "cascode-ai/analog-bibles" &&
  /^[0-9a-f]{40}$/.test(process.env.GITHUB_SHA ?? "") ? process.env.GITHUB_SHA : undefined;
const boot = `<script>window.AB=${JSON.stringify(files)};AB.chapterTitles=${chapterTitlesJson};` +
  (releaseCommit ? `AB.releaseCommit=${JSON.stringify(releaseCommit)};` : "") +
  `AB.indexP=fetch(AB.index).then((r)=>{if(!r.ok)throw new Error(r.status);return r.json()});AB.indexP.catch(()=>{});</script>`;
html = html.replace("<meta charset=\"utf-8\">", `<meta charset="utf-8">\n${boot}`);
fs.writeFileSync(path.join(dist, "reader-shell.html"), html);

// Wafer Floorplan homepages (/ -> dist/index.html, /zh/ -> dist/zh/index.html),
// with content-hashed CSS/JS under /assets/ and DATA synced from difficulty.json.
const cleanSnippet = (md, maxLen) => {
  const firstPara = String(md || "").trim().split(/\n\s*\n/)[0] || "";
  let s = firstPara
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\[Fig\.\s*(\d+)\]/gi, "Fig. $1")
    .replace(/\[图\s*(\d+)\]/g, "图 $1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\\mu\b/g, "µ").replace(/\\Omega\b/g, "Ω").replace(/\\omega\b/g, "ω")
    .replace(/\\pi\b/g, "π").replace(/\\lambda\b/g, "λ").replace(/\\beta\b/g, "β")
    .replace(/\\alpha\b/g, "α").replace(/\\gamma\b/g, "γ").replace(/\\Delta\b/g, "Δ")
    .replace(/\\phi\b/g, "φ").replace(/\\theta\b/g, "θ").replace(/\\tau\b/g, "τ")
    .replace(/\\pm\b/g, "±").replace(/\\times\b/g, "×").replace(/\\cdot\b/g, "·")
    .replace(/\\(?:cdots|ldots|dots)\b/g, "…")
    .replace(/\\approx\b/g, "≈").replace(/\\le\b/g, "≤").replace(/\\ge\b/g, "≥")
    .replace(/\\neq\b/g, "≠").replace(/\\infty\b/g, "∞").replace(/\\circ\b/g, "°")
    .replace(/\\(?:mathrm|text|mathbf|mathit|operatorname)\{([^}]*)\}/g, "$1")
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, "$1/$2")
    .replace(/\\sqrt\{([^}]*)\}/g, "√($1)")
    .replace(/\\(?:left|right|quad|qquad|,|;|!)\b/g, "")
    .replace(/\\[a-zA-Z]+/g, "")
    .replace(/\\ /g, " ")
    .replace(/[$`]/g, "")
    .replace(/\{,\}/g, ",")
    .replace(/[{}]/g, "")
    .replace(/_([A-Za-z0-9]+)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
  if (s.length > maxLen) s = s.slice(0, maxLen).replace(/[\s,.;:，。；：、]+$/, "") + "…";
  return s;
};
const homeDir = path.join(root, "site/home");
const waferData = [];
const homeMetaEn = {};
const homeMetaZh = {};
for (const q of index) {
  homeMetaEn[q.id] = [q.ex, q.ch, cleanSnippet(q.t, 150)];
  homeMetaZh[q.id] = [q.ex, q.ch, cleanSnippet(chineseQuestionTexts[q.id] || q.t, 76)];
}
const homeMetaEnJson = JSON.stringify(homeMetaEn);
const homeMetaZhJson = JSON.stringify(homeMetaZh);
const homeMetaEnHashed = `/assets/home-meta.en.${hash(homeMetaEnJson)}.json`;
const homeMetaZhHashed = `/assets/home-meta.zh.${hash(homeMetaZhJson)}.json`;
fs.writeFileSync(path.join(dist, homeMetaEnHashed.slice(1)), homeMetaEnJson);
fs.writeFileSync(path.join(dist, homeMetaZhHashed.slice(1)), homeMetaZhJson);

for (const book of books) {
  const entries = [];
  for (const [level, ids] of Object.entries(difficulty[book])) {
    for (const id of ids) entries.push([book, id, level]);
  }
  entries.sort((a, b) => {
    const [ka, va] = seq({ id: a[1] });
    const [kb, vb] = seq({ id: b[1] });
    if (ka !== kb) return ka - kb;
    return va < vb ? -1 : va > vb ? 1 : 0;
  });
  waferData.push(...entries);
}
// Approved (human-reviewed) problems per book, shown under the homepage count.
const reviewedCounts = Object.fromEntries(books.map((b) => [b, 0]));
for (const q of index) if (q.reviewStatus === "APPROVED") reviewedCounts[q.book] += 1;
const homeCss = fs.readFileSync(path.join(homeDir, "wafer-home.css"));
const homeCssHashed = `/assets/wafer-home.${hash(homeCss)}.css`;
fs.writeFileSync(path.join(dist, homeCssHashed.slice(1)), homeCss);

const homeJs = Buffer.from(
  fs.readFileSync(path.join(homeDir, "wafer-home.js"), "utf8")
    .replace("const readerAssets=[];", () => `const readerAssets=${JSON.stringify([
      files.index, hashedAssets["app.js"], hashedAssets["style.css"],
    ])};`)
    .replace(/^const DATA=\[\[.*?\]\];$/m, `const DATA=${JSON.stringify(waferData)};`)
    .replace("const chapterTitles={};", () => `const chapterTitles=${chapterTitlesJson};`)
    .replace("const reviewedCounts={};", () => `const reviewedCounts=${JSON.stringify(reviewedCounts)};`),
  "utf8",
);
const homeJsHashed = `/assets/wafer-home.${hash(homeJs)}.js`;
fs.writeFileSync(path.join(dist, homeJsHashed.slice(1)), homeJs);

for (const rel of ["index.html", "zh/index.html"]) {
  const metaHref = rel.startsWith("zh/") ? homeMetaZhHashed : homeMetaEnHashed;
  const homeHtml = fs.readFileSync(path.join(homeDir, rel), "utf8")
    .replace(/(href=")(?:\.\.?\/)?wafer-home\.css(")/, `$1${homeCssHashed}$2`)
    .replace(/(src=")(?:\.\.?\/)?wafer-home\.js(")/, `$1${homeJsHashed}$2`)
    .replace(/<html /, `<html data-meta="${metaHref}" `);
  const out = path.join(dist, rel);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, homeHtml);
}

// Hashed files never change under their name; the page itself is always
// checked. Unversioned /q/ files remain available for direct links and fallback.
fs.writeFileSync(path.join(dist, "_headers"), `/assets/*
  Cache-Control: public, max-age=31536000, immutable
/b/*
  Cache-Control: public, max-age=31536000, immutable
/q/*
  Cache-Control: public, max-age=3600, stale-while-revalidate=604800
`);
console.log(`dist/: ${index.length} questions; light index ${(light.length / 1024).toFixed(0)} KB (full ${(JSON.stringify(index).length / 1024).toFixed(0)} KB)`);
