import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { chapterTitles } from "./chapter-titles.mjs";
import { startBrowser } from "./test-browser.mjs";

test("question titles and invalid question IDs", { timeout: 120000 }, async (t) => {
  const b = await startBrowser();
  t.after(() => b.close());
  await b.viewport(390, 844);
  await b.open("/browse?scope=razavi&id=R001&lang=zh");
  assert.match(await b.evaluate("document.title"), /^R001 .* Analog Bibles$/);
  await b.evaluate('$("next").click()');
  await b.waitFor('document.title.startsWith("R002") && $("item").dataset.qid === "R002"');

  const origin = await b.evaluate("location.origin");
  await b.cdp("Page.navigate", { url: origin + "/browse?id=R999999&lang=en&view=list" });
  await b.waitFor('document.querySelector("#item [role=status]")?.textContent.includes("Question not found")');
  assert.equal(await b.evaluate('document.querySelector("#item .q-question")'), null);
  assert.equal(await b.evaluate('new URLSearchParams(location.search).get("id")'), "R999999");
  await b.evaluate('$("lang-switch").click()');
  await b.waitFor('document.querySelector("#item [role=status]")?.textContent.includes("未找到题目")');
  assert.equal(await b.evaluate('document.querySelector("#item a").getAttribute("href")'), "/browse?lang=zh");
  assert.deepEqual(b.errors, []);
});

test("reader headings omit figure references and solution controls have no stray text", { timeout: 120000 }, async (t) => {
  const b = await startBrowser();
  t.after(() => b.close());
  for (const [url, id, heading, width] of [
    ["/browse?id=R196&lang=zh&chapter=razavi%3A4", "R196", "Razavi · 习题 4.17(b)", 1440],
    ["/browse?id=A218&lang=en&view=list", "A218", "Allen · Problem 5.5-8", 390],
  ]) {
    await b.viewport(width, 900);
    await b.open(url);
    const result = await b.evaluate(`(() => {
      const card = document.querySelector('[data-qid="${id}"]');
      const tabs = card.querySelector(".solution-tabs");
      return {
        heading: card.querySelector(".problem-title").textContent,
        strayText: [...tabs.childNodes].filter(node => node.nodeType === Node.TEXT_NODE)
          .map(node => node.textContent.trim()).join(""),
      };
    })()`);
    assert.deepEqual(result, { heading, strayText: "" });
    assert.equal(await b.evaluate("document.title"), `${id} · ${heading} · Analog Bibles`);
    if (id === "R196") {
      assert.equal(await b.evaluate('$("chapter-question").selectedOptions[0].text'), "习题 4.17(b) · R196");
    }
    const [query, ids] = id === "R196"
      ? ["拉扎维 4.17(b)", ["R192", "R194", "R196"]]
      : ["Allen 5.5-8", ["A218", "A219"]];
    await b.evaluate(`setSearch(${JSON.stringify(query)})`);
    const matches = await b.evaluate(`Array.from(document.querySelectorAll("#search-matches .search-match"),
      button => [button.querySelector("strong").textContent, button.querySelector(".search-match-id").textContent])`);
    assert.deepEqual(matches, ids.map(matchId => [heading, matchId]));
  }
  assert.deepEqual(b.errors, []);
});

test("all indexed textbook chapters have both titles", () => {
  const questions = JSON.parse(fs.readFileSync(new URL("../dist/index.json", import.meta.url), "utf8"));
  const indexed = new Set(questions.map(({ book, ch }) => `${book}:${ch}`));
  const titled = new Set();
  for (const [book, chapters] of Object.entries(chapterTitles)) {
    for (const [chapter, titles] of Object.entries(chapters)) {
      const key = `${book}:${chapter}`;
      assert.equal(titles.length, 2, key);
      assert.ok(titles.every(title => typeof title === "string" && title.trim()), key);
      titled.add(key);
    }
  }
  assert.deepEqual(titled, indexed);
});

test("chapter picker filters a textbook and opens a specific exercise", { timeout: 120000 }, async (t) => {
  const b = await startBrowser();
  t.after(() => b.close());
  await b.viewport(1440, 960);
  await b.open("/browse?lang=en");
  const chapterLabel = (key) => b.evaluate(`Array.from($("chapter-select").options)
    .find(option => option.value === ${JSON.stringify(key)}).textContent`);
  const selectedLabel = () => b.evaluate(`$("chapter-select-trigger").querySelector(".custom-select-value").textContent`);
  assert.equal(await chapterLabel("razavi:3"), "Razavi · Ch. 3 · Single-Stage Amplifiers (85)");
  await b.evaluate(`document.querySelector('#scopes [data-key="razavi"]').click()`);
  const chooseChapter = (key) => b.evaluate(`$("chapter-select-trigger").click();
    document.querySelector(${JSON.stringify(`[data-chapter-value="${key}"]`)}).click()`);
  async function press(key, windowsVirtualKeyCode) {
    const event = {key, code:key, windowsVirtualKeyCode};
    const text = key === "Enter" ? "\r" : undefined;
    await b.cdp("Input.dispatchKeyEvent", {...event, type:"keyDown", text});
    await b.cdp("Input.dispatchKeyEvent", {...event, type:"keyUp"});
  }
  await b.evaluate('document.getElementById("chapter-select-trigger").focus()');
  await press("ArrowDown", 40);
  assert.equal(await b.evaluate("document.activeElement.dataset.chapterValue"), "");
  await press("ArrowDown", 40);
  assert.equal(await b.evaluate("document.activeElement.dataset.chapterValue"), "razavi:2");
  await press("ArrowDown", 40);
  await press("Enter", 13);
  assert.equal(await b.evaluate("document.activeElement.id"), "chapter-select-trigger");
  assert.equal(await selectedLabel(), "Ch. 3 · Single-Stage Amplifiers (85)");
  await b.evaluate(`$("lang-switch").click()`);
  assert.equal(await selectedLabel(), "第 3 章 · 单级放大器 (85)");
  await chooseChapter("razavi:2");
  const choices = await b.evaluate(`Array.from($("chapter-question").options, option => option.value)`);
  assert.ok(choices.length > 1);
  assert.deepEqual(choices, await b.evaluate(`state.all.filter(q => q.book === "razavi" && q.ch === 2).map(q => q.id)`));
  await b.evaluate(`$("chapter-question").value = ${JSON.stringify(choices[1])};
    $("chapter-question").dispatchEvent(new Event("change"))`);
  await b.waitFor(`$("item").dataset.qid === ${JSON.stringify(choices[1])}`);
  const path = await b.evaluate("location.pathname + location.search");
  const params = new URLSearchParams(path.split("?")[1]);
  assert.equal(params.get("chapter"), "razavi:2");
  assert.equal(params.get("id"), choices[1]);

  await b.viewport(390, 844);
  await b.open(path);
  await b.waitFor(`$("chapter-question").value === ${JSON.stringify(choices[1])}`);
  await b.evaluate(`$("navigation-trigger").click()`);
  await b.waitFor(`$("navigation-dialog").open && $("navigation-dialog").contains($("chapter-select"))`);
  await b.evaluate('document.getElementById("chapter-select-trigger").focus()');
  await press("ArrowDown", 40);
  assert.equal(await b.evaluate("document.activeElement.dataset.chapterValue"), "razavi:2");
  await press("Escape", 27);
  assert.equal(await b.evaluate('document.getElementById("chapter-select-menu").hidden'), true);
  assert.equal(await b.evaluate('document.getElementById("navigation-dialog").open'), true);
  assert.equal(await b.evaluate("document.activeElement.id"), "chapter-select-trigger");
  await chooseChapter("razavi:3");
  assert.equal(await selectedLabel(), "第 3 章 · 单级放大器 (85)");
  await b.evaluate(`$("chapter-question").selectedIndex = 1;
    $("chapter-question").dispatchEvent(new Event("change"))`);
  assert.equal(await b.evaluate(`$("navigation-dialog").open`), false);
  assert.equal(await b.evaluate(`$("item").dataset.qid === $("chapter-question").value`), true);
  await b.evaluate(`$("next-ch").click()`);
  assert.equal(await b.evaluate(`$("chapter-select").value`), "razavi:4");
  await b.open("/browse?scope=gray&chapter=razavi%3A2&lang=en");
  assert.equal(await b.evaluate(`new URLSearchParams(location.search).has("chapter")`), false);

  await b.viewport(320, 720);
  await b.open("/browse?scope=gray&chapter=gray%3A4&lang=en");
  await b.evaluate(`$("navigation-trigger").click(); $("chapter-select-trigger").click()`);
  const longLabel = "Ch. 4 · Current Mirrors, Active Loads & References (42)";
  assert.equal(await selectedLabel(), longLabel);
  assert.equal(await b.evaluate(`$("chapter-select-menu").querySelector(".is-selected").textContent`), longLabel);
  assert.ok(await b.evaluate(`(() => {
    const value = $("chapter-select-trigger").querySelector(".custom-select-value");
    const option = $("chapter-select-menu").querySelector(".is-selected");
    return value.offsetHeight > parseFloat(getComputedStyle(value).lineHeight) &&
      [value, option, $("navigation-content")].every(el => el.scrollWidth <= el.clientWidth + 1);
  })()`));
  assert.deepEqual(b.errors, []);
});

