import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import crypto from "node:crypto";
import { test } from "node:test";

const source = fs.readFileSync(new URL("public/app.js", import.meta.url), "utf8");
const distFile = (name) => fs.readFileSync(new URL(`../dist/${name.replace(/^\//, "")}`, import.meta.url), "utf8");
const html = distFile("reader-shell.html");
const boot = JSON.parse(html.match(/window\.AB=(\{[^;]+\});/)[1]);
const index = JSON.parse(distFile(boot.index));
const texts = JSON.parse(distFile(boot.search));
const chineseTexts = JSON.parse(distFile(boot.searchZh));
const fullIndex = JSON.parse(distFile("index.json"));
const exercises = JSON.parse(fs.readFileSync(new URL("../exercises.json", import.meta.url), "utf8"));

function app(fetchResponse = () => new Promise(() => {})) {
  // Load the actual browser script; leave its initial fetch pending so tests
  // can exercise filtering without rendering cards.
  const element = { dataset: {}, addEventListener() {}, setAttribute() {} };
  const requests = [];
  const context = vm.createContext({
    URLSearchParams,
    location: { search: "", pathname: "/browse" },
    localStorage: { getItem() { return null; }, setItem() {} },
    crypto: { randomUUID() { return "test-client"; } },
    document: {
      body: { dataset: {}, classList: { toggle() {} } }, documentElement: {},
      getElementById() { return element; },
      querySelector() { return null; },
      querySelectorAll() { return []; }, addEventListener() {},
    },
    window: { AB: { ...boot, indexP: new Promise(() => {}) }, addEventListener() {} },
    ResizeObserver: class {},
    enableCardSwipe() {}, turnCard: (direction, update) => update(), foldPanel: (panel, forward, update) => update(),
    fetch: (url) => { requests.push(url); return fetchResponse(url); },
  });
  vm.runInContext(source + `\nglobalThis.filtering = {
    state, matches, refilter, loadSearch, bundle, asset, problemTitle,
    searchExcerpt,
    setSearchText: (texts, zh = null) => { searchText = texts; searchTextZh = zh; },
    setRender: (fn) => { render = fn; },
  };`, context);
  return { ...context.filtering, requests };
}

function search(query, options = {}, data = index, loadedTexts = null) {
  const { state, matches, setSearchText } = app();
  setSearchText(loadedTexts);
  Object.assign(state, options, { all: data, search: query });
  return data.filter((q) => matches(q)).map((q) => q.id);
}

test("build preserves the original exercise/chapter mapping for every indexed question", () => {
  assert.ok(index.length > 0);
  assert.equal(index.length, fullIndex.length);
  for (const q of index) {
    assert.equal(q.ex, exercises[q.id].ex, q.id);
    assert.equal(q.ch, exercises[q.id].ch, q.id);
    assert.ok(!("t" in q), "the startup index must stay light");
    assert.match(q.v, /^[a-f0-9]{10}$/);
  }
  assert.equal(index.find((q) => q.id === "A168").ex, "5.3-3");
});

test("Allen textbook references ignore book-name case and allow extra spacing", () => {
  for (const query of ["Allen 5.3-3", "allen 5.3-3", "ALLEN 5.3-3", "aLlEn   5.3-3"]) {
    assert.deepEqual(search(query), ["A168"]);
  }
});

test("Razavi 7.6 returns only that book's mapped exercises, if any", () => {
  assert.deepEqual(search("Razavi 7.6"), ["R333", "R334", "R335", "R336", "R337", "R338"]);
  assert.ok(!search("Razavi 7.6").includes("grsim-07-06"));
});

test("textbook references accept problem or problems before the number", () => {
  for (const [book, number] of [["Razavi", "7.6"], ["Allen", "5.3-3"], ["Gray", "1.1(a)"]]) {
    for (const label of ["problem", "problems", "PROBLEMS"]) {
      assert.deepEqual(search(`${book}  ${label}  ${number}`), search(`${book} ${number}`));
    }
  }
  assert.deepEqual(search("razavi problems 7.6"), ["R333", "R334", "R335", "R336", "R337", "R338"]);
  assert.deepEqual(search("razavi problems 7.600"), []);
  assert.deepEqual(search("Allen problems 5.3-3", { scope: "razavi" }), []);
});

