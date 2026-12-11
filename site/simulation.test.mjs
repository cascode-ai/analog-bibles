import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { composeDeck, composeTestbench, readWaveforms, alignForDisplay, formatSiTick, formatSiUnit } from "./public/sim/experiment.js";
import { runNgspice } from "./public/sim/ngspice.js";
import { startBrowser } from "./test-browser.mjs";

const read = (url) => readFile(new URL(url, import.meta.url), "utf8");
const json = async (url) => JSON.parse(await read(url));
const ids = (await readdir(new URL("../simulations/", import.meta.url), { withFileTypes: true }))
  .filter((entry) => entry.isDirectory()).map(({ name }) => name);

function compare(expected, actual, label, absoluteTolerance = 1e-11) {
  assert.equal(actual.length, expected.length);
  let maxDifference = 0;
  for (let i = 0; i < expected.length; i++) {
    assert.ok(Math.abs(actual[i] - expected[i]) <= Math.abs(expected[i]) * 1e-7 + absoluteTolerance,
      label + " at index " + i + ": " + actual[i] + " vs " + expected[i]);
    maxDifference = Math.max(maxDifference, Math.abs(actual[i] - expected[i]));
  }
  return maxDifference;
}

test("native ngspice and vendored WASM agree for all experiments", async () => {
  const wasm = await readFile(new URL("./public/sim/vendor/ngspice.wasm", import.meta.url));
  const spinit = await read("./public/sim/vendor/spinit");
  for (const id of ids) {
    const dir = "../simulations/" + id + "/";
    const config = await json(dir + "experiment.json");
    const native = await json(dir + "result.json");
    const validation = await json(dir + "validation.json");
    assert.equal(validation.automated, "passed");
    const template = await read(dir + "testbench.cir");
    const circuit = await read(dir + "circuit.cir");
    const deck = composeDeck(template, circuit);
    const result = readWaveforms(await runNgspice(deck, config.plots.length, wasm, spinit), config.plots);
    for (let i = 0; i < result.length; i++) {
      const actual = result[i];
      const expected = native[i];
      if (config.plots[i].table) {
        assert.equal(actual.values.length, expected.values.length);
        actual.values.forEach((value, index) =>
          assert.ok(Math.abs(value - expected.values[index]) <= Math.abs(expected.values[index]) * 1e-7 + 1e-11));
        console.log(id, { values: actual.values });
        continue;
      }
      const axis = compare(expected.axis, actual.axis, id + " axis");
      // DC gain is a numerical derivative. MOS sweeps and the Gray discharge
      // cross operating regions where the solvers can round differently.
      const tolerances = id === "grsim-03-04" ? [1e-7, 5e-5]
        : ["alsim-03-6-02", "G045"].includes(id) ? expected.traces.map(() => 5e-7) : [];
      const traces = expected.traces.map((series, index) =>
        compare(series, actual.traces[index], id + " trace " + index, tolerances[index]));
      if (config.plots[i].complex) {
        compare(expected.real, actual.real, id + " real");
        compare(expected.imag, actual.imag, id + " imag");
      }
      console.log(id, { samples: actual.axis.length, maxAxisDelta: axis, maxTraceDeltas: traces });
    }
  }
});

test("display preserves mismatched transient samples, formats SI ticks, and rejects invalid parameters", () => {
  const baseline = { axis: [0, 1, 2], traces: [[0, 1, 2]] };
  const current = { axis: [0, 1.5, 2], traces: [[0, 1.7, 3]] };
  assert.deepEqual(alignForDisplay(baseline, current, 0), [
    [0, 1, 1.5, 2], [0, 1, null, 2], [0, null, 1.7, 3],
  ]);
  assert.throws(() => composeTestbench(".param RD = 5000", [{id: "RD", min: 1, max: 20, scale: 1000}], { RD: 0 }));
  assert.equal(formatSiTick(1), "1");
  assert.equal(formatSiTick(100), "100");
  assert.equal(formatSiTick(1e4), "10k");
  assert.equal(formatSiTick(1e6), "1M");
  assert.equal(formatSiTick(1e10), "10G");
  assert.equal(formatSiTick(1e12), "1T");
  assert.equal(formatSiTick(0.1), "0.1");
  assert.equal(formatSiTick(1e-3), "1m");
  assert.equal(formatSiUnit(1051, "Hz"), "1.051 kHz");
  assert.equal(formatSiUnit(1e10, "Hz"), "10 GHz");
});