test("reading layout and existing browser behavior", { timeout: 300000 }, async (t) => {
  const b = await startBrowser();
  t.after(() => b.close());
  // These independent scenarios start without a previous reading session;
  // reader-experience.test.mjs covers persistence across navigation/reloads.
  await b.cdp('Page.addScriptToEvaluateOnNewDocument', { source: 'sessionStorage.removeItem("ab.reader.positions");localStorage.removeItem("ab.questionWidth");' });
  const screenshotDir = process.env.AB_SCREENSHOTS_DIR;
  if (screenshotDir) fs.mkdirSync(screenshotDir, { recursive: true });
  const click = (selector) => b.evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);
  const panels = () => b.evaluate(`(() => {
    const rect = (selector) => { const r = document.querySelector(selector).getBoundingClientRect(); return {x:r.x,y:r.y,width:r.width,height:r.height,bottom:r.bottom}; };
    return {left:rect('.question-panel'),right:rect('.solution-panel'),width:innerWidth,height:innerHeight,
      pageWidth:document.documentElement.scrollWidth,clientWidth:document.documentElement.clientWidth,pageHeight:document.documentElement.scrollHeight};
  })()`);
  async function split() {
    const p = await panels();
    assert.ok(p.left.x < p.right.x);
    assert.ok(Math.abs(p.left.y - p.right.y) < 1);
    assert.ok(Math.abs(p.left.width / (p.left.width + p.right.width) - .46) < .02);
    assert.ok(p.left.height > 250);
    assert.ok(p.right.bottom <= p.height + 1);
    assert.ok(p.pageWidth <= p.clientWidth);
    assert.ok(p.pageHeight <= p.height + 1);
  }
  await b.viewport(1440, 960);

  await t.test("the reader is light only and keeps question and answer typography aligned", async () => {
    // A dark choice saved by an older version, and a dark system, must both be ignored.
    await b.open("/browse?scope=razavi&id=R002&view=focus&lang=en");
    await b.evaluate('localStorage.setItem("ab.theme", "dark")');
    await b.cdp("Emulation.setEmulatedMedia",{features:[{name:"prefers-color-scheme",value:"dark"}]});
    await b.open("/browse?scope=razavi&id=R002&view=focus&lang=en");
    await b.waitFor('document.querySelector(".question-panel .md") && document.querySelector(".solution-panel .md")');
    const look = await b.evaluate(`(() => {
      const q = getComputedStyle(document.querySelector('.question-panel .md'));
      const a = getComputedStyle(document.querySelector('.solution-panel .md'));
      const [r, g, bl] = getComputedStyle(document.body).backgroundColor.match(/\\d+/g).map(Number);
      return { font: q.fontSize, line: q.lineHeight, answerFont: a.fontSize, answerLine: a.lineHeight,
        theme: document.documentElement.dataset.theme, scheme: getComputedStyle(document.documentElement).colorScheme,
        toggle: !!document.getElementById('theme-toggle'), paper: Math.min(r, g, bl) };
    })()`);
    assert.equal(look.font, look.answerFont);
    assert.equal(look.line, look.answerLine);
    assert.equal(look.theme, "light");
    assert.equal(look.scheme, "light");
    assert.equal(look.toggle, false);
    assert.ok(look.paper > 220, "the page background must stay light");
    await b.cdp("Emulation.setEmulatedMedia",{features:[]});
    await b.evaluate('localStorage.removeItem("ab.theme")');
  });

  await t.test("The sidebar's edge drags wider, the width is kept, double-click resets it", async () => {
    await b.viewport(1440, 960);
    await b.open("/browse?scope=razavi&id=R001&lang=zh");
    const width = () => b.evaluate('Math.round(document.getElementById("side").getBoundingClientRect().width)');
    const edge = () => b.evaluate('(() => { const r = document.getElementById("side-resizer").getBoundingClientRect(); return {x: r.x + r.width / 2, y: r.y + 40}; })()');
    const before = await width();
    const start = await edge();
    await b.cdp("Input.dispatchMouseEvent", {type:"mousePressed",...start,button:"left",clickCount:1});
    await b.cdp("Input.dispatchMouseEvent", {type:"mouseMoved",x:start.x + 120,y:start.y,button:"left",buttons:1});
    await b.cdp("Input.dispatchMouseEvent", {type:"mouseReleased",x:start.x + 120,y:start.y,button:"left",clickCount:1});
    const wider = await width();
    assert.ok(wider >= before + 100, `${before} → ${wider}`);
    // The search hint fits once the sidebar is wider.
    assert.ok(await b.evaluate('(() => { const s = document.getElementById("search"); return s.scrollWidth <= s.clientWidth + 1; })()'));
    await b.open("/browse?scope=razavi&id=R001&lang=zh");
    assert.equal(await width(), wider);
    const p = await edge();
    await b.cdp("Input.dispatchMouseEvent", {type:"mousePressed",...p,button:"left",clickCount:1});
    await b.cdp("Input.dispatchMouseEvent", {type:"mouseReleased",...p,button:"left",clickCount:1});
    await b.cdp("Input.dispatchMouseEvent", {type:"mousePressed",...p,button:"left",clickCount:2});
    await b.cdp("Input.dispatchMouseEvent", {type:"mouseReleased",...p,button:"left",clickCount:2});
    assert.equal(await b.evaluate('document.getElementById("side-resizer").getAttribute("aria-valuenow")'), "260");
    await b.evaluate('document.getElementById("sidebar-toggle").click()');
    assert.equal(await b.evaluate('getComputedStyle(document.getElementById("side-resizer")).display'), "none");
    await b.evaluate('document.getElementById("sidebar-toggle").click()');
  });

  await t.test("The bottom bar shows visitor counts and fits under the reading view", async () => {
    const { identifier } = await b.cdp("Page.addScriptToEvaluateOnNewDocument", { source:
      `{const real=window.fetch;window.fetch=(u,o)=>String(u).startsWith('/api/stats')?Promise.resolve(new Response('{"pv":12345,"uv":678,"scope":"all"}')):real(u,o);}` });
    await b.viewport(1440, 900);
    await b.open("/browse?scope=razavi&id=R001&lang=zh");
    await b.waitFor('!document.getElementById("visit-stats").hidden');
    assert.equal(await b.evaluate('document.getElementById("visit-stats").textContent'), "678 位访客 · 12,345 次浏览");
    assert.equal(await b.evaluate('document.getElementById("visit-stats").getAttribute("href")'), "/analytics");
    assert.ok(await b.evaluate('Math.abs(document.getElementById("site-foot").getBoundingClientRect().bottom - innerHeight) <= 1'));
    // The counts sit in the bottom-right corner, the links stay centred.
    const corner = '(() => { const s = document.getElementById("visit-stats").getBoundingClientRect(), f = document.getElementById("site-foot").getBoundingClientRect(), l = document.querySelector(".foot-links").getBoundingClientRect(); return f.right - s.right <= 17 && Math.abs((l.left + l.right) / 2 - innerWidth / 2) < 2; })()';
    assert.ok(await b.evaluate(corner));
    await b.viewport(390, 844);
    assert.ok(await b.evaluate('(() => { const s = document.getElementById("visit-stats").getBoundingClientRect(); return s.right <= innerWidth && document.documentElement.scrollWidth <= innerWidth; })()'));
    await b.viewport(1440, 900);
    assert.ok(await b.evaluate("document.documentElement.scrollHeight <= innerHeight + 1"));
    await b.evaluate('document.getElementById("lang-switch").click()');
    assert.equal(await b.evaluate('document.getElementById("visit-stats").textContent'), "678 visitors · 12,345 views");
    await b.cdp("Page.removeScriptToEvaluateOnNewDocument", { identifier });
  });

  await t.test("By default → walks the books in order, not shuffled", async () => {
    const current = () => b.evaluate("state.cards[state.index].id");
    const right = async () => {
      await b.evaluate("document.activeElement.blur()");
      await b.cdp("Input.dispatchKeyEvent", {type:"keyDown",key:"ArrowRight",code:"ArrowRight"});
    };
    await b.open("/browse?id=R001");
    assert.equal(await b.evaluate("state.scope"), "all");
    for (const id of ["R002", "R003", "R004"]) {
      await right();
      await b.waitFor(`state.cards[state.index].id === ${JSON.stringify(id)}`);
    }
    const lastRazavi = await b.evaluate('state.all.filter((q) => q.book === "razavi").at(-1).id');
    await b.open(`/browse?id=${lastRazavi}`);
    await right();
    await b.waitFor('state.cards[state.index].book === "gray"');
    assert.equal(await current(), await b.evaluate('state.all.find((q) => q.book === "gray").id'));
    assert.equal(await b.evaluate("new URL(location).searchParams.get('scope')"), "all");
  });

  await t.test("A list link keeps its question on a phone, where the toolbar is taller", async () => {
    for (const [width, height] of [[1440, 960], [390, 844]]) {
      await b.viewport(width, height);
      await b.open("/browse?scope=razavi&id=R100&view=list");
      // Cards above it load and grow after the first paint; give them time.
      await b.waitFor('document.querySelector("#card-R099 .q-answer") && !document.querySelector("#card-R100 .q-answer .empty")');
      await new Promise((r) => setTimeout(r, 3000));
      assert.match(await b.evaluate("location.search"), /[?&]id=R100(&|$)/, `width ${width}`);
    }
    await b.viewport(1440, 960);
  });

  await t.test("Tab skips passive reading containers and reaches actionable controls", async () => {
    for (const [url, width, height] of [
      ["/browse?scope=random&level=hard&id=R453&view=focus", 1440, 960],
      ["/browse?scope=razavi&id=R050&lang=zh", 1440, 960],
      ["/browse?scope=gray&id=G001&view=focus", 390, 844],
    ]) {
      await b.viewport(width, height);
      await b.open(url);
      const stops = [];
      // Every rendered formula can expose its own copy button.
      const upperBound = await b.evaluate('document.querySelectorAll("*").length');
      let completed = false;
      for (let i = 0; i <= upperBound; i++) {
        await b.cdp("Input.dispatchKeyEvent", {type:"keyDown",key:"Tab",code:"Tab"});
        // Focus may wrap from the last control straight back to the first
        // without resting on BODY: one full cycle is the whole order.
        const stop = await b.evaluate(`(() => {
          const el = document.activeElement;
          const wrapped = el === window.__firstTabStop;
          if (!window.__firstTabStop) window.__firstTabStop = el;
          return {tag:el.tagName, wrapped, passive:el.matches('.panel, .solution-content'),
            tab:el.dataset.solutionTab || null, selected:el.getAttribute('aria-selected'), id:el.id};
        })()`);
        if (stop.tag === "BODY" || stop.wrapped) {
          completed = true;
          break;
        }
        stops.push(stop);
      }
      assert.ok(completed && stops.length > 0, url);
      assert.equal(stops.some((s) => s.passive), false);
      assert.equal(stops.some((s) => s.id === "chapter-select"), false);
      assert.deepEqual(stops.filter((s) => s.tab).map((s) => [s.tab,s.selected]), [["answer","true"]]);
      assert.ok(stops.some((s) => s.id === (width <= 900 ? "navigation-trigger" : "search")));
      assert.ok(stops.some((s) => s.id === "next"));
    }
    await b.viewport(1440, 960);
    await b.open("/browse?scope=razavi&id=R050&view=focus");
    await click('[data-solution-tab="detailed"]');
    await b.evaluate('document.querySelector("[data-solution-tab=detailed]").focus()');
    await b.cdp("Input.dispatchKeyEvent", {type:"keyDown",key:"Tab",code:"Tab"});
    assert.equal(await b.evaluate('document.activeElement.matches(".feedback-open")'), true);
    await b.cdp("Input.dispatchKeyEvent", {type:"keyDown",key:"Tab",code:"Tab"});
    assert.equal(await b.evaluate('document.activeElement.matches("[data-current-step-toggle]")'), true);
  });

  await t.test("tabs switch cached content, reset only solution scrolling, and support keyboard navigation", async () => {
    for (const url of ["/browse?scope=razavi&id=R050&lang=en", "/browse?scope=razavi&id=R050&view=focus&lang=zh", "/browse?scope=razavi&id=R050&lang=en&view=list"]) {
      await b.open(url);
      const card = url.includes("view=list") ? "#card-R050" : "#item";
      const tab = (key) => `${card} [data-solution-tab="${key}"]`;
      await b.waitFor(`!document.querySelector(${JSON.stringify(tab("grading"))}).hidden`);
      const contentRequests = () => b.requests.filter((r) => /^\/(b\/R050\.|q\/R050\/|api\/)/.test(r.path)).length;
      const count = contentRequests();
      await b.evaluate(`window.savedAnswer = document.querySelector('${card} .q-answer'); document.querySelector('${card} .question-panel').scrollTop=100`);
      const left = await b.evaluate(`document.querySelector('${card} .question-panel').scrollTop`);
      for (const key of ["detailed", "grading", "answer"]) {
        await b.evaluate(`document.querySelector('${card} .solution-panel').scrollTop=200`);
        await click(tab(key));
        assert.equal(await b.evaluate(`document.querySelector('${card} .solution-panel').scrollTop`), 0);
        assert.equal(await b.evaluate(`document.querySelector('${card} .question-panel').scrollTop`), left);
        assert.equal(await b.evaluate(`document.querySelectorAll('${card} [role="tabpanel"]:not([hidden])').length`), 1);
      }
      assert.equal(await b.evaluate(`savedAnswer === document.querySelector('${card} .q-answer')`), true);
      assert.equal(contentRequests(), count);
      await b.evaluate(`document.querySelector(${JSON.stringify(tab("answer"))}).focus()`);
      await b.cdp("Input.dispatchKeyEvent", { type: "keyDown", key: "ArrowRight", code: "ArrowRight" });
      assert.equal(await b.evaluate('document.activeElement.dataset.solutionTab'), "detailed");
      assert.equal(await b.evaluate(`document.querySelector('${card}').dataset.qid`), "R050");
      assert.equal(await b.evaluate(`document.querySelector(${JSON.stringify(tab("answer"))}).querySelector('.tab-label').textContent`), url.includes("lang=zh") ? "参考答案" : "Reference answer");
    }
  });

  await t.test("short questions use the available height with answer visible by default", async () => {
    await b.open("/browse?scope=razavi&id=R650");
    await split();
    assert.equal(await b.evaluate('document.querySelector(".steps-sol").hidden'), true);
    assert.ok(await b.evaluate('document.querySelector(".q-answer").textContent.length > 20'));
  });

  // Every published question has a detailed solution, so render the current one as if it had none.
  const withoutDetailed = () => b.evaluate(`(async () => {
    const q = state.cards[state.index], files = await bundle(q), original = bundle, sol = q.sol;
    q.sol = false;
    bundle = async () => Object.fromEntries(Object.entries(files).filter(([name]) => !name.startsWith('detailed_solution')));
    try { await renderItem(); } finally { bundle = original; q.sol = sol; }
  })()`);

  await t.test("unavailable tabs stay hidden and a new question starts with its reference answer", async () => {
    await b.open("/browse?scope=razavi&id=R050&view=focus&lang=en");
    await withoutDetailed();
    assert.equal(await b.evaluate('document.querySelector("[data-solution-tab=detailed]").hidden'), true);
    await b.open("/browse?scope=razavi&id=R050&lang=en");
    await click('[data-solution-tab="grading"]');
    await click("#next");
    await b.waitFor('document.querySelector("#item").dataset.qid === "R051" && document.querySelector(".q-answer").textContent.length > 20');
    assert.equal(await b.evaluate('document.querySelector("[role=tab][aria-selected=true]").dataset.solutionTab'), "answer");
    assert.equal(await b.evaluate('document.querySelector(".solution-panel").scrollTop'), 0);
    // Local fixture exercises absent/empty notes without editing any source Markdown.
    await b.evaluate(`(async () => {
      const original = bundle;
      bundle = async () => ({'instruction.md':'Fixture question', 'golden_solution.md':'# Answer\\n## Reference answer\\nFixture answer\\n## Grading notes\\n  ', 'detailed_solution.md':'  '});
      try { await fillCard(document.getElementById('item'),state.cards[state.index]); } finally { bundle = original; }
    })()`);
    assert.equal(await b.evaluate('document.querySelector("[data-solution-tab=grading]").hidden'), true);
    assert.equal(await b.evaluate('document.querySelector("[data-solution-tab=detailed]").hidden'), true);
    assert.equal(await b.evaluate('document.querySelector(".grading").hidden'), true);
  });

  await t.test("pane divider supports pointer and keyboard resizing without changing questions", async () => {
    await b.open("/browse?scope=razavi&id=R050&lang=en");
    const rect = await b.evaluate('(() => { const r=document.querySelector(".pane-resizer").getBoundingClientRect(); return {x:r.x+4,y:r.y+40}; })()');
    await b.cdp("Input.dispatchMouseEvent", {type:"mousePressed",x:rect.x,y:rect.y,button:"left",clickCount:1});
    await b.cdp("Input.dispatchMouseEvent", {type:"mouseMoved",x:rect.x+100,y:rect.y,button:"left",buttons:1});
    await b.cdp("Input.dispatchMouseEvent", {type:"mouseReleased",x:rect.x+100,y:rect.y,button:"left",clickCount:1});
    assert.ok(await b.evaluate('Number(document.querySelector(".pane-resizer").getAttribute("aria-valuenow")) > 46'));
    await b.cdp("Input.dispatchKeyEvent", {type:"keyDown",key:"Home",code:"Home"});
    assert.equal(await b.evaluate('document.querySelector(".pane-resizer").getAttribute("aria-valuenow")'), "25");
    assert.equal(await b.evaluate('document.querySelector("#item").dataset.qid'), "R050");
  });

  await t.test("three circuit figures, KaTeX and independent pane scrolling", async () => {
    await b.open("/browse?scope=razavi&id=R050");
    await b.waitFor('Array.from(document.querySelectorAll(".question-panel img")).every(i => i.complete && i.naturalWidth > 0)');
    assert.equal(await b.evaluate('document.querySelectorAll(".question-panel img").length'), 3);
    assert.ok(await b.evaluate('document.querySelectorAll(".katex").length > 0'));
    await click('[data-solution-tab="detailed"]');
    await b.evaluate('document.querySelector(".question-panel").scrollTop=150; document.querySelector(".solution-panel").scrollTop=300');
    const at = await b.evaluate('({left:document.querySelector(".question-panel").scrollTop,right:document.querySelector(".solution-panel").scrollTop,y:scrollY})');
    assert.ok(at.left > 0);
    assert.ok(at.right > 0);
    assert.equal(at.y, 0);
    await b.evaluate('document.querySelector(".solution-panel").scrollTop+=200');
    assert.equal(await b.evaluate('document.querySelector(".question-panel").scrollTop'), at.left);
    await split();
    await click(".question-panel .pic");
    assert.equal(await b.evaluate('document.getElementById("zoom").hidden'), false);
    await b.cdp("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape" });
    assert.equal(await b.evaluate('document.getElementById("zoom").hidden'), true);
  });

  await t.test("individual step folds survive tab switches", async () => {
    assert.ok(await b.evaluate('document.querySelectorAll("details.step").length > 0'));
    await click("details.step > summary");
    assert.equal(await b.evaluate('document.querySelector("details.step").open'), false);
    await click('[data-solution-tab="answer"]');
    assert.equal(await b.evaluate('document.querySelector(".steps-sol").hidden'), true);
    await click('[data-solution-tab="detailed"]');
    assert.equal(await b.evaluate('document.querySelector("details.step").open'), false);
  });

  await t.test("long problems, oversized formulas, Markdown images and tables stay contained", async () => {
    await b.open("/browse?scope=razavi&id=R377");
    await click('[data-solution-tab="answer"]');
    await b.evaluate(`(() => {
      const answer=document.querySelector('.q-answer');
      answer.insertAdjacentHTML('beforeend', window.katex.renderToString('x='+'\\\\frac{g_m R_D}{1+g_m R_S}+'.repeat(40)+'1',{displayMode:true}));
      answer.insertAdjacentHTML('beforeend','<table><tbody><tr>'+'<td>Long circuit parameter</td>'.repeat(40)+'</tr></tbody></table>');
      const image=document.createElement('img'); image.src=document.querySelector('.question-panel img').src; image.width=3200; answer.append(image);
    })()`);
    await split();
    const widths = await b.evaluate(`(() => {
      const formula=Array.from(document.querySelectorAll('.q-answer .katex-display')).at(-1);
      const table=document.querySelector('.q-answer table');
      formula.scrollLeft=100; table.scrollLeft=100;
      return [formula.scrollLeft,table.scrollLeft,document.querySelector('.q-answer img').getBoundingClientRect().width,document.querySelector('.solution-panel').clientWidth];
    })()`);
    assert.ok(widths[0] > 0 && widths[1] > 0);
    assert.ok(widths[2] <= widths[3]);
  });

  await t.test("old review bookmarks open the localized reader and clear the saved password", async () => {
    await b.open("/browse?id=R050&lang=en");
    await b.evaluate('localStorage.setItem("ab.key", "obsolete-review-setting")');
    await b.open("/review?scope=razavi&id=R050&lang=zh&status=unseen&key=obsolete");
    await b.waitFor('document.documentElement.lang === "zh-CN" && document.querySelector(".q-question")?.lang === "zh"');
    assert.equal(await b.evaluate('location.pathname'), "/browse");
    assert.equal(await b.evaluate('document.querySelector("#item").dataset.qid'), "R050");
    assert.equal(await b.evaluate('document.querySelector(".question-panel > h4").textContent.trim()'), "题目");
    assert.equal(await b.evaluate('localStorage.getItem("ab.key")'), null);
    assert.equal(await b.evaluate('location.search.includes("status=") || location.search.includes("key=")'), false);
    assert.equal(await b.evaluate('document.querySelector(".review-controls")'), null);
    await split();
  });

  await t.test("the whole question shows when it opens, with its figure beside or above the text", async t => {
    t.after(() => b.viewport(1440, 900));
    for (const [width, height, layout] of [[787, 760, "beside"], [1300, 850, "above"], [1440, 900, "above"]]) {
      await b.viewport(width, height);
      for (const id of ["A117", "R385", "R342", "G199"]) {
        await b.open("/browse?scope=all&lang=zh&id=" + id);
        await b.waitFor('document.querySelector(".question-sheet img")?.naturalWidth > 0');
        await b.evaluate("new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))");
        const seen = await b.evaluate(`(() => {
          const panel = document.querySelector("#item .question-panel"), text = panel.querySelector(".q-question"), image = panel.querySelector(".pics img");
          const floor = getComputedStyle(panel).overflowY === "auto" ? panel.getBoundingClientRect().bottom : innerHeight, t = text.getBoundingClientRect(), i = image.getBoundingClientRect();
          return { over: Math.round(Math.max(t.bottom, i.bottom) - floor), layout: i.left >= t.right ? "beside" : i.bottom <= t.top + 1 ? "above" : "other", image: Math.round(i.height), track: text.offsetWidth - text.clientWidth };
        })()`);
        const at = `${width} ${id} ${JSON.stringify(seen)}`;
        assert.ok(seen.over <= 0, at);
        assert.equal(seen.layout, layout, at);
        assert.ok(seen.image >= 130, at);
        assert.equal(seen.track, 0, at);
      }
    }
  });

  await t.test("the toolbar and the solution tabs stay on one row at every width", async t => {
    t.after(() => b.viewport(1440, 900));
    for (const lang of ["zh", "en"]) for (const width of [360, 601, 736, 900, 1000, 1211, 1440]) {
      await b.viewport(width, 900);
      await b.open("/browse?scope=razavi&id=R050&lang=" + lang);
      const rows = await b.evaluate(`(() => {
        // Controls share a row when their middles are within half a control of the first one.
        const rows = selector => {
          const middles = [...document.querySelectorAll(selector)].filter(el => el.getClientRects().length)
            .map(el => { const r = el.getBoundingClientRect(); return r.top + r.height / 2; });
          return Math.max(...middles) - Math.min(...middles) < 16 ? 1 : 2;
        };
        const lines = [...document.querySelectorAll("#item [role=tab]")].map(tab => tab.getBoundingClientRect().height);
        return { toolbar: rows(".toolbar :is(button, #goto)"), tabs: rows("#item .solution-tabs :is([role=tab], .feedback-open)"), tallest: Math.max(...lines),
          overflow: document.documentElement.scrollWidth > innerWidth };
      })()`);
      const at = lang + " " + width;
      assert.equal(rows.toolbar, 1, at + ": toolbar rows");
      assert.equal(rows.tabs, 1, at + ": tab rows");
      assert.ok(rows.tallest < 50, at + ": a tab label wraps");
      assert.equal(rows.overflow, false, at + ": page overflows");
    }
  });

  await t.test("next, previous, goto, chapter navigation", async () => {
    await b.open("/browse?scope=razavi&id=R050&lang=en");
    await click("#next");
    await b.waitFor('document.getElementById("item").dataset.qid === "R051"');
    await click("#prev");
    await b.waitFor('document.getElementById("item").dataset.qid === "R050"');
    await b.evaluate('const box=document.getElementById("goto");box.value="1";box.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:true}))');
    await b.waitFor('document.getElementById("item").dataset.qid === "R001"');
    await click("#next-ch");
    await b.waitFor('state.cards[state.index].ch === 3');
  });

  await t.test("Browse keeps ordinary document scrolling and incremental loading", async () => {
    await b.open("/browse?scope=razavi&id=R050&lang=en&view=list");
    assert.equal(await b.evaluate('document.body.classList.contains("single-reading")'), false);
    assert.equal(await b.evaluate('getComputedStyle(document.querySelector(".question-panel")).overflowY'), "visible");
    const before = await b.evaluate("feed.end");
    assert.ok(before < await b.evaluate("state.cards.length"));
    await b.evaluate("window.scrollTo(0,document.documentElement.scrollHeight)");
    await b.waitFor(`feed.end > ${before}`);
  });

  await t.test("Browse focus isolates one card, preserves filters and returns to its list", async () => {
    await b.open("/browse?scope=razavi&id=R050&lang=en&view=list");
    await b.waitFor('!state.focus && state.cards[state.index]?.id === "R050" && document.querySelector("#card-R050 .q-question p")');
    const apiBefore = b.requests.filter((r) => r.path.startsWith("/api/")).length;
    await click("#reading-view");
    await b.waitFor('state.focus && document.getElementById("item").dataset.qid === "R050"');
    await split();
    assert.equal(await b.evaluate('document.querySelectorAll(".cols").length'), 1);
    assert.equal(await b.evaluate('document.getElementById("cards") === null'), true);
    assert.ok(await b.evaluate('!location.search.includes("view=list")'));
    assert.equal(b.requests.filter((r) => r.path.startsWith("/api/")).length, apiBefore);
    await click("#next");
    await b.waitFor('document.getElementById("item").dataset.qid === "R051"');
    await click("#reading-view");
    await b.waitFor('!state.focus && document.getElementById("card-R051") !== null');
    assert.equal(await b.evaluate("state.scope"), "razavi");
    assert.equal(await b.evaluate('getComputedStyle(document.querySelector(".panel")).overflowY'), "visible");
    assert.ok((await b.evaluate("location.search")).includes("view=list"));
  });

  await t.test("shareable focus links preserve language, search and lazy loading", async () => {
    const before = b.requests.length;
    await b.open("/browse?scope=razavi&id=R050&view=focus&lang=zh");
    assert.equal(await b.evaluate('document.getElementById("reading-view").textContent'), "滚动浏览");
    assert.equal(await b.evaluate('state.all.some(q => "t" in q)'), false);
    assert.ok(!b.requests.slice(before).some((r) => /\/assets\/search\./.test(r.path)));
    await click('[data-kind="level"][data-key="hard"]');
    assert.equal(await b.evaluate('document.getElementById("item").dataset.qid'), "R050");
    await click('[data-kind="level"][data-key="all"]');
    await b.evaluate('(() => {const input=document.getElementById("search");input.value="R650";input.dispatchEvent(new Event("input",{bubbles:true}));})()');
    await b.waitFor('state.search === "R650" && document.getElementById("item").dataset.qid === "R650"');
    await split();
    await b.evaluate('(() => {const input=document.getElementById("search");input.value="no-such-problem-999999";input.dispatchEvent(new Event("input",{bubbles:true}));})()');
    await b.waitFor('state.search === "no-such-problem-999999" && searchText !== null && state.cards.length === 0');
    assert.equal(await b.evaluate('document.querySelector(".cols") === null'), true);
    assert.match(await b.evaluate('document.getElementById("item").textContent'), /没有符合条件/);
  });

  await t.test("textbook search works together with focused reading and the Browse feed", async () => {
    await b.viewport(1440,960);
    async function search(query) {
      await b.evaluate(`(() => { const input=document.getElementById('search'); input.value=${JSON.stringify(query)}; input.dispatchEvent(new Event('input',{bubbles:true})); })()`);
      await b.waitFor(`state.search === ${JSON.stringify(query)} && !searchLoad && !searchLoadZh`);
      return b.evaluate('state.cards.map(q => q.id).sort()');
    }
    for (const url of ["/browse?scope=random&id=R050&lang=en", "/browse?scope=random&id=R050&view=focus&lang=en", "/browse?scope=random&id=R050&lang=en&view=list"]) {
      await b.open(url);
      assert.deepEqual(await search("Allen 5.3-3"), ["A168"]);
      assert.deepEqual(await search("ALLEN PROBLEMS 5.3-3"), ["A168"]);
      assert.deepEqual(await search("razavi problems 7.6"), ["R333","R334","R335","R336","R337","R338"]);
      if (!url.includes("view=list")) await split();
      else assert.equal(await b.evaluate('getComputedStyle(document.querySelector(".question-panel")).overflowY'), "visible");
      assert.deepEqual(await search("Razavi 7.600"), []);
      assert.equal(await b.evaluate('document.querySelector(".cols") === null'), true);
      await click('[data-kind="scope"][data-key="allen"]');
      assert.deepEqual(await search("5.3-3"), ["A168"]);
      assert.deepEqual(await search("a168"), ["A168"]);
      assert.equal(await b.evaluate("searchText === null && searchTextZh === null"), true);
      assert.ok((await search("MOSFET")).length > 0);
      assert.equal(await b.evaluate("searchText !== null && searchTextZh === null"), true);
      assert.equal(await b.evaluate('state.cards.every(q => searchText[q.id].toLowerCase().includes("mosfet"))'), true);
    }
  });

  await t.test("jump accepts a textbook number and readers can choose its exact subpart", async () => {
    await b.viewport(1440, 960);
    await b.open("/browse?scope=razavi&id=R002&lang=en");
    await b.evaluate(`(() => {
      const box = document.getElementById("goto");
      box.focus();
      box.value = "7.6";
      box.dispatchEvent(new KeyboardEvent("keydown", {key:"Enter",bubbles:true}));
    })()`);
    assert.equal(await b.evaluate('document.activeElement.id'), "search");
    assert.equal(await b.evaluate('state.search'), "7.6");
    assert.equal(await b.evaluate('state.scope'), "razavi");
    assert.deepEqual(await b.evaluate('[...document.querySelectorAll("[data-search-id]")].map(el => el.dataset.searchId)'), ["R333", "R334", "R335", "R336", "R337", "R338"]);
    assert.equal(await b.evaluate('document.getElementById("search-more").getClientRects().length'), 0);
    await b.waitFor('document.querySelector("[data-search-id=R336] .search-excerpt")?.textContent.length > 10');
    assert.equal(await b.evaluate("!searchText && !searchTextZh && !searchLoad && !searchLoadZh"), true);
    await click('[data-search-id="R336"]');
    await b.waitFor('document.getElementById("item").dataset.qid === "R336"');
    assert.match(await b.evaluate('document.querySelector(".problem-title").textContent'), /Razavi.*7\.6\(d\)/);
    assert.deepEqual(await b.evaluate(`[
      document.getElementById("position-label").textContent,
      document.getElementById("goto").value,
      document.getElementById("total").textContent,
      document.querySelector("#search-matches [aria-current=true]").dataset.searchId
    ]`), ["Result", "4", "/ 6", "R336"]);
    await click("#next");
    assert.equal(await b.evaluate('document.querySelector("#search-matches [aria-current=true]").dataset.searchId'), "R337");
  });

  await t.test("mobile Chinese search loads on demand and can retry an unavailable index", async () => {
    await b.viewport(390, 844);
    await b.open("/browse?scope=razavi&id=R002&lang=zh");
    // Warm-cache hits may skip the server, so count attempts at fetch.
    await b.evaluate(`(() => {
      const fetchIndex = window.fetch;
      window.chineseIndexAttempts = 0;
      window.englishIndexAttempts = 0;
      window.fetch = (url, options) => {
        if (url === window.AB.search) window.englishIndexAttempts++;
        if (url === window.AB.searchZh && ++window.chineseIndexAttempts === 1) {
          return Promise.resolve(new Response(null, {status:503}));
        }
        return fetchIndex(url, options);
      };
    })()`);
    await click("#navigation-trigger");
    assert.equal(await b.evaluate('window.chineseIndexAttempts'), 0);
    await b.evaluate('document.getElementById("search").focus()');
    await b.cdp("Input.imeSetComposition", {text:"跨",selectionStart:1,selectionEnd:1});
    assert.deepEqual(await b.evaluate('[englishIndexAttempts, chineseIndexAttempts]'), [0, 0]);
    await b.cdp("Input.insertText", {text:"跨导"});
    await b.waitFor('document.querySelector("#search-status").textContent.includes("加载失败")');
    assert.equal(await b.evaluate('window.chineseIndexAttempts'), 1);
    await click("#search-retry");
    await b.waitFor('document.querySelector("[data-search-id=R002] .search-excerpt")?.textContent.includes("跨导")');
    assert.deepEqual(await b.evaluate('[englishIndexAttempts, chineseIndexAttempts]'), [0, 2]);
    assert.equal(await b.evaluate('document.getElementById("search-retry").getClientRects().length'), 0);
    await click('[data-search-id="R002"]');
    assert.equal(await b.evaluate('document.getElementById("navigation-dialog").open'), false);
    assert.equal(await b.evaluate('document.getElementById("item").dataset.qid'), "R002");
    assert.equal(await b.evaluate('document.activeElement.classList.contains("question-panel")'), true);
  });

  await t.test("sidebar folding expands reading space, persists, and keeps search accessible", async () => {
    await b.viewport(1440,960);
    await b.open("/browse?scope=razavi&id=R050&lang=en");
    await click('[data-solution-tab="detailed"]');
    await b.evaluate('document.querySelector(".solution-panel").scrollTop=100');
    const width = await b.evaluate('document.querySelector(".main").getBoundingClientRect().width');
    assert.equal(await b.evaluate('document.querySelector(".sidebar-shell > #sidebar-toggle") !== null'), true);
    assert.equal(await b.evaluate('document.querySelector(".toolbar #sidebar-toggle") === null'), true);
    assert.equal(await b.evaluate('document.getElementById("sidebar-toggle").textContent.trim()'), "");
    await click("#sidebar-toggle");
    assert.equal(await b.evaluate('document.getElementById("side").hidden'), true);
    assert.equal(await b.evaluate('document.getElementById("sidebar-toggle").getAttribute("aria-expanded")'), "false");
    assert.ok(await b.evaluate('document.querySelector(".main").getBoundingClientRect().width') > width + 180);
    assert.equal(await b.evaluate('document.getElementById("sidebar-toggle").getBoundingClientRect().width > 0'), true);
    assert.equal(await b.evaluate('!document.querySelector(".steps-sol").hidden'), true);
    assert.equal(await b.evaluate('document.querySelector(".solution-panel").scrollTop'), 100);
    await split();
    if (screenshotDir) await b.screenshot(path.join(screenshotDir,"reading-sidebar-collapsed.png"));
    await b.open("/browse?scope=razavi&id=R050&view=focus&lang=zh");
    assert.equal(await b.evaluate('document.getElementById("side").hidden'), true);
    assert.equal(await b.evaluate('document.getElementById("sidebar-toggle").title'), "展开侧边栏");
    await split();
    await b.cdp("Input.dispatchKeyEvent", { type: "keyDown", key: "/", code: "Slash" });
    assert.equal(await b.evaluate('document.getElementById("side").hidden'), false);
    assert.equal(await b.evaluate('document.activeElement.id'), "search");
    await click("#reading-view");
    await b.viewport(390,844);
    await click("#sidebar-toggle");
    assert.equal(await b.evaluate('document.getElementById("side").hidden'), true);
    assert.equal(await b.evaluate('document.querySelector(".feed") !== null'), true);
    assert.ok(await b.evaluate('document.documentElement.scrollWidth <= document.documentElement.clientWidth'));
    await click("#sidebar-toggle");
    assert.equal(await b.evaluate('document.getElementById("side").hidden'), false);
    assert.equal(await b.evaluate('document.getElementById("sidebar-toggle").title'), "收起侧边栏");
  });

  await t.test("resizing and mobile use a single column without page-width overflow", async () => {
    await b.open("/browse?scope=razavi&id=R050&lang=en");
    await click('[data-solution-tab="detailed"]');
    for (const [width, height] of [[1280,720],[1024,768],[999,700],[768,1024],[390,844],[320,640],[1440,500]]) {
      await b.viewport(width, height);
      const p = await panels();
      assert.ok(p.pageWidth <= p.clientWidth, `${width}x${height}: page width ${p.pageWidth}`);
      if (width >= 1000 && height >= 600) await split();
      else {
        assert.ok(p.left.y < p.right.y, `${width}x${height}: single column`);
        assert.equal(await b.evaluate('getComputedStyle(document.querySelector(".question-panel")).overflowY'), "visible");
      }
    }
    if (screenshotDir) {
      await b.viewport(390,844);
      await b.screenshot(path.join(screenshotDir,"reading-mobile.png"));
    }
  });

  await t.test("final desktop screenshot and no browser exceptions", async () => {
    await b.viewport(1440,960);
    await b.open("/browse?scope=razavi&id=R050&lang=en");
    await click('[data-solution-tab="detailed"]');
    await b.waitFor('Array.from(document.querySelectorAll(".question-panel img")).every(i=>i.complete && i.naturalWidth>0)');
    if (screenshotDir) await b.screenshot(path.join(screenshotDir,"reading-after.png"));
    assert.deepEqual(b.errors, []);
    assert.ok(b.requests.every((r) => !r.path.startsWith("/api/") || ["GET","POST"].includes(r.method)));
  });

  await t.test("long derivations, translated grading and mobile solution typography", async () => {
    await b.viewport(1440,960);
    await b.open("/browse?scope=razavi&id=R377&view=focus&lang=zh");
    await click('[data-solution-tab="detailed"]');
    assert.ok(await b.evaluate('document.querySelectorAll(".q-steps .katex-display").length > 3'));
    assert.ok(await b.evaluate('document.querySelector(".solution-panel").scrollHeight > document.querySelector(".solution-panel").clientHeight'));
    if (screenshotDir) await b.screenshot(path.join(screenshotDir,"solution-long-zh.png"));
    await click('[data-solution-tab="grading"]');
    assert.ok(await b.evaluate('document.querySelector(".grading .md").textContent.trim().length > 0'));
    if (screenshotDir) await b.screenshot(path.join(screenshotDir,"solution-grading-zh.png"));
    await b.viewport(390,844);
    await click('[data-solution-tab="detailed"]');
    await b.evaluate('document.querySelector(".solution-tabs").scrollIntoView()');
    assert.ok(await b.evaluate('document.documentElement.scrollWidth <= document.documentElement.clientWidth'));
    if (screenshotDir) await b.screenshot(path.join(screenshotDir,"solution-mobile-zh.png"));
    assert.deepEqual(b.errors, []);
  });

  await t.test("answer reading measures follow content language across all tabs and viewport widths", async () => {
    for (const language of ["en", "zh"]) for (const width of [320,390,768,999,1000,1440,2560]) {
      await b.viewport(width,960);
      await b.open('/browse?scope=razavi&id=R377&lang=' + language);
      await b.waitFor('!document.querySelector("[data-solution-tab=grading]").hidden');
      for (const key of ["answer","detailed","grading"]) {
        await click('[data-solution-tab="' + key + '"]');
        const m = await b.evaluate('(() => { const md=document.querySelector("[role=tabpanel]:not([hidden]) .md"), s=getComputedStyle(md), r=md.getBoundingClientRect(), panel=document.querySelector(".solution-panel"); return {locale:md.lang,width:r.width,limit:parseFloat(s.maxWidth),size:parseFloat(s.fontSize),line:parseFloat(s.lineHeight),pane:panel.clientWidth,overflow:document.documentElement.scrollWidth>innerWidth,errors:md.querySelectorAll(".katex-error").length}; })()');
        const label = language + ' ' + width + ' ' + key;
        assert.equal(m.locale, key === "grading" ? "en" : language, label);
        assert.equal(m.size,16,label);
        assert.ok(m.width <= m.limit + 1 && m.width <= m.pane,label);
        assert.ok(Math.abs(m.line / m.size - (m.locale === "zh" ? 1.9 : 1.75)) < .01,label);
        if (width === 2560) {
          assert.ok(Math.abs(m.width - m.limit) < 1,label);
          assert.ok(m.pane > m.width + 300,"wide panes remain wide: " + label);
        }
        assert.equal(m.overflow,false,label);
        assert.equal(m.errors,0,label);
      }
    }
  });

  await t.test("reading measures survive sidebar and pane width extremes without coupling scroll positions", async () => {
    for (const width of [1000,1440,2560]) {
      await b.viewport(width,960);
      await b.open('/browse?scope=razavi&id=R377&lang=zh');
      await click('[data-solution-tab="detailed"]');
      for (const side of [180,480]) for (const closed of [false,true]) for (const percent of [25,70]) {
        const m = await b.evaluate('(() => { setSideWidth(' + side + ',false);setSidebar(' + closed + ');resizePanes(document.querySelector(".pane-resizer"),' + percent + ');const left=document.querySelector(".question-panel"),right=document.querySelector(".solution-panel"),md=document.querySelector(".q-steps");left.scrollTop=80;const before=left.scrollTop;right.scrollTop=200;return {before,after:left.scrollTop,page:scrollY,overflow:document.documentElement.scrollWidth>innerWidth,width:md.getBoundingClientRect().width,pane:right.clientWidth,limit:parseFloat(getComputedStyle(md).maxWidth)}; })()');
        assert.equal(m.overflow,false,[width,side,closed,percent].join('/'));
        assert.ok(m.width <= Math.min(m.limit,m.pane) + 1);
        assert.equal(m.before,m.after);
        assert.equal(m.page,0);
      }
    }
    await b.evaluate('setSidebar(false);setSideWidth(260,false)');
  });

  await t.test("missing Chinese files use English reading typography", async () => {
    await b.viewport(2560,960);
    await b.open('/browse?scope=razavi&id=R377&lang=zh');
    await b.waitFor('document.querySelector(".q-steps").lang === "zh"');
    await b.evaluate('(async () => {const q=state.cards[state.index],files=await bundle(q),original=bundle;bundle=async()=>Object.fromEntries(Object.entries(files).filter(([name])=>!name.endsWith(".zh.md")));try {await fillCard(document.getElementById("item"),q);} finally {bundle=original;} })()');
    for (const selector of [".q-question",".q-answer",".q-steps",".grading .md"]) {
      assert.equal(await b.evaluate('document.querySelector(' + JSON.stringify(selector) + ').lang'),"en");
    }
  });

  await t.test("inline math, oversized display math and tables stay readable in light and dark narrow layouts", async () => {
    for (const theme of ["light","dark"]) {
      await b.cdp("Emulation.setEmulatedMedia",{features:[{name:"prefers-color-scheme",value:theme}]});
      for (const language of ["en","zh"]) for (const width of [320,390,768,999,1000,1440,2560]) {
        await b.viewport(width,960);
        await b.open('/browse?scope=razavi&id=R377&lang=' + language);
        await b.evaluate(String.raw`(() => {
          const box=document.querySelector('.q-answer');
          const inline=renderMarkdown('中文电压 $V_{GS}=0.7\\,\\mathrm{V}$ 与 $g_m=\\frac{2I_D}{V_{ov}}$ 混排，English units and subscripts.');
          box.insertAdjacentHTML('beforeend','<section class="typography-fixture"><h2>Heading two</h2><h3>Heading three</h3><h4>Heading four</h4>'+inline+window.katex.renderToString('x='+'\\frac{g_m R_D}{1+g_m R_S}+'.repeat(40)+'1',{displayMode:true})+'<table><tbody><tr>'+'<td>Long circuit parameter</td>'.repeat(40)+'</tr></tbody></table></section>');
        })()`);
        const m = await b.evaluate('(() => {const f=document.querySelector(".typography-fixture"),md=f.closest(".md"),math=f.querySelector("p .katex"),eq=f.querySelector(".katex-display"),table=f.querySelector("table"),size=el=>parseFloat(getComputedStyle(el).fontSize);eq.scrollLeft=100;table.scrollLeft=100;return {eq:eq.scrollLeft,table:table.scrollLeft,eqWidth:eq.getBoundingClientRect().width,tableWidth:table.getBoundingClientRect().width,width:md.clientWidth,overflow:document.documentElement.scrollWidth>innerWidth,mathColor:getComputedStyle(math).color,textColor:getComputedStyle(md).color,inlineHeight:math.getBoundingClientRect().height,line:parseFloat(getComputedStyle(md).lineHeight),sizes:[size(f.querySelector("h2")),size(f.querySelector("h3")),size(f.querySelector("h4"))],errors:f.querySelectorAll(".katex-error").length}; })()');
        assert.ok(m.eq > 0 && m.table > 0,[theme,language,width].join('/'));
        assert.ok(m.eqWidth <= m.width + 1 && m.tableWidth <= m.width + 1);
        assert.equal(m.overflow,false);
        assert.equal(m.mathColor,m.textColor);
        assert.ok(m.inlineHeight <= m.line + 2);
        assert.ok(m.sizes[0] > m.sizes[1] && m.sizes[1] > m.sizes[2]);
        assert.equal(m.errors,0);
      }
    }
    await b.cdp("Emulation.setEmulatedMedia",{features:[]});
    assert.deepEqual(b.errors,[]);
  });

  await t.test("current-step tools remain visible in desktop, mobile and list scrolling", async () => {
    for (const width of [320,390,768,999,1000,1440,2560]) {
      for (const mode of ["focus","list"]) {
        await b.viewport(width,960);
        await b.open('/browse?scope=razavi&id=R005&lang=zh&view=' + mode);
        const card = mode === "list" ? '#card-R005' : '#item';
        await b.waitFor(`!document.querySelector('${card} [data-solution-tab=detailed]').hidden`);
        await click(card + ' [data-solution-tab=detailed]');
        await b.evaluate(`(() => {
          const card=document.querySelector('${card}'), panel=card.querySelector('.solution-panel');
          const tabs=panel.querySelector('.solution-tabs'),tools=panel.querySelector('.solution-tools');
          const step=card.querySelector('[data-step-number="3"]');
          const bounded=getComputedStyle(panel).overflowY === 'auto';
          const top=bounded ? panel.getBoundingClientRect().top+tabs.getBoundingClientRect().height : headerBottom() + (panel.closest(".reader") ? tabs.getBoundingClientRect().height : 0);
          const delta=step.getBoundingClientRect().top-top-tools.getBoundingClientRect().height-4;
          if (bounded) panel.scrollTop+=delta; else window.scrollBy(0,delta);
        })()`);
        await b.waitFor(`document.querySelector('${card} .solution-tools').dataset.currentStep === '3'`);
        // Scrolling can shrink the top bar; what sticks below it follows within a few frames.
        await b.evaluate('(async () => { for (let i = 0; i < 8; i++) await new Promise(done => requestAnimationFrame(done)); })()');
        const position = await b.evaluate(`(() => {
          const p=document.querySelector('${card} .solution-panel'),tools=p.querySelector('.solution-tools');
          const top=getComputedStyle(p).overflowY === 'auto' ? p.getBoundingClientRect().top+p.querySelector('.solution-tabs').getBoundingClientRect().height : headerBottom() + (p.closest(".reader") ? p.querySelector(".solution-tabs").getBoundingClientRect().height : 0);
          return {actual:tools.getBoundingClientRect().top,expected:top,overflow:document.documentElement.scrollWidth>innerWidth};
        })()`);
        assert.ok(Math.abs(position.actual-position.expected)<2,`${width}/${mode}: ${JSON.stringify(position)}`);
        assert.equal(position.overflow,false);
      }
    }
  });

  await t.test("section boundaries, empty steps and navigation cleanup survive replacement", async () => {
    await b.viewport(1440,960);
    await b.open('/browse?scope=razavi&id=R005&lang=en');
    await b.evaluate(String.raw`(async () => {
      const q=state.cards[state.index], files=await bundle(q), original=bundle;
      bundle=async()=>({...files,'detailed_solution.md':'# Solution\n### Step 1 — Model\nFirst body.\n## Parent section\nOutside step one.\n### Method\nGeneral method.\n### Step 2 — Compute\nSecond body.\n### Result\n**42 V**\n### Possible result\nUncertain discussion.'});
      try {await fillCard(document.getElementById('item'),q);} finally {bundle=original;}
    })()`);
    await click('[data-solution-tab=detailed]');
    assert.equal(await b.evaluate('document.querySelectorAll(".q-steps > h2").length'),1);
    assert.equal(await b.evaluate('document.querySelectorAll(".q-steps [data-step-number]").length'),2);
    assert.equal(await b.evaluate('document.querySelectorAll(".q-steps .result-section").length'),1);
    assert.equal(await b.evaluate('solutionNavigation.size'),1);
    await b.evaluate(String.raw`(async () => {
      const q=state.cards[state.index],files=await bundle(q),original=bundle;
      const figure=state.all.find(q=>q.id === 'R050');
      bundle=async()=>({...files,'golden_solution.md':'# Answer\n## Reference answer\n![Circuit]('+asset(figure,figure.figs[0])+')','detailed_solution.md':'### Method\nAn unnumbered derivation.\n### Result\nThe result.\n### Answer figures\nThe figure.'});
      try {await fillCard(document.getElementById('item'),q);} finally {bundle=original;}
    })()`);
    assert.equal(await b.evaluate('document.querySelector(".solution-tools").hidden'),false);
    assert.equal(await b.evaluate('solutionNavigation.size'),1);
    assert.equal(await b.evaluate('document.querySelector(".tab-steps").textContent'),"1 step");
    assert.equal(await b.evaluate('document.querySelectorAll(".tab-meta").length'),0);
    await b.open('/browse?scope=razavi&id=R005&lang=zh');
    await click('[data-solution-tab=detailed]');
    await b.waitFor('solutionNavigation.size === 1');
    await click('#lang-switch');
    await b.waitFor('document.querySelector(".q-steps").lang === "en"');
    await click('[data-solution-tab=detailed]');
    await b.waitFor('solutionNavigation.size === 1');
    await click('#next');
    await b.waitFor('document.getElementById("item").dataset.qid === "R006" && !document.querySelector("[data-solution-tab=detailed]").hidden');
    assert.equal(await b.evaluate('solutionNavigation.size'),0);
    await click('[data-solution-tab=detailed]');
    await b.waitFor('solutionNavigation.size === 1');
    assert.equal(await b.evaluate('[...solutionNavigation.keys()].every(p=>p.isConnected)'),true);
    await withoutDetailed();
    assert.equal(await b.evaluate('solutionNavigation.size'),0);
    assert.equal(await b.evaluate('document.querySelector("[data-solution-tab=detailed]").hidden'),true);
    assert.deepEqual(b.errors,[]);
  });

  await t.test("tabs stay quiet and current-step actions preserve other folds", async () => {
    for (const language of ["en","zh"]) {
      await b.viewport(1440,960);
      await b.open('/browse?scope=razavi&id=R006&lang=' + language);
      await b.waitFor('!document.querySelector("[data-solution-tab=detailed]").hidden');
      const contentRequests = () => b.requests.filter(({path}) => /^(?:\/b\/|\/q\/.*\.md$)/.test(path)).length;
      const requests = contentRequests();
      assert.equal(await b.evaluate('document.querySelectorAll(".tab-meta").length'),0);
      assert.deepEqual(await b.evaluate('[...document.querySelectorAll("[role=tab] .tab-label")].map(label=>label.textContent)'),language === "zh" ? ["参考答案","详细步骤","评分说明"] : ["Reference answer","Detailed solution","Grading notes"]);
      assert.match(await b.evaluate('document.querySelector(".tab-steps").textContent'), language === "zh" ? /^\d+ 步$/ : /^\d+ steps?$/);
      await click('[data-solution-tab=detailed]');
      await b.waitFor('document.querySelector(".solution-tools").dataset.currentStep === "1"');
      assert.equal(await b.evaluate('document.querySelector(".step-menu").open'),false);
      const initialOpen = await b.evaluate('document.querySelectorAll("[data-step-number][open]").length');
      const initialResult = await b.evaluate('document.querySelector(".result-section")?.open ?? null');
      assert.ok(initialOpen > 1, 'fixture has multiple independent folds');
      await b.evaluate('document.querySelector(".question-panel").scrollTop=70;window.leftBeforeToggle=document.querySelector(".question-panel").scrollTop');
      await click('[data-current-step-toggle]');
      assert.equal(await b.evaluate(`document.querySelector('[data-step-number="1"]').open`),false);
      assert.equal(await b.evaluate('document.querySelectorAll("[data-step-number][open]").length'),initialOpen - 1);
      assert.equal(await b.evaluate('document.querySelector(".result-section")?.open ?? null'),initialResult);
      assert.equal(await b.evaluate('document.querySelector("[data-current-step-toggle]").getAttribute("aria-expanded")'),"false");
      await click('[data-solution-tab=answer]');
      await click('[data-solution-tab=detailed]');
      assert.equal(await b.evaluate(`document.querySelector('[data-step-number="1"]').open`),false);
      await click('[data-current-step-toggle]');
      assert.equal(await b.evaluate('document.querySelectorAll("[data-step-number][open]").length'),initialOpen);
      assert.equal(await b.evaluate('document.querySelector(".question-panel").scrollTop === leftBeforeToggle'),true);
      assert.equal(contentRequests(),requests);
      await click('.step-menu > summary');
      await click('[data-steps-open=false]');
      assert.equal(await b.evaluate('document.querySelector(".step-menu").open'),false);
      assert.equal(await b.evaluate('document.querySelectorAll("[data-step-number][open]").length'),0);
      await click('.step-menu > summary');
      await click('[data-steps-open=true]');
      assert.equal(await b.evaluate('document.querySelectorAll("[data-step-number][open]").length'),initialOpen);
      await click('.step-menu > summary');
      await b.evaluate('document.querySelector(".step-menu > summary").focus()');
      await b.cdp("Input.dispatchKeyEvent",{type:"keyDown",key:"Escape",code:"Escape"});
      assert.equal(await b.evaluate('document.querySelector(".step-menu").open'),false);
      assert.equal(await b.evaluate('document.activeElement.matches(".step-menu > summary")'),true);
    }
  });

  await t.test("collapsing the step being read keeps its title and inverse action reachable", async () => {
    for (const width of [320,390,1000,1440]) for (const mode of ["focus","list"]) {
      await b.viewport(width,960);
      await b.open('/browse?scope=razavi&id=R377&lang=zh&view=' + mode);
      const card=mode === "list" ? '#card-R377' : '#item';
      await b.waitFor(`!document.querySelector('${card} [data-solution-tab=detailed]').hidden`);
      await click(card+' [data-solution-tab=detailed]');
      await b.evaluate(`(() => {
        const card=document.querySelector('${card}'),panel=card.querySelector('.solution-panel');
        const tools=panel.querySelector('.solution-tools'),tabs=panel.querySelector('.solution-tabs');
        const step=card.querySelector('[data-step-number="2"]');
        const bounded=getComputedStyle(panel).overflowY === 'auto';
        const top=bounded ? panel.getBoundingClientRect().top+tabs.getBoundingClientRect().height : headerBottom() + (panel.closest(".reader") ? tabs.getBoundingClientRect().height : 0);
        const delta=step.getBoundingClientRect().top-top-tools.getBoundingClientRect().height+80;
        if (bounded) panel.scrollTop+=delta; else window.scrollBy(0,delta);
      })()`);
      await b.waitFor(`document.querySelector('${card} .solution-tools').dataset.currentStep === '2'`);
      const count=await b.evaluate(`document.querySelectorAll('${card} [data-step-number][open]').length`);
      for (const expanded of [false,true]) {
        await click(card+' [data-current-step-toggle]');
        await b.evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))');
        const position=await b.evaluate(`(() => {
          const card=document.querySelector('${card}'),tools=card.querySelector('.solution-tools');
          const step=card.querySelector('[data-step-number="2"]'),button=tools.querySelector('[data-current-step-toggle]');
          return {current:tools.dataset.currentStep,open:step.open,stepTop:step.getBoundingClientRect().top,toolsBottom:tools.getBoundingClientRect().bottom,buttonTop:button.getBoundingClientRect().top,buttonBottom:button.getBoundingClientRect().bottom,controls:button.getAttribute('aria-controls'),stepId:step.id,overflow:document.documentElement.scrollWidth>innerWidth};
        })()`);
        assert.equal(position.current,"2",`${width}/${mode}`);
        assert.equal(position.open,expanded);
        assert.ok(position.stepTop>=position.toolsBottom-1 && position.stepTop<position.toolsBottom+50,`${width}/${mode}: ${JSON.stringify(position)}`);
        assert.ok(position.buttonTop>=0 && position.buttonBottom<960);
        assert.equal(position.controls,position.stepId);
        assert.equal(position.overflow,false);
      }
      assert.equal(await b.evaluate(`document.querySelectorAll('${card} [data-step-number][open]').length`),count);
    }
    assert.deepEqual(b.errors,[]);
  });

  await t.test("compact navigation is a left drawer, preserves the reader and never moves below the page", async () => {
    for (const width of [320,390,768,900]) for (const language of ["en","zh"]) {
      await b.viewport(width,800);
      await b.open('/browse?scope=razavi&id=R377&lang='+language);
      await b.waitFor('[...document.querySelectorAll(".question-panel img")].every(i=>i.complete&&i.naturalWidth>0)');
      await b.evaluate('window.scrollTo(0,200);window.positionBeforeDrawer=scrollY;window.sidebarPreference=state.sidebarClosed;document.getElementById("navigation-trigger").focus();document.getElementById("navigation-trigger").click()');
      await b.waitFor('document.getElementById("navigation-dialog").open');
      const drawer = await b.evaluate('(() => {const d=document.getElementById("navigation-dialog"),r=d.getBoundingClientRect();return {left:r.left,top:r.top,right:r.right,bottom:r.bottom,height:innerHeight,width:innerWidth,parent:document.getElementById("side").parentElement.id,shell:getComputedStyle(document.querySelector(".sidebar-shell")).display,preference:state.sidebarClosed===sidebarPreference};})()');
      assert.equal(drawer.left,0);
      assert.equal(drawer.top,0);
      assert.ok(drawer.right<drawer.width && Math.abs(drawer.bottom-drawer.height)<2);
      assert.equal(drawer.parent,"navigation-content");
      assert.equal(drawer.shell,"none");
      assert.equal(drawer.preference,true);
      for (let i=0;i<18;i++) {
        await b.cdp("Input.dispatchKeyEvent",{type:"keyDown",key:"Tab",code:"Tab"});
        assert.equal(await b.evaluate('document.getElementById("navigation-dialog").contains(document.activeElement)'),true);
      }
      await b.cdp("Input.dispatchKeyEvent",{type:"keyDown",key:"Escape",code:"Escape"});
      await b.waitFor('!document.getElementById("navigation-dialog").open && document.getElementById("side").parentElement.classList.contains("sidebar-shell")');
      assert.equal(await b.evaluate('document.activeElement.id'),"navigation-trigger");
      assert.equal(await b.evaluate('document.querySelectorAll("#side").length'),1);
      assert.equal(await b.evaluate('document.querySelectorAll("#search").length'),1);
      assert.ok(await b.evaluate('Math.abs(scrollY-positionBeforeDrawer)<2'));
      assert.equal(await b.evaluate('document.body.classList.contains("overlay-open")'),false);
      assert.ok(await b.evaluate('document.documentElement.scrollWidth<=document.documentElement.clientWidth'));
      if (width<=600) {
        // Phones keep one row: menu, previous, position, next; chapter jumps move into the menu.
        for (const id of ["navigation-trigger","prev","next"]) {
          assert.ok(await b.evaluate(`(() => {const r=document.getElementById('${id}').getBoundingClientRect();return r.width>=44&&r.height>=44;})()`));
        }
        assert.equal(await b.evaluate(`document.getElementById('study-mode').getClientRects().length`),0);
        assert.equal(await b.evaluate('document.querySelectorAll(".navigation-quick-actions :is(#prev-ch, #next-ch, #mobile-random)").length'),3);
        assert.ok(await b.evaluate('(() => {const t=document.querySelector(".toolbar").getBoundingClientRect();return t.height<70;})()'));
      }
    }
  });

  await t.test("drawer filters, lazy search, random action and desktop sidebar preference stay connected", async () => {
    await b.viewport(1440,960);
    await b.open('/browse?scope=razavi&id=R005&lang=zh');
    await b.evaluate('setSidebar(true)');
    await b.viewport(390,800);
    const before=b.requests.filter(r=>/\/assets\/search\./.test(r.path)).length;
    await click('#navigation-trigger');
    assert.equal(b.requests.filter(r=>/\/assets\/search\./.test(r.path)).length,before,"opening contents alone does not load search text");
    await click('[data-kind=scope][data-key=allen]');
    await b.waitFor('state.scope === "allen"');
    assert.equal(await b.evaluate('document.getElementById("navigation-dialog").open'),true);
    await click('#navigation-done');
    assert.equal(await b.evaluate('state.sidebarClosed'),true);
    await b.viewport(1440,960);
    assert.equal(await b.evaluate('document.getElementById("side").hidden'),true);
    await b.viewport(390,800);
    // The breakpoint listener runs with the next frame; do not race it.
    await b.evaluate('new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))');
    await b.evaluate('document.activeElement.blur()');
    await b.cdp("Input.dispatchKeyEvent",{type:"keyDown",key:"/",code:"Slash"});
    assert.equal(await b.evaluate('document.activeElement.id'),"search");
    assert.equal(await b.evaluate("!searchText && !searchTextZh && !searchLoad && !searchLoadZh"), true);
    await b.evaluate('const input=document.getElementById("search");input.value="A168";input.dispatchEvent(new Event("input",{bubbles:true}))');
    await b.waitFor('state.cards.length === 1 && state.cards[0].id === "A168"');
    await b.waitFor('document.querySelector("[data-search-id=A168] .search-excerpt")?.textContent.length > 10');
    assert.equal(await b.evaluate("!searchText && !searchTextZh && !searchLoad && !searchLoadZh"), true);
    await b.cdp("Input.dispatchKeyEvent",{type:"keyDown",key:"ArrowRight",code:"ArrowRight"});
    assert.equal(await b.evaluate('state.cards[state.index].id'),"A168");
    await b.viewport(1440,960);
    await b.waitFor('!document.getElementById("navigation-dialog").open');
    assert.equal(await b.evaluate('document.getElementById("side").parentElement.className'),"sidebar-shell");
    assert.equal(await b.evaluate('document.getElementById("search").value'),"A168");
    assert.equal(await b.evaluate('state.sidebarClosed'),true);
    await b.viewport(390,800);
    await b.open('/browse?scope=razavi&id=R005&lang=zh');
    await click('#navigation-trigger');
    await click('#mobile-random');
    await b.waitFor('!document.getElementById("navigation-dialog").open && state.cards[state.index].id !== "R005"');
  });

  await t.test("shortcut help is discoverable, keyboard accessible", async () => {
    async function pressEnter() {
      const key = { key: "Enter", code: "Enter", windowsVirtualKeyCode: 13, nativeVirtualKeyCode: 13 };
      await b.cdp("Input.dispatchKeyEvent", { ...key, type: "keyDown", text: "\r", unmodifiedText: "\r" });
      await b.cdp("Input.dispatchKeyEvent", { ...key, type: "keyUp" });
    }
    for (const width of [320,1440]) for (const language of ["en","zh"]) {
      await b.viewport(width,800);
      await b.open('/browse?scope=razavi&id=R005&lang='+language);
      assert.ok(await b.evaluate('document.getElementById("keyboard-help").getClientRects().length > 0 && document.getElementById("lang-switch").getClientRects().length > 0'));
      await b.evaluate('document.getElementById("keyboard-help").focus()');
      await pressEnter();
      await b.waitFor('document.getElementById("shortcuts-dialog").open');
      assert.equal(await b.evaluate('document.activeElement.id'),"shortcuts-close");
      const text=await b.evaluate('document.getElementById("shortcuts-dialog").textContent');
      assert.match(text,/Shift/);
      assert.match(text,/←/);
      assert.match(text,language === "zh" ? /随机/ : /Random/);
      for (const key of ["p","r","ArrowRight"]) await b.cdp("Input.dispatchKeyEvent",{type:"keyDown",key});
      assert.equal(await b.evaluate('state.cards[state.index].id'),"R005");
      for (let i=0;i<8;i++) {
        await b.cdp("Input.dispatchKeyEvent",{type:"keyDown",key:"Tab",code:"Tab"});
        assert.equal(await b.evaluate('document.getElementById("shortcuts-dialog").contains(document.activeElement)'),true);
      }
      await b.cdp("Input.dispatchKeyEvent",{type:"keyDown",key:"Escape",code:"Escape"});
      await b.waitFor('!document.getElementById("shortcuts-dialog").open && document.activeElement.id === "keyboard-help"');
      assert.equal(await b.evaluate('document.activeElement.id'),"keyboard-help");
      await b.cdp("Input.dispatchKeyEvent",{type:"keyDown",key:"Escape",code:"Escape"});
      await b.evaluate('document.activeElement.blur()');
      await b.cdp("Input.dispatchKeyEvent",{type:"keyDown",key:"?",code:"Slash",modifiers:8});
      assert.equal(await b.evaluate('document.getElementById("shortcuts-dialog").open'),true);
      await click('#shortcuts-close');
      await b.waitFor('!document.getElementById("shortcuts-dialog").open');
      assert.ok(await b.evaluate('document.documentElement.scrollWidth<=document.documentElement.clientWidth'));
    }
    assert.deepEqual(b.errors,[]);
  });

});

