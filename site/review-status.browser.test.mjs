import assert from "node:assert/strict";
import { test } from "node:test";
import { startBrowser } from "./test-browser.mjs";

test("revision dialog loads reviews and file changes on demand, with keyboard and GitHub fallback", { timeout: 120000 }, async t => {
  const b = await startBrowser();
  t.after(() => b.close());
  for (const [id, lang, view, width] of [["A141", "zh", "focus", 320], ["A057", "en", "list", 1400]]) {
    await b.viewport(width, 640);
    const start = b.requests.length;
    await b.open(`/browse?scope=allen&id=${id}&lang=${lang}&view=${view}`);
    const link = `document.querySelector("[data-qid='${id}'] .revision-history")`;
    assert.ok(!b.requests.slice(start).some(r => r.path.startsWith("/assets/history/")));
    await b.evaluate(`${link}.focus(); ${link}.click()`);
    await b.waitFor('historyDialog.open && $("history-content").querySelector("li.approved")');
    assert.equal(await b.evaluate('$("history-title").textContent'), (lang === "zh" ? "修订历史" : "Revision history") + " · " + id);
    assert.equal(await b.evaluate('$("history-github").href'), await b.evaluate(link + ".href"));
    assert.equal(await b.evaluate('document.activeElement.id'), "history-close");
    assert.equal(await b.evaluate('historyDialog.scrollWidth <= historyDialog.clientWidth && $("history-content").scrollWidth <= $("history-content").clientWidth'), true);
    const body = await b.evaluate('$("history-content").textContent');
    assert.ok(body.includes(lang === "zh" ? "人工审核通过" : "Approved by a reviewer"));
    assert.ok(body.includes("Agent: "));
    const dates = await b.evaluate('[...$("history-content").querySelectorAll("time")].map(el => Date.parse(el.dateTime))');
    assert.deepEqual(dates, dates.toSorted((a, b) => b - a));
    const commits = await b.evaluate('[...$("history-content").querySelectorAll("a")].map(a => a.href)');
    if (!body.includes(await b.evaluate('t("historyUnavailable")'))) {
      assert.ok(commits.length > 0);
      for (const url of commits) assert.match(url, /^https:\/\/github\.com\/cascode-ai\/analog-bibles\/commit\/[a-f0-9]{40}$/);
    }
    await b.cdp("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape" });
    await b.waitFor(`!historyDialog.open && document.activeElement === ${link}`);
  }
  await b.evaluate(`state.all.find(q => q.id === "A057").history = "missing";
    document.querySelector("[data-qid=A057] .revision-history").click()`);
  await b.waitFor('$("history-content").textContent.includes(t("loadFailed"))');
  assert.equal(await b.evaluate('$("history-content").querySelector("li")'), null);
  assert.match(await b.evaluate('$("history-github").href'), /\/commits\/main\/allen\/A057\/$/);
  await b.evaluate('$("history-close").click()');
  assert.deepEqual(b.errors, []);
});

