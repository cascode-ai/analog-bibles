import assert from "node:assert/strict";
import { test } from "node:test";
import { startBrowser } from "./test-browser.mjs";

test("review label in Browse, Review and focused reading, both languages and narrow layouts", { timeout: 120000 }, async (t) => {
  const b = await startBrowser();
  t.after(() => b.close());
  for (const [url, width, label] of [
    ["/browse?scope=razavi&id=R377&view=focus&lang=zh", 1440, "未审核"],
    ["/review?scope=razavi&id=R377&lang=en", 390, "Unreviewed"],
    ["/browse?scope=razavi&id=R377&lang=zh&view=list", 320, "未审核"],
  ]) {
    await b.viewport(width, 960);
    await b.open(url);
    const header = 'document.querySelector("[data-qid=R377] > .head")';
    await b.waitFor(header);
    const links = await b.evaluate(`(() => {
      const head = ${header};
      const label = head.querySelector(".review-status");
      const history = head.querySelector(".revision-history");
      return { label: label.textContent, explanation: label.href, history: history.href, historyLabel: history.textContent };
    })()`);
    assert.equal(links.label, label);
    assert.equal(decodeURIComponent(links.explanation), "https://github.com/cascode-ai/analog-bibles/blob/main/REVIEW_STATUS.md#" + (label === "未审核" ? "审核说明" : "how-review-works"));
    assert.equal(links.history, "https://github.com/cascode-ai/analog-bibles/commits/main/razavi/R377/");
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