test("reader runs the four approved labs and keeps Study reference hidden", async (t) => {
  const page = await startBrowser();
  t.after(() => page.close());
  const dir = process.env.SIM_SCREENSHOTS;
  const open = async (path) => {
    if (path.startsWith("/browse")) return page.open(path);
    const origin = await page.evaluate("location.origin");
    await page.cdp("Page.navigate", { url: origin + path });
    await page.waitFor("document.getElementById('lab') && !document.getElementById('lab').hidden");
  };
  const checkCanvasDownload = async (analysis, capture = []) => {
    const exported = await page.evaluate("(async () => {" +
      "const response = await fetch(document.querySelector('#project-download').href);" +
      "if (!response.ok) throw new Error(response.status);" +
      "return response.json();" +
    "})()");
    const folder = exported.simulationFolders.find(({ name }) => name.includes(analysis));
    assert.ok(folder, "download must include the experiment folder");
    assert.equal(folder.input.circuitBindings[0].documentId, exported.topDocumentId);
    const files = Object.fromEntries(folder.input.files.map(({ path, text }) => [path, text]));
    assert.match(files[folder.input.entry], /^\.include "circuit\.cir"$/m);
    assert.ok(files[folder.input.entry].split(/\r?\n/).includes(["write out.raw", ...capture].join(" ")));
    assert.equal(typeof files["circuit.cir"], "string");
    assert.ok(JSON.parse(files[folder.input.configPath]).environment.profileId);
  };
  const click = (selector) => page.evaluate("document.querySelector(" + JSON.stringify(selector) + ").click()");
  const run = async () => {
    await click("#run");
    await page.waitFor("document.querySelector('#run-state')?.textContent.startsWith('Completed')");
    return Number(await page.evaluate('document.querySelector("#run-state").textContent.match(/[0-9.]+/)[0]'));
  };

  await page.viewport(1366, 930);
  // Verify homepage language links into Simulation Lab (EN and ZH).
  const homeLinks = await (async () => {
    await page.open("/browse?scope=gray&id=grsim-03-04&lang=en");
    return page.evaluate(`(async () => {
      const [enHtml, zhHtml] = await Promise.all([
        fetch("/").then((r) => r.text()),
        fetch("/zh/").then((r) => r.text()),
      ]);
      const parse = (html) => new DOMParser().parseFromString(html, "text/html").querySelector('a[href*="/sim/"]')?.getAttribute("href");
      return { en: parse(enHtml), zh: parse(zhHtml) };
    })()`);
  })();
  assert.match(homeLinks.en, /lang=en/);
  assert.match(homeLinks.zh, /lang=zh/);

  assert.equal(homeLinks.en, "/sim/?lang=en");
  assert.equal(homeLinks.zh, "/sim/?lang=zh");

  const root = await page.evaluate("location.origin");
  const catalogStart = page.requests.length;
  await page.cdp("Page.navigate", { url: root + homeLinks.zh });
  await page.waitFor("document.querySelector('#directory-title')?.textContent === '仿真实验馆'");
  const directory = await page.evaluate(`({
    heading: document.querySelector(".sim-directory-intro").innerText,
    text: document.querySelector("#directory").innerText,
    runs: Array.from(document.querySelectorAll(".sim-card-run"), (link) => link.getAttribute("href")),
    problems: Array.from(document.querySelectorAll(".sim-lab-card a[href^='/browse']"), (link) => link.getAttribute("href")),
    canonical: document.querySelector('link[rel="canonical"]').href,
    shareImage: document.querySelector('meta[property="og:image"]').content,
  })`);
  assert.equal(directory.heading, "仿真实验馆");
  assert.doesNotMatch(directory.text, /人工审核|human reviewed/i);
  const expected = ["grsim-03-04", "grsim-07-01", "G045", "R713"];
  assert.deepEqual(directory.runs, expected.map((id) => "/sim/?q=" + id + "&lang=zh"));
  assert.deepEqual(directory.problems, expected.map((id) =>
    "/browse?scope=" + (id === "R713" ? "razavi" : "gray") + "&id=" + id + "&lang=zh"));
  assert.equal(directory.canonical, "https://analog-bibles.tokenzhang.com/sim/");
  assert.match(directory.shareImage, /\/brand\/share-card\.png$/);
  assert.match(await page.evaluate("fetch('/sitemap.xml').then(r => r.text())"), /<loc>https:\/\/analog-bibles\.tokenzhang\.com\/sim\/<\/loc>/);
  await page.waitFor("document.querySelector('.sim-card-diagram img')?.naturalWidth > 0");
  assert.equal(page.requests.slice(catalogStart).some(({ path }) =>
    /\/sim\/vendor\/|\.(?:wasm|icproj\.json|cir)$|\/result\.json$/.test(path)), false);

  await page.viewport(320, 740);
  assert.equal(await page.evaluate("getComputedStyle(document.querySelector('.sim-card-grid')).gridTemplateColumns.split(' ').length"), 1);
  assert.equal(await page.evaluate("document.documentElement.scrollWidth <= innerWidth"), true);
  await click("#lang-switch");
  assert.equal(await page.evaluate("document.querySelector('#directory-title').textContent"), "Simulation Lab");
  await click("#lang-switch");
  await page.viewport(1366, 930);

  await open(directory.runs[0]);
  assert.equal(await page.evaluate("document.documentElement.lang"), "zh-CN");
  assert.equal(await page.evaluate("document.querySelector('#run').textContent"), "运行");
  assert.equal(await page.evaluate("document.querySelector('#all-labs').getAttribute('href')"), "/sim/?lang=zh");
  await click("#all-labs");
  await page.waitFor("document.querySelector('#directory-title')?.textContent === '仿真实验馆' && !document.documentElement.hasAttribute('data-sim-detail')");

  await page.cdp("Page.navigate", { url: root + "/sim/?q=alsim-03-6-01&lang=zh" });
  await page.waitFor("document.querySelector('#load-state')?.textContent.includes('暂不可用')");
  assert.equal(await page.evaluate("getComputedStyle(document.querySelector('#directory')).display !== 'none'"), true);
  await open(directory.runs[0]);
  assert.equal(await page.evaluate("document.querySelector('#lang-switch').getAttribute('aria-label')"), "Switch to English");
  assert.match(await page.evaluate("document.querySelector('#back').getAttribute('href')"), /lang=zh/);

  const studyStart = page.requests.length;
  await open("/browse?scope=gray&id=grsim-03-04&lang=en");
  await click("#study-mode");
  const studyLink = await page.evaluate("document.querySelector('[data-simulation]').getAttribute('href')");
  assert.match(studyLink, /[&?]study=1/);
  assert.doesNotMatch(studyLink, /reference/);
  await open(studyLink);
  assert.equal(await page.evaluate("document.querySelectorAll('.uplot').length"), 0);
  assert.equal(await page.evaluate("!document.querySelector('#show-default').hidden"), true);
  assert.equal(page.requests.slice(studyStart).some(({ path }) => path.endsWith("/result.json")), false);
  assert.equal(page.requests.slice(studyStart).some(({ path }) => path.endsWith(".wasm")), false);
  // Primary Run button must render with accent fill rather than secondary white surface.
  const buttonColors = await page.evaluate(`(() => {
    const runBg = getComputedStyle(document.querySelector("#run")).backgroundColor;
    const resetBg = getComputedStyle(document.querySelector("#reset")).backgroundColor;
    const probe = document.createElement("span");
    probe.style.backgroundColor = "var(--accent)";
    document.body.append(probe);
    const accentBg = getComputedStyle(probe).backgroundColor;
    probe.remove();
    return { runBg, resetBg, accentBg };
  })()`);
  assert.equal(buttonColors.runBg, buttonColors.accentBg);
  assert.notEqual(buttonColors.runBg, buttonColors.resetBg);
  const desktop = await run();
  const wasmRequestsAfterFirst = page.requests.filter(({ path }) => path.endsWith(".wasm"));
  assert.equal(wasmRequestsAfterFirst.length, 1);
  assert.match(wasmRequestsAfterFirst[0].path, /^\/assets\/ngspice\.[0-9a-f]+\.wasm$/);
  assert.equal(await page.evaluate("document.querySelectorAll('.uplot').length"), 2);
  assert.doesNotMatch(await page.evaluate("document.querySelector('#plot-key').textContent"), /Reference/);
  await click("#show-default");
  await page.waitFor("document.querySelector('#plot-key').textContent.includes('Reference')");
  await page.evaluate("document.querySelector('#parameter-RD').value = 10");
  const rerun = await run();
  // Repeat run reuses cached WASM module + worker with zero additional network fetches.
  assert.equal(page.requests.filter(({ path }) => path.endsWith(".wasm")).length, 1);
  assert.match(await page.evaluate("document.querySelector('#plot-key').textContent"), /RD 10 kΩ/);
  assert.match(await page.evaluate("document.querySelector('#deck').textContent"), /\.param RD = 10000/);
  // Live language toggle translates page, status, and plots without losing parameter or run results.
  await click("#lang-switch");
  assert.equal(await page.evaluate("document.documentElement.lang"), "zh-CN");
  assert.equal(await page.evaluate("document.querySelector('#run').textContent"), "运行");
  assert.equal(await page.evaluate("document.querySelector('#parameter-RD').value"), "10");
  assert.match(await page.evaluate("document.querySelector('#plot-key').textContent"), /上次运行.*RD 10 kΩ/);
  assert.match(await page.evaluate("document.querySelector('#run-state').textContent"), /仿真完成/);
  assert.match(await page.evaluate("location.search"), /lang=zh/);
  assert.equal(await page.evaluate("localStorage.getItem('ab.lang')"), "zh");
  assert.equal(await page.evaluate("localStorage.getItem('analog-bibles-lang')"), "zh");
  await click("#lang-switch");
  assert.equal(await page.evaluate("document.documentElement.lang"), "en");
  assert.equal(await page.evaluate("document.querySelector('#run').textContent"), "Run");
  assert.match(await page.evaluate("document.querySelector('#plot-key').textContent"), /Last run.*RD 10 kΩ/);
  await checkCanvasDownload("DC");
  if (dir) await page.screenshot(join(dir, "simulation-dc-desktop.png"));
  await page.evaluate("document.querySelector('#run').click(); document.querySelector('#cancel').click()");
  assert.equal(await page.evaluate("document.querySelector('#run-state').textContent"), "Cancelled.");
  // Post-cancel run rebuilds worker but still reuses compiled WASM with zero new .wasm fetch.
  await run();
  assert.equal(page.requests.filter(({ path }) => path.endsWith(".wasm")).length, 1);
  await click("#reset");
  assert.equal(await page.evaluate("document.querySelector('#parameter-RD').value"), "5");
  assert.doesNotMatch(await page.evaluate("document.querySelector('#plot-key').textContent"), /Last run/);

  await page.viewport(390, 844);
  await page.cdp("Network.enable");
  await page.cdp("Network.setCacheDisabled", { cacheDisabled: true });
  await open("/sim/?q=R713&lang=en");
  await checkCanvasDownload("TRAN");
  const trans = await run();
  await click("#show-default");
  await page.waitFor("document.querySelector('#plot-key').textContent.includes('Reference')");
  await page.evaluate("document.querySelector('#parameter-RS').value = 700");
  await run();
  assert.match(await page.evaluate("document.querySelector('#plot-key').textContent"), /RS 700 Ω/);
  assert.equal(await page.evaluate("document.querySelectorAll('.uplot').length"), 3);
  assert.equal(await page.evaluate("document.documentElement.scrollWidth <= innerWidth"), true);
  const raw = [
    "Title: R713 TRAN experiment",
    "Plotname: Transient Analysis",
    "Flags: real",
    "No. Variables: 4",
    "No. Points: 2",
    "Variables:",
    "0 time time",
    "1 v(in) voltage",
    "2 v(lumped) voltage",
    "3 v(out) voltage",
    "Values:",
    "0 0", "0", "0", "0",
    "1 1e-12", "1", "0.375", "0.25",
  ].join("\n");
  const importRaw = (contents) => page.evaluate("(() => {" +
    "const transfer = new DataTransfer();" +
    "transfer.items.add(new File([" + JSON.stringify(contents) + "], 'out.raw'));" +
    "const input = document.querySelector('#raw-file');" +
    "input.files = transfer.files; input.dispatchEvent(new Event('change'));" +
  "})()");
  await importRaw(raw);
  await page.waitFor("document.querySelector('#plot-key').textContent.includes('Canvas result · out.raw')");
  assert.equal(await page.evaluate("document.querySelectorAll('.uplot').length"), 3);
  await importRaw(raw.replace("Flags: real", "Flags: binary"));
  await page.waitFor("!document.querySelector('#raw-status').hidden");
  assert.match(await page.evaluate("document.querySelector('#plot-key').textContent"), /Canvas result/);

  if (dir) {
    await page.evaluate("document.querySelector('#plots').scrollIntoView()");
    await page.screenshot(join(dir, "simulation-tran-mobile.png"));
  }

  await page.viewport(1366, 930);
  for (const [id, analysis, parameter, value, options] of [
    ["G045", "TRAN", "IDIS", 20, { question: true }],
    ["grsim-07-01", "AC", "CMU", 0.6, {}],
  ]) {
    const config = await json("../simulations/" + id + "/experiment.json");
    if (options.question) {
      await open("/browse?scope=gray&id=" + id + "&lang=en");
      const link = await page.evaluate("document.querySelector('[data-simulation]').getAttribute('href')");
      assert.ok(link.includes("q=" + id));
      await open(link);
    } else {
      await open("/sim/?q=" + id + "&lang=en&reference=1");
    }
    await page.waitFor("document.querySelector('#schematic img')?.naturalWidth > 0");
    await checkCanvasDownload(analysis, config.plots[0].raw.capture);
    await page.evaluate(`(() => {
      window.axisLabels = [];
      const fillText = CanvasRenderingContext2D.prototype.fillText;
      CanvasRenderingContext2D.prototype.fillText = function (text, ...args) {
        window.axisLabels.push(String(text));
        return fillText.call(this, text, ...args);
      };
    })()`);
    await page.evaluate(`document.querySelector("#parameter-${parameter}").value = ${value}`);
    await run();
    assert.match(await page.evaluate("document.querySelector('#plot-key').textContent"), new RegExp(parameter + " " + value));
    if (options.group) {
      assert.equal(await page.evaluate("document.querySelectorAll('.sim-group-plot .u-series').length"), 6);
    } else {
      assert.equal(await page.evaluate("document.querySelectorAll('.uplot').length"), 2);
    }
    if (id === "alsim-03-6-04") await page.waitFor("axisLabels.includes('0.8')");
    if (id === "G045") await page.waitFor("axisLabels.includes('10')");
    if (dir) await page.screenshot(join(dir, id + "-simulation-desktop.png"));
  }
  assert.doesNotMatch(await page.evaluate("document.querySelector('.sim-title').innerText"), /human reviewed/i);
  await click("#lang-switch");
  assert.doesNotMatch(await page.evaluate("document.querySelector('.sim-title').innerText"), /人工审核/);
  assert.equal(await page.evaluate("document.querySelectorAll('#teaching-notes dt').length"), 2);
  await click("#lang-switch");
  assert.equal(await page.evaluate("document.querySelectorAll('#teaching-notes dt').length"), 2);
  assert.match(await page.evaluate("document.querySelector('#canvas-instructions').textContent"), /bundled circuit.cir/);
  const catalog = await page.evaluate("fetch('/sim/experiments.json').then(r => r.json())");
  assert.deepEqual(Object.keys(catalog).sort(), ["G045", "R713", "grsim-03-04", "grsim-07-01"]);
  await open("/browse?scope=allen&id=alsim-03-6-01&lang=en");
  assert.equal(await page.evaluate("document.querySelector('[data-simulation]')"), null);
  assert.deepEqual(page.errors, []);
  console.log({ dcDesktopFirstSeconds: desktop, dcDesktopRepeatSeconds: rerun, tranMobileViewportSeconds: trans });
});