test("review label in Browse and focused reading, both languages and narrow layouts", { timeout: 120000 }, async (t) => {
  const b = await startBrowser();
  t.after(() => b.close());
  // Pick an unreviewed question with a detailed solution from the data when one
  // exists; once 100% of questions are approved, synthesize an unreviewed state
  // on a non-R001 question so the badge rendering stays continuously verified.
  await b.viewport(1440, 960);
  await b.open("/browse?lang=zh");
  await b.waitFor("state.ready && state.all.length > 0");
  const target = await b.evaluate(`(() => {
    const q = state.all.find(q => q.reviewStatus !== "APPROVED" && q.sol > 0)
      ?? state.all.find(q => q.id !== "R001" && q.sol > 0);
    return q && { id: q.id, book: q.book, synthetic: q.reviewStatus === "APPROVED" };
  })()`);
  assert.ok(target, "expected at least one question with a detailed solution");
  for (const [url, width, label] of [
    [`/browse?scope=${target.book}&id=${target.id}&view=focus&lang=zh`, 1440, "未审核"],
    [`/browse?scope=${target.book}&id=${target.id}&lang=en`, 390, "Unreviewed"],
    [`/browse?scope=${target.book}&id=${target.id}&lang=zh&view=list`, 320, "未审核"],
  ]) {
    await b.viewport(width, 960);
    await b.open(url);
    const header = `document.querySelector("[data-qid=${target.id}] > .head")`;
    await b.waitFor(header);
    if (target.synthetic) {
      await b.evaluate(`(async () => {
        const q = state.all.find(item => item.id === ${JSON.stringify(target.id)});
        q.reviewStatus = "UNREVIEWED";
        delete q.reviews;
        if (state.focus) await renderItem();
        else renderFeed(state.index);
      })()`);
    }
    await b.waitFor(`${header}?.querySelector(".review-status")`);
    const links = await b.evaluate(`(() => {
      const head = ${header};
      const label = head.querySelector(".review-status");
      const history = head.querySelector(".revision-history");
      return { label: label.textContent, tag: label.tagName, tabIndex: label.tabIndex, history: history.href, historyLabel: history.textContent };
    })()`);
    assert.equal(links.label, label);
    assert.equal(links.tag, "SPAN");
    assert.equal(links.tabIndex, -1);
    assert.equal(links.history, `https://github.com/cascode-ai/analog-bibles/commits/main/${target.book}/${target.id}/`);
    assert.equal(links.historyLabel, label === "未审核" ? "修订历史" : "Revision history");
    assert.equal(await b.evaluate('document.querySelector(".review-status").parentElement.matches(".head")'), true);
    assert.equal(await b.evaluate('document.querySelector(".solution-tabs .review-status")'), null);
    for (const key of ["answer", "detailed", "grading"]) {
      await b.evaluate(`document.querySelector('[data-solution-tab="${key}"]').click()`);
      assert.equal(await b.evaluate('document.querySelector(".head .review-status").getClientRects().length > 0'), true);
    }
    assert.equal(await b.evaluate('document.querySelectorAll(".ai-note").length'), 0);
    assert.equal(await b.evaluate('document.documentElement.scrollWidth <= innerWidth'), true);
  }
  await b.viewport(390, 844);
  await b.open("/browse?scope=razavi&id=R001&view=focus&lang=en");
  assert.equal(await b.evaluate('document.querySelector(".head .review-status")'), null);
  assert.equal(await b.evaluate('document.querySelector(".head .revision-history").href'),
    "https://github.com/cascode-ai/analog-bibles/commits/main/razavi/R001/");

  await b.open("/browse?scope=gray&id=grsim-04-19&view=focus&lang=en");
  assert.equal(await b.evaluate('document.querySelector(".head .revision-history").href'),
    "https://github.com/cascode-ai/analog-bibles/commits/main/gray/grsim-04-19/");

  // The whole-question header is independent of detailed solution availability.
  for (const status of [undefined, "UNREVIEWED", "IN_REVIEW", "NEEDS_REVISION", "APPROVED"]) {
    for (const sol of [0, 1]) {
      const count = await b.evaluate(`(() => {
        const q = {...state.all[0], sol: ${sol}, reviewStatus: ${JSON.stringify(status) ?? "undefined"}};
        const el = document.createElement('div'); el.innerHTML = cardHead(q) + cardBody(q);
        return el.querySelectorAll('.head .review-status').length;
      })()`);
      assert.equal(count, status === "APPROVED" ? 0 : 1);
    }
  }
  assert.deepEqual(b.errors, []);
});