test("recognizes common English and Chinese question-number spellings", () => {
  for (const query of ["P7.6", "Problem 7.6", "习题 7.6", "第７．６题"]) {
    assert.deepEqual(search(query, { scope: "razavi" }), search("Razavi 7.6"));
  }
  for (const query of ["Gray 1.1a", "Gray 1.1 (a)", "格雷 第１．１（ａ）题"]) {
    assert.deepEqual(search(query), ["G001"]);
  }
  assert.deepEqual(search("拉扎维习题７．６"), search("Razavi 7.6"));
  assert.deepEqual(search("Ｇ45"), ["G045"]);
  assert.deepEqual(search("g45", { scope: "razavi" }), []);
});

test("falls back to the whole problem only when a subpart is not indexed in its book", () => {
  assert.deepEqual(search("2.16(a)").sort(), ["G045", "R044"]);
  assert.deepEqual(search("Razavi 2.16a"), ["R044"]);
  assert.deepEqual(search("Gray 1.1(a)", { level: "hard" }), []);
  const data = ["7.6", "7.60", "7.6-1", "7.6(b)"].map((ex, i) => ({
    id: `R${i}`, book: "razavi", level: "easy", ex,
  }));
  assert.deepEqual(search("7.6a", {}, data), ["R0"]);
  assert.deepEqual(search("7.6b", {}, data), ["R3"]);
});