test("search survives slow startup, filters, keyboard input and refresh", { timeout: 120000 }, async t => {
  const b = await startBrowser();
  t.after(() => b.close());
  await b.viewport(1440, 960);
  await b.open("/browse?id=G045&lang=en");
  const { identifier } = await b.cdp("Page.addScriptToEvaluateOnNewDocument", { source: `
    const originalFetch = window.fetch;
    window.fetch = (url, options) => {
      if (url !== window.AB?.index) return originalFetch(url, options);
      return new Promise(resolve => {
        window.releaseIndex = () => resolve(originalFetch(url, options));
      });
    };` });
  await b.evaluate('location.href = "/browse?scope=gray&lang=zh"');
  await b.waitFor('window.releaseIndex && typeof state !== "undefined" && !state.ready');
  await b.cdp("Page.removeScriptToEvaluateOnNewDocument", { identifier });
  await b.evaluate('document.querySelector("#search").focus()');
  await b.cdp("Input.insertText", { text: "R196" });
  await b.evaluate("new Promise(resolve => setTimeout(resolve, 250))");
  await b.evaluate("window.releaseIndex()");
  await b.waitFor('state.ready && state.search === "R196" && !$("search-all").hidden');
  assert.equal(await b.evaluate("state.cards.length"), 0);
  await b.evaluate('$("search-all").click()');
  assert.deepEqual(await b.evaluate("state.cards.map(q => q.id)"), ["R196"]);
  assert.equal(await b.evaluate('[...$("chapter-select-menu").children].every((o,i) => o.disabled === $("chapter-select").options[i].disabled)'), true);
  await b.evaluate('$("chapter-select-menu").querySelector("button:disabled").click()');
  assert.equal(await b.evaluate('state.chapter'), "");
  await b.waitFor('document.querySelector(".search-excerpt")?.textContent.includes("V_DD")');
  assert.doesNotMatch(await b.evaluate('$("search-matches").textContent'), /\$|Fig\./);
  await b.evaluate('setSearch("拉扎维 4.17(b)"); $("lang-switch").click()');
  await b.waitFor('document.querySelector("[data-search-id=R196] .search-excerpt")?.textContent.includes("Assuming")');
  assert.equal(await b.evaluate("!searchText && !searchTextZh && !searchLoad && !searchLoadZh"), true);
  assert.deepEqual(await b.evaluate('state.cards.map(q => q.id)'), ["R192", "R194", "R196"]);
  await b.evaluate('$("search").focus()');
  for (const type of ["keyDown", "keyUp"]) {
    await b.cdp("Input.dispatchKeyEvent", { type, key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
  }
  assert.equal(await b.evaluate('!state.search && !$("search").value && state.cards.length === state.all.length'), true);
  await b.evaluate('setSearch("MOSFET")');
  await b.waitFor("state.cards.length > 2");
  await b.evaluate("go(2)");
  const wanted = await b.evaluate("state.cards[state.index].id");
  assert.doesNotMatch(await b.evaluate("location.href"), /mosfet/i);
  await b.evaluate("window.beforeSearchReload = true");
  await b.cdp("Page.reload");
  await b.waitFor('typeof state !== "undefined" && !window.beforeSearchReload && state.ready && state.search === "MOSFET" && state.cards.length > 2');
  assert.equal(await b.evaluate("state.cards[state.index].id"), wanted);
  await b.evaluate(`searchText = { ...searchText, R196: 'safe-marker <img src=x onerror=alert(1)>' };
    setSearch("safe marker")`);
  assert.equal(await b.evaluate('$("search-matches").querySelector("img") === null && $("search-matches").textContent.includes("<img")'), true);
  assert.deepEqual(b.errors, []);
});

for (const motion of ["no-preference", "reduce"]) {
  test(`search survives a lab round trip with prefers-reduced-motion: ${motion}`, async t => {
    const b = await startBrowser();
    t.after(() => b.close());
    await b.viewport(1440, 960);
    await b.cdp("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: motion }],
    });
    await b.open("/browse?scope=all&id=G045&labs=1&reviewed=1&lang=en");
    await b.evaluate('setSearch("Gray 2.16")');
    await b.waitFor('document.querySelector("[data-simulation]")?.href.includes("q=G045")');
    await b.evaluate('document.querySelector("[data-simulation]").click()');
    await b.waitFor('location.pathname === "/sim/" && document.querySelector("#back")?.search.includes("returnKey=")');
    await b.waitFor("!document.activeViewTransition");
    assert.doesNotMatch(await b.evaluate("location.href"), /2\.16/);
    await b.evaluate('document.querySelector("#back").click()');
    await b.waitFor('location.pathname === "/browse" && typeof state !== "undefined" && state.ready && !document.activeViewTransition');
    assert.deepEqual(await b.evaluate('[state.scope, state.reviewedOnly, state.labsOnly, state.search, state.cards[state.index]?.id]'),
      ["all", true, true, "Gray 2.16", "G045"]);
    assert.doesNotMatch(await b.evaluate("location.href"), /returnKey|2\.16/);
    assert.deepEqual(b.errors, []);
  });
}