test("categorized feedback pre-fills a GitHub Issue for approved and unreviewed questions", { timeout: 120000 }, async t => {
  const b = await startBrowser();
  t.after(() => b.close());
  await b.viewport(390, 844);
  await b.open("/browse?scope=razavi&id=R001&view=list&lang=zh");
  const card = 'document.querySelector("[data-qid=R002]")';
  await b.waitFor(`${card}?.querySelector('.feedback-open:enabled')`);
  await b.evaluate(`${card}.querySelector('[data-solution-tab="grading"]').click(); ${card}.querySelector('.feedback-open').click()`);
  assert.equal(await b.evaluate('document.activeElement.id'), "feedback-note");
  assert.equal(await b.evaluate('$("feedback-continue").disabled'), true);
  assert.match(await b.evaluate('$("feedback-context").textContent'), /R002.*zh$/);
  assert.equal(await b.evaluate('document.querySelectorAll("input[name=feedback-category]").length'), 6);
  assert.equal(await b.evaluate('document.querySelector("input[name=feedback-category]:checked")'), null);
  assert.equal(await b.evaluate('$("feedback-form").checkValidity()'), false);
  const note = "第二行的 A&B + C？\n#2";
  await b.evaluate(`document.querySelector('input[name="feedback-category"][value="math"]').click(); feedbackNote.value = ${JSON.stringify(note)}; feedbackNote.dispatchEvent(new Event("input")); $("feedback-close").click(); ${card}.querySelector('.feedback-open').click();`);
  assert.equal(await b.evaluate("feedbackNote.value"), note);
  assert.equal(await b.evaluate('document.querySelector("input[name=feedback-category]:checked").value'), "math");
  assert.equal(await b.evaluate('$("feedback-area").value'), "grading");
  assert.equal(await b.evaluate('$("feedback-form").action'), "https://github.com/cascode-ai/analog-bibles/issues/new");
  assert.equal(await b.evaluate('$("feedback-form").target'), "_blank");
  // Exercise native GET encoding against a local frame, without contacting GitHub.
  const fields = await b.evaluate(`new Promise(resolve => {
    const frame = document.createElement("iframe");
    frame.name = "issue-preview";
    frame.hidden = true;
    document.body.append(frame);
    frame.onload = () => {
      const url = new URL(frame.contentWindow.location.href);
      if (url.searchParams.has("body")) resolve(Object.fromEntries(url.searchParams));
    };
    const form = $("feedback-form");
    form.rel = "";
    form.target = frame.name;
    form.action = "/privacy.html";
    $("feedback-continue").click();
  })`);
  assert.equal(await b.evaluate('$("feedback-dialog").open'), false);
  assert.match(fields.title, /R002/);
  const q = await b.evaluate('state.all.find(q => q.id === "R002")');
  assert.ok(fields.body.includes(q.ex));
  assert.ok(fields.body.includes(q.v));
  assert.ok(fields.body.includes("scope=razavi&id=R002&lang=zh"));
  const commit = process.env.GITHUB_REPOSITORY === "cascode-ai/analog-bibles" &&
    /^[0-9a-f]{40}$/.test(process.env.GITHUB_SHA ?? "") ? process.env.GITHUB_SHA : undefined;
  if (commit) {
    assert.ok(fields.body.includes(`https://github.com/cascode-ai/analog-bibles/tree/${commit}/razavi/R002`));
    assert.ok(fields.body.includes(`releaseCommit=${commit}`));
  } else {
    assert.ok(!fields.body.includes("/tree/"));
    assert.ok(!fields.body.includes("releaseCommit="));
  }
  assert.ok(fields.body.includes("category=math"));
  assert.ok(fields.body.includes("公式、计算或单位错误"));
  assert.ok(fields.body.replaceAll("\r\n", "\n").includes(note));
  // R377 displays English grading notes alongside its Chinese statement.
  await b.open("/browse?scope=razavi&id=R377&view=focus&lang=zh");
  const languageChange = await b.evaluate(`(() => {
    document.querySelector('[data-solution-tab="grading"]').click();
    document.querySelector('.feedback-open').click();
    const grading = $("feedback-context").textContent;
    $("feedback-area").value = "question";
    $("feedback-area").dispatchEvent(new Event("change"));
    const question = $("feedback-context").textContent;
    const body = new FormData($("feedback-form")).get("body");
    return { grading, question, body };
  })()`);
  assert.match(languageChange.grading, /评分说明 · en$/);
  assert.match(languageChange.question, /题目或题图 · zh$/);
  assert.ok(languageChange.body.includes("scope=razavi&id=R377&lang=zh"));
  assert.match(languageChange.body, /section=question\r?\nlang=zh\r?\n/);
  await b.viewport(1440, 960);
  await b.open("/browse?id=R050&lang=en");
  assert.ok(await b.evaluate('document.querySelector("[data-qid=R050] .feedback-open")'));
  await b.open("/browse?id=R001&lang=en");
  assert.equal(await b.evaluate('document.querySelector(".feedback-open").textContent'), "Report a problem");
  assert.deepEqual(b.errors, []);
});