test("bare exercise numbers work with each selected textbook", () => {
  for (const [scope, number] of [["allen", "5.3-3"], ["gray", "7.6"], ["razavi", "2.1"]]) {
    const expected = index.filter((q) => q.book === scope && q.ex.replace(/\s*\(.*$/, "") === number);
    assert.ok(expected.length > 0);
    assert.deepEqual(search(number, { scope }), expected.map((q) => q.id));
  }
  assert.deepEqual(search("Allen 5.3-3", { scope: "razavi" }), []);
});

test("exercise search cannot fall back to partial numbers or text references", () => {
  const data = ["7.6", "7.60", "17.6", "7.6-1", "7.6(a)"].map((ex, i) => ({
    id: `R${i}`, book: "razavi", level: "easy", ex, t: "See Problem 7.6 and 7.60",
  }));
  for (const query of ["7.6", "Razavi 7.6", "razavi problems 7.6", "Razavi problem 7.6"]) {
    assert.deepEqual(search(query, {}, data), ["R0", "R4"]);
  }
  assert.deepEqual(search("Razavi 7.6(a)", {}, data), ["R4"]);
  assert.deepEqual(search("Razavi 7.600", {}, data), []);
});

test("parenthesized subparts and appendix exercise numbers remain searchable", () => {
  assert.deepEqual(search("Gray 1.1"), ["G001", "G002"]);
  assert.deepEqual(search("Gray 1.1(a)"), ["G001"]);
  for (const ex of ["A-1", "5.1-7 (active load inverter)"]) {
    const expected = index.filter((q) => q.book === "allen" && q.ex === ex);
    assert.ok(expected.length > 0);
    assert.deepEqual(search(`Allen ${ex}`), expected.map((q) => q.id));
  }
});

test("internal IDs work without texts; lazy texts and the legacy index keep text search", () => {
  assert.deepEqual(search("a168"), ["A168"]);
  const text = "MOSFET";
  const expected = fullIndex.filter((q) => q.id.toLowerCase().includes(text.toLowerCase()) || q.t.toLowerCase().includes(text.toLowerCase()));
  assert.ok(expected.length > 0);
  assert.deepEqual(search(text), []);
  assert.deepEqual(search(text, {}, index, texts), expected.map((q) => q.id));
  assert.deepEqual(search(text, {}, fullIndex), expected.map((q) => q.id));
  assert.equal(search("").length, index.length);
});

test("textbook numbers have identical results before and after lazy texts arrive", () => {
  for (const query of ["Allen 5.3-3", "Razavi problems 7.6", "Gray 1.1(a)", "Razavi problem 7.600"]) {
    assert.deepEqual(search(query), search(query, {}, index, texts));
    assert.deepEqual(search(query), search(query, {}, fullIndex));
  }
});

test("search texts stay lazy, share one request and refilter after loading", async () => {
  let deliver;
  const { state, requests, refilter, loadSearch, setRender } = app(() => new Promise((resolve) => { deliver = resolve; }));
  let renders = 0;
  setRender(() => { renders++; });
  Object.assign(state, { all: index, shuffled: index, ready: true, search: "MOSFET" });
  assert.deepEqual(requests, []);
  refilter();
  assert.equal(state.cards.length, 0);
  const pending = loadSearch();
  assert.equal(loadSearch(), pending);
  assert.deepEqual(requests, [boot.search]);
  deliver({ ok: true, json: async () => texts });
  await pending;
  const expected = fullIndex.filter((q) => q.t.toLowerCase().includes("mosfet")).map((q) => q.id);
  assert.deepEqual(Array.from(state.cards, (q) => q.id), expected);
  assert.equal(renders, 1);
  await loadSearch();
  assert.equal(requests.length, 1);
});

test("late search-text responses respect the reader's current textbook query", async () => {
  let deliver;
  const { state, loadSearch, refilter, setRender } = app(() => new Promise((resolve) => { deliver = resolve; }));
  setRender(() => assert.fail("a late index must not replace the open textbook result"));
  Object.assign(state, { all: index, shuffled: index, ready: true, search: "MOSFET" });
  const pending = loadSearch();
  state.search = "Allen problems 5.3-3";
  refilter();
  deliver({ ok: true, json: async () => texts });
  await pending;
  assert.deepEqual(Array.from(state.cards, (q) => q.id), ["A168"]);
});

test("Chinese text is fetched once on demand and matches the actual translated question", async () => {
  const { state, matches, loadSearch, requests } = app(async () => ({ ok: true, json: async () => chineseTexts }));
  const q = index.find(({ id }) => id === "R002");
  state.search = "跨导";
  assert.match(chineseTexts[q.id], /跨导/);
  assert.equal(matches(q), false);
  assert.deepEqual(requests, []);
  const pending = loadSearch(true);
  assert.equal(loadSearch(true), pending);
  await pending;
  assert.equal(matches(q), true);
  assert.deepEqual(requests, [boot.searchZh]);
});

test("failed search-text fetches can retry and never block metadata searches", async () => {
  let attempts = 0;
  const { state, matches, loadSearch } = app(async () => ++attempts === 1
    ? { ok: false, status: 503 } : { ok: true, json: async () => texts });
  state.search = "Allen 5.3-3";
  await loadSearch();
  assert.ok(matches(index.find((q) => q.id === "A168")));
  await loadSearch();
  assert.equal(attempts, 2);
  state.search = "MOSFET";
  assert.ok(index.some((q) => matches(q)));
});

test("the Worker returns localized problem metadata before JavaScript runs", async () => {
  const { default: worker } = await import("./worker.js");
  const site = "https://analog-bibles.tokenzhang.com";
  const env = { ASSETS: { fetch: async request => {
    assert.equal(request.url, site + "/reader-shell");
    return new Response(html, { headers: { "content-type": "text/html", etag: "shared" } });
  } } };
  const read = (query, method) => worker.fetch(new Request(site + "/browse?" + query, { method }), env);
  const sitemap = distFile("sitemap.xml");
  for (const [id, lang, title, chapter] of [
    ["R196", "zh", "Razavi · 习题 4.17(b)", "差动放大器"],
    ["G045", "en", "Gray · Problem 2.16", "Bipolar, MOS &amp; BiCMOS Technology"],
    ["grsim-03-04", "en", "Gray · Problem 3.4", "Single- &amp; Multi-Transistor Amplifiers"],
    ["alsim-09-5-06", "zh", "Allen · 习题 9.5-6", "数模与模数转换器"],
  ]) {
    const response = await read(`id=${id}&lang=${lang}&utm_source=discardme&study=1`);
    assert.equal(response.headers.has("etag"), false);
    const page = await response.text();
    const canonical = site + "/browse?id=" + id + "&amp;lang=" + lang;
    assert.ok(page.includes(`<html lang="${lang}">`));
    assert.ok(page.includes(`<title>${title} · ${id} | Analog Bibles</title>`));
    assert.ok(page.includes(`property="og:title" content="${title}`));
    assert.ok(page.includes(`name="twitter:title" content="${title}`));
    assert.ok(page.includes(`name="description" content="${title.split(" ")[0]}`));
    assert.ok(page.includes(chapter));
    assert.ok(page.includes(`rel="canonical" href="${canonical}"`));
    assert.ok(page.includes(`property="og:url" content="${canonical}"`));
    assert.ok(sitemap.includes(`<loc>${canonical}</loc>`));
    assert.equal(page.match(/property="og:title"/g).length, 1);
    assert.doesNotMatch(page, /discardme|Fig\. 4\.45/);
    for (const alternate of ["en", "zh", "x-default"]) assert.ok(page.includes(`hreflang="${alternate}"`));
  }
  assert.equal(await (await read("id=R196", "HEAD")).text(), "");
  for (const query of ["", "id=__proto__", "id=constructor", "id=%22%3E%3Cscript%3E"]) {
    assert.equal(await (await read(query)).text(), html);
  }
});

test("each question points to a content-hashed chapter with its own revision timeline", () => {
  const chapters = new Map();
  for (const q of index) {
    assert.match(q.history, /^[a-f0-9]{10}$/);
    if (!chapters.has(q.history)) {
      const data = distFile(`assets/history/${q.history}.json`);
      assert.equal(crypto.createHash("sha256").update(data).digest("hex").slice(0, 10), q.history);
      assert.doesNotMatch(data, /@|"(?:hashes|sha|humanApproval)":/);
      chapters.set(q.history, JSON.parse(data));
    }
    const { complete, timelines } = chapters.get(q.history);
    const events = timelines[q.id];
    assert.ok(Array.isArray(events), q.id);
    if (complete) assert.ok(events.some(e => e.commit), q.id);
    if (q.reviewStatus === "APPROVED") assert.ok(events.some(e => e.status === "APPROVED"), q.id);
    assert.ok(events.every((e, i) => !i || Date.parse(e.at) <= Date.parse(events[i - 1].at)), q.id);
  }
});

test("hashed startup assets and immutable cache headers are preserved", () => {
  const hash = (data) => crypto.createHash("sha256").update(data).digest("hex").slice(0, 10);
  for (const [kind, url] of Object.entries(boot)) {
    assert.equal(url, `/assets/${kind}.${hash(distFile(url))}.json`);
  }
  const script = html.match(/src="(\/assets\/app\.[a-f0-9]+\.js)"/)[1];
  assert.equal(script, `/assets/app.${hash(distFile("app.js"))}.js`);
  assert.equal(distFile(script), source);
  assert.match(html, /AB\.indexP=fetch\(AB\.index\)/);
  assert.match(distFile("_headers"), /\/assets\/\*\n  Cache-Control: public, max-age=31536000, immutable/);
  assert.match(distFile("_headers"), /\/b\/\*\n  Cache-Control: public, max-age=31536000, immutable/);
  for (const q of fullIndex) assert.equal(texts[q.id], q.t);
});

test("question bundles still share one cached fetch and assets keep their version", async () => {
  const q = index.find((q) => q.id === "A168");
  const url = `/b/${q.id}.${q.v}.json`;
  const content = JSON.parse(distFile(url));
  const { bundle, asset, requests } = app(async () => ({ ok: true, json: async () => content }));
  const first = bundle(q);
  assert.equal(bundle(q), first);
  assert.equal(await first, content);
  assert.equal(content["instruction.md"], fullIndex.find((q) => q.id === "A168").t);
  assert.deepEqual(requests, [url]);
  const figure = q.figs[0];
  const versioned = asset(q, figure);
  assert.equal(versioned, `/b/${q.id}.${q.v}/${figure}`);
  const legacy = `/q/${q.id}/${figure}`;
  assert.equal(asset({ id: q.id }, figure), legacy);
  const bytes = (name) => fs.readFileSync(new URL(`../dist${name}`, import.meta.url));
  assert.deepEqual(bytes(versioned), bytes(legacy));
  assert.ok(!fs.existsSync(new URL(`../dist/b/${q.id}.0000000000/${figure}`, import.meta.url)));
  assert.equal(await bundle({ id: "legacy" }), null);
  assert.equal(requests.length, 1);
});

test("exercise search respects difficulty filters", () => {
  const q = index.find((q) => q.id === "A168");
  const query = "Allen 5.3-3";
  assert.deepEqual(search(query, { level: q.level }), [q.id]);
  assert.deepEqual(search(query, { level: q.level === "easy" ? "hard" : "easy" }), []);
});

test("refilter preserves book order, random order and the current question", () => {
  const { state, refilter } = app();
  state.all = index;
  state.shuffled = index.slice().reverse();
  assert.equal(state.scope, "all");
  refilter("A168");
  assert.equal(state.cards[state.index].id, "A168");
  assert.equal(state.cards[0].id, index[0].id);
  state.scope = "random";
  refilter("A168");
  assert.equal(state.cards[state.index].id, "A168");
  assert.equal(state.cards[0].id, state.shuffled[0].id);
  state.scope = "allen";
  refilter("A168");
  assert.equal(state.cards[0].id, index.find((q) => q.book === "allen").id);
  state.search = "5.3-3";
  refilter("A168");
  assert.deepEqual(Array.from(state.cards, (q) => q.id), ["A168"]);
  state.search = "5.3-30000";
  refilter();
  assert.equal(state.cards.length, 0);
  assert.equal(state.index, 0);
});

test("reviewed-only combines chapter, level and search without changing random order", () => {
  const { state, refilter } = app();
  const base = { book: "gray", ch: 2, level: "easy", reviewStatus: "APPROVED", t: "gain" };
  state.all = [base, { ...base, reviewStatus: "UNREVIEWED" }, { ...base, ch: 3 },
    { ...base, level: "hard" }, { ...base, t: "noise" }, { ...base, reviewStatus: undefined }, base]
    .map((q, i) => ({ ...q, id: "G00" + i }));
  Object.assign(state, { reviewedOnly: true, scope: "gray", chapter: "gray:2", level: "easy", search: "gain" });
  refilter();
  assert.deepEqual(state.cards.map(q => q.id), ["G000", "G006"]);
  Object.assign(state, { scope: "random", chapter: "", shuffled: [...state.all].reverse() });
  refilter("G000");
  assert.deepEqual(state.cards.map(q => q.id), ["G006", "G002", "G000"]);
  assert.equal(state.index, 2);
});

test("figure and circuit variants share a number while keeping distinct index labels", () => {
  for (const query of ["Razavi 4.17(b)", "拉扎维 4.17(b)", "Razavi · 习题 4.17(b)"]) {
    assert.deepEqual(search(query), ["R192", "R194", "R196"]);
  }
  assert.deepEqual(search("4.17(b)", { scope: "razavi" }), ["R192", "R194", "R196"]);
  assert.deepEqual(search("Razavi 4.16(a)"), ["R181", "R183", "R185", "R187", "R189"]);
  assert.deepEqual(search("Razavi 4.18"), ["R197", "R198", "R199", "R200", "R201", "R202", "R203", "R204"]);
  assert.deepEqual(search("Gray 7.21(a)"), ["G204", "G205"]);
  assert.deepEqual(search("Gray 7.21(a), circuit (b)"), ["G205"]);
  assert.deepEqual(search("Razavi 4.17(b), Fig. 4.45(c)"), ["R196"]);
});

test("every displayed problem title finds its own record without full-text search", () => {
  const { state, matches, problemTitle } = app();
  state.all = index;
  for (const q of index) {
    state.search = problemTitle(q);
    assert.ok(matches(q), q.id + " " + state.search);
  }
});

test("every ID, full label, parent and first subpart returns the entire ordered group", () => {
  const { state, matches } = app();
  state.all = index;
  const groups = new Map();
  const check = (term, expected) => {
    state.search = term;
    assert.deepEqual(index.filter(q => matches(q)).map(q => q.id), expected, term);
  };
  for (const q of index) {
    check(q.id, [q.id]);
    check(q.book + " " + q.ex, [q.id]);
    const [, parent, part] = q.ex.match(/^(\d+(?:[-.]\d+)+|A-\d+)(\([a-z]\))?/i);
    for (const number of part ? [parent, parent + part] : [parent]) {
      const key = q.book + " " + number;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(q.id);
    }
  }
  for (const [term, ids] of groups) check(term, ids);
});

test("nested references, explicit variants and appendix IDs remain distinct", () => {
  assert.deepEqual(search("格雷 第１１．７ （ａ） （ｉｉ）題"), ["G347"]);
  assert.deepEqual(search("Gray 11.18 b"), ["G367", "G368"]);
  assert.deepEqual(search("拉扎維 4.17 b"), ["R192", "R194", "R196"]);
  assert.deepEqual(search("Razavi 4.18(z)"), []);
  assert.deepEqual(search("R-196"), ["R196"]);
  assert.deepEqual(search("R 196"), ["R196"]);
  assert.deepEqual(search("A-1"), ["A041"]);
  assert.deepEqual(search("A1"), ["A001"]);
  assert.deepEqual(search("GRSIM—03—04"), ["grsim-03-04"]);
});

test("standalone symbols and units cannot be fragments of unrelated words or problem numbers", () => {
  const sample = [
    { id: "G003", ex: "1.2", t: "source circuit having sigma segments" },
    { id: "R061", ex: "3.1", t: "RC $V_{in}$, $g_m$, $1.2\\,\\mathrm{V}$, 10 μA, 20 MHz, 100 kΩ, 65 nm" },
    { id: "R062", ex: "3.2", t: "11.2 V, 110 uA, 20 mHz, 65 nms" },
  ];
  for (const query of ["RC", "Vin", "gm", "1.2V", "1.2 V", "10uA", "20MHz", "100kΩ", "65nm"]) {
    assert.deepEqual(search(query, {}, sample), ["R061"], query);
  }
  for (const query of ["$","{}", ".*", "[", "__proto__", "(a+)+$", "x".repeat(50000)]) {
    assert.deepEqual(search(query, {}, sample), []);
  }
});

test("equivalent notation and bilingual terminology work on real question text", () => {
  const { state, matches, setSearchText } = app();
  state.all = index;
  setSearchText(texts, chineseTexts);
  const find = query => {
    state.search = query;
    return index.filter(q => matches(q)).map(q => q.id);
  };
  for (const [term, ...variants] of [
    ["VDD", "V_DD", "V_{DD}"], ["Vout", "V_out", "V_{out}"], ["Vin", "V_in", "V_{in}"], ["gm", "g_m"],
    ["common-mode", "common mode"], ["small-signal", "small signal"],
    ["op amp", "op-amp", "operational amplifier"], ["差分对", "差动对", "差動對"],
    ["跨导", "跨導"], ["MOS 管", "MOS管"], ["小信号", "小信號"],
  ]) {
    const ids = find(term);
    assert.ok(ids.length > 0, term);
    for (const variant of variants) assert.deepEqual(find(variant), ids, variant);
  }
  assert.ok(find("1.2V").includes("R061"));
});

test("snippets keep the matching language, letter case and plain notation as indexes arrive", () => {
  const { state, setSearchText, searchExcerpt } = app();
  const q = { id: "R001", ex: "2.1" };
  state.all = [q];
  state.search = "vdd";
  const english = { R001: "# Example\nSet $V_{DD}=1.2\\,\\mathrm{V}$." };
  setSearchText(english);
  const first = searchExcerpt(q);
  assert.match(first, /V_?DD/);
  assert.doesNotMatch(first, /[$\\{}]/);
  setSearchText(english, { R001: "另一种语言" });
  assert.equal(searchExcerpt(q), first);
});

test("malformed indexes are retryable and cannot hide indexed IDs", async () => {
  const invalid = [null, [], { R001: 123 }, { R001: "incomplete" }];
  const { state, matches, loadSearch, requests } = app(async () => ({
    ok: true, json: async () => invalid.length ? invalid.shift() : texts,
  }));
  state.all = index;
  state.search = "grsim-03-04";
  const lab = index.find(q => q.id === state.search);
  for (let i = 0; i < 5; i++) {
    await loadSearch();
    assert.ok(matches(lab));
  }
  assert.equal(requests.length, 5);
  state.search = "MOSFET";
  assert.ok(index.some(q => matches(q)));
});

test("aliases preserve shorter phrases, device polarity, and literal circuit symbols", () => {
  const data = [
    {id:"R001", t:"common-mode rejection ratio, operational amplifiers, r_c"},
    {id:"R002", t:"CMRR of the op amp, RC network"},
  ];
  assert.deepEqual(search("common mode", {}, data), ["R001"]);
  assert.deepEqual(search("CMRR", {}, data), ["R001", "R002"]);
  assert.deepEqual(search("op amp", {}, data), ["R001", "R002"]);
  assert.deepEqual(search("amplifier", {}, data), ["R001"]);
  assert.deepEqual(search("RC", {}, data), ["R002"]);
  const {state, matches, setSearchText} = app();
  setSearchText({}, { R001: "NMOS 管", R002: "PMOS管" });
  state.all = data;
  state.search = "MOS管";
  assert.equal(data.filter(q => matches(q)).length, 2);
  state.search = "NMOS 管";
  assert.deepEqual(data.filter(q => matches(q)).map(q => q.id), ["R001"]);
});

test("fractions, implicit products and coefficients preserve the individual variables", () => {
  const sample = [
    { id: "R001", t: "$\\frac{g_m}{2\\pi(C_{GD}+C_{GS})}$" },
    { id: "R002", t: "$g_mR_D$" },
    { id: "R003", t: "$g_mr_{ds}$" },
    { id: "R004", t: "$8kT/(3g_m)$" },
    { id: "R005", t: "$\\dfrac{V_{out}}{V_{in}}$" },
    { id: "R006", t: "$\\overline{V_{out}}$" },
    { id: "R007", t: "segment, sigma, having, giving" },
  ];
  assert.deepEqual(search("gm", {}, sample), ["R001", "R002", "R003", "R004"]);
  assert.deepEqual(search("Vout", {}, sample), ["R005", "R006"]);
  assert.deepEqual(search("Vin", {}, sample), ["R005"]);
});

test("search composes with scope, level, review, labs and chapter without reordering", () => {
  const { state, refilter, setSearchText } = app();
  state.all = index;
  state.shuffled = [...index].reverse();
  setSearchText(texts, chineseTexts);
  for (const search of ["R196", "Gray 11.7(a)", "Razavi 4.17(b)", "7.6", "2.16(a)", "VDD",
    "跨导", "RC", "1.2V", "MOSFET", "grsim-03-04", "A-1"]) {
    Object.assign(state, { search, scope: "all", level: "all", chapter: "", reviewedOnly: false, labsOnly: false });
    refilter();
    const found = new Set(state.cards);
    assert.ok(found.size, search);
    for (const scope of ["all", "random", "razavi", "allen", "gray"]) {
      const order = scope === "random" ? state.shuffled : index;
      const selected = order.filter(q => found.has(q) && (["all", "random"].includes(scope) || scope === q.book));
      for (const level of ["all", "easy", "medium", "hard", "simulation"]) {
        for (const chapter of ["", "gray:11", "razavi:4"]) {
          for (const reviewedOnly of [false, true]) {
            for (const labsOnly of [false, true]) {
              Object.assign(state, { scope, level, chapter, reviewedOnly, labsOnly });
              refilter();
              const expected = selected.filter(q => (level === "all" || q.level === level)
                && (!chapter || chapter === q.book + ":" + q.ch)
                && (!reviewedOnly || q.reviewStatus === "APPROVED") && (!labsOnly || q.sim));
              assert.deepEqual(state.cards.map(q => q.id), expected.map(q => q.id),
                [search, scope, level, chapter, reviewedOnly, labsOnly].join(" "));
            }
          }
        }
      }
    }
  }
});