test("approved questions list the last reviewers, the assisting AI and the time", { timeout: 60000 }, async t => {
  const b = await startBrowser();
  t.after(() => b.close());
  const at = "2026-12-22T23:08Z", first = "2026-12-01T10:00Z";
  const shown = iso => { const d = new Date(iso), two = n => String(n).padStart(2, "0"); return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())} ${two(d.getHours())}:${two(d.getMinutes())}`; };
  const [now, before] = [shown(at), shown(first)];
  for (const [url, width, both, nameless] of [
    ["/browse?id=R001&lang=zh", 320, [`[${now}] 审核人: Zhishuai Zhang, Claude Opus 5.6 [Claude Code]`, `[${before}] 审核人: Mengmeng Luo`], `[${now}] 已审核`],
    ["/browse?id=R001&lang=en", 1440, [`[${now}] Reviewer: Zhishuai Zhang with Claude Opus 5.6 [Claude Code]`, `[${before}] Reviewer: Mengmeng Luo`], `[${now}] Reviewed`],
  ]) {
    await b.viewport(width, 844);
    await b.open(url);
    const cards = await b.evaluate(`(() => {
      const one = {by:"Zhishuai Zhang", ai:"Claude Opus 5.6 [Claude Code]", at:"${at}"}, two = {by:"Mengmeng Luo", at:"${first}"};
      return [[one], [one, two], [{at:"${at}"}], [{by:"<b>x</b>", at:"${at}"}]].map(reviews => {
        const q = {...state.all[0], reviewStatus:"APPROVED", reviews};
        const el = document.createElement("div"); el.innerHTML = cardHead(q) + cardBody(q);
        const foot = el.querySelector(".cols + .card-foot");
        return {rows: [...foot.querySelectorAll(".reviewed-by")].map(row => row.textContent), markup: Boolean(foot.querySelector("b"))};
      });
    })()`);
    assert.deepEqual(cards.slice(0, 3).map(card => card.rows), [[both[0]], both, [nameless]]);
    assert.equal(cards[3].markup, false);
    assert.equal(await b.evaluate('(() => { const q = {...state.all[0], reviewStatus:"UNREVIEWED"}; return cardBody(q).includes("card-foot"); })()'), false);
    await b.evaluate(`(async () => { Object.assign(state.cards[state.index], {reviewStatus:"APPROVED", reviews:[{by:"Zhishuai Zhang", ai:"Claude Opus 5.6 [Claude Code]", at:"${at}"}, {by:"Mengmeng Luo", at:"${first}"}]}); await renderItem(); })()`);
    assert.equal(await b.evaluate('document.documentElement.scrollWidth <= innerWidth'), true);
  }
  const approved = await b.evaluate('state.all.filter(q => q.reviewStatus === "APPROVED").map(q => q.id === "R001" ? [{by:"checked above", at:"-"}] : q.reviews)');
  assert.ok(approved.length > 0);
  assert.ok(approved.every(log => log?.length && log.length <= 3 && new Set(log.map(review => review.by)).size === log.length && log.every(review => review.by && review.at && !JSON.stringify(review).includes("@"))), "every approval has a name and a time");
  assert.deepEqual(b.errors, []);
});

test("a missing question bundle keeps fallback readable without claiming its review or release", { timeout: 60000 }, async t => {
  const b = await startBrowser();
  t.after(() => b.close());
  await b.open("/browse?id=R006&lang=en");
  const version = await b.evaluate('document.querySelector("#item").dataset.contentVersion');
  assert.match(version, /^[a-f0-9]{10}$/);
  assert.equal(await b.evaluate('document.querySelector(".head .review-status")'), null);
  const prefix = '/b/R006.' + version + '/';
  const images = await b.evaluate('[...document.querySelectorAll(".question-panel img, .q-answer img")].map(img => img.getAttribute("src"))');
  assert.ok(images.some(url => url.startsWith(prefix) && url.endsWith(".png")));
  assert.ok(images.some(url => url.startsWith(prefix) && url.endsWith(".svg")));

  await b.cdp("Page.addScriptToEvaluateOnNewDocument", { source: `
    const testFetch = window.fetch;
    window.fetch = (resource, ...args) => {
      if (String(resource).startsWith("/b/R006.") && String(resource).endsWith(".json")) {
        return Promise.resolve(new Response(null, { status: 404 }));
      }
      return testFetch(resource, ...args);
    };
  ` });
  for (const [view, lang, label] of [
    ["focus", "en", "Version unverified"],
    ["list", "zh", "版本未核实"],
  ]) {
    await b.open("/browse?id=R006&scope=razavi&view=" + view + "&lang=" + lang);
    const card = 'document.querySelector("[data-qid=R006]")';
    assert.equal(await b.evaluate(card + '.querySelector(".head .review-status").textContent'), label);
    assert.equal(await b.evaluate(card + '.querySelector(".card-foot")'), null);
    assert.equal(await b.evaluate(card + '.querySelector(".q-answer").lang'), lang);
    assert.equal(await b.evaluate(card + '.dataset.contentVersion ?? null'), null);
    assert.equal(await b.evaluate(card + '.querySelector(".question-panel img").getAttribute("src").startsWith("/q/R006/")'), true);
    const body = await b.evaluate(`(() => {
      indexReleaseCommit = "f".repeat(40);
      ${card}.querySelector(".feedback-open").click();
      return new FormData($("feedback-form")).get("body");
    })()`);
    assert.match(body, /reviewStatus=UNREVIEWED/);
    assert.doesNotMatch(body, /(?:version=|releaseCommit=|\/tree\/|reviewStatus=APPROVED)/);
    assert.ok(!body.includes(version));
  }
  assert.ok(b.requests.some(({path}) => path === "/q/R006/golden_solution.md"));
  assert.ok(b.requests.some(({path}) => path === "/q/R006/golden_solution.zh.md"));
  assert.deepEqual(b.errors, []);
});
