import assert from "node:assert/strict";
import { test } from "node:test";
import { setTimeout as delay } from "node:timers/promises";
import { startBrowser } from "./test-browser.mjs";

test("reader motion follows its timings and never gets in the way", { timeout: 120000 }, async t => {
  const b = await startBrowser({ motion: true });
  t.after(() => b.close());
  // Exercise both modes even when the host OS defaults to reduced motion.
  await b.cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });
  const mouse = (x, y) => b.cdp("Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
  const box = selector => b.evaluate(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, cx: r.x + r.width / 2, cy: r.y + r.height / 2 }; })()`);
  const qid = () => b.evaluate('document.getElementById("item").dataset.qid');
  await b.viewport(1300, 850);
  await b.open("/browse?scope=razavi&id=R040&lang=en");

  await t.test("a turn slides the card away and quick turns are not lost", async () => {
    await b.evaluate('document.getElementById("next").click()');
    await b.waitFor('document.getElementById("item").dataset.qid === "R041"');
    assert.equal(await b.evaluate("document.documentElement.dataset.turn"), "next");
    await b.waitFor("!document.documentElement.dataset.turn");
    await b.evaluate('(async () => { for (let i = 0; i < 3; i++) { document.getElementById("next").click(); await new Promise(r => setTimeout(r, 40)); } })()');
    await b.waitFor('document.getElementById("item").dataset.qid === "R044" && !document.documentElement.dataset.turn');
    await b.evaluate('document.getElementById("prev").click()');
    await b.waitFor('document.documentElement.dataset.turn === "previous"');
    await b.waitFor('document.getElementById("item").dataset.qid === "R043" && !document.documentElement.dataset.turn');
  });

  await t.test("the answer folds into the steps over live content", async () => {
    const state = await b.evaluate(`(() => {
      document.querySelector('[data-solution-tab="detailed"]').click();
      const fold = document.querySelector(".solution-panel > .fold");
      return { duration: fold.querySelector(".fold-flap").getAnimations()[0].effect.getTiming().duration,
        hidden: fold.getAttribute("aria-hidden"), inert: fold.inert, ids: fold.querySelectorAll("[id]").length, sheets: fold.querySelectorAll(".fold-sheet").length,
        live: !document.querySelector('[data-solution-content="detailed"]').hidden, selected: document.querySelector('[data-solution-tab="detailed"]').getAttribute("aria-selected") };
    })()`);
    assert.deepEqual(state, { duration: 460, hidden: "true", inert: true, ids: 0, sheets: 3, live: true, selected: "true" });
    // Slow renderers may start the first animation frame well after the click.
    // Check the configured duration and wait for the actual cleanup.
    const waitForFold = () => b.waitFor('document.querySelectorAll(".fold").length === 0');
    await waitForFold();
    // Text on the folding sheet starts exactly where it was on the page.
    await b.evaluate(`document.querySelector('[data-solution-tab="answer"]').click()`);
    await waitForFold();
    const drift = await b.evaluate(`(() => {
      const tops = root => [...root.querySelectorAll("li, p")].map(el => el.getBoundingClientRect().top);
      const before = tops(document.querySelector('[data-solution-content="answer"]'));
      document.querySelector('[data-solution-tab="detailed"]').click();
      const copies = tops(document.querySelector(".fold-paper"));
      return copies.map((top, i) => Math.abs(top - before[i]));
    })()`);
    assert.ok(drift.length > 1 && drift.every(px => px < 1), `drift ${drift}`);
    await waitForFold();
  });

  await t.test("menus open 120 ms after hover and close 300 ms after leaving", async () => {
    await mouse(640, 500); await delay(100);
    const open = () => b.evaluate('document.querySelector("#item .export-menu").open');
    const summary = await box("#item .export-menu > summary");
    await b.evaluate(`(() => { const menu = document.querySelector("#item .export-menu"); window.menuTimes = {};
      menu.addEventListener("pointerover", () => menuTimes.over ??= performance.now()); menu.addEventListener("pointerleave", () => menuTimes.left = performance.now());
      menu.addEventListener("toggle", () => menuTimes[menu.open ? "opened" : "closed"] = performance.now()); })()`);
    await mouse(summary.cx, summary.cy);
    await b.waitFor("menuTimes.opened");
    const gap = await b.evaluate('(() => { const s = document.querySelector("#item .export-menu"), m = s.querySelector(".export-menu-items"); return m.getBoundingClientRect().top - (m.getAnimations()[0] ? 0 : 0) - s.getBoundingClientRect().bottom; })()');
    assert.ok(gap <= 0.5, `gap ${gap}`);
    assert.deepEqual(await b.evaluate('(() => { const a = getComputedStyle(document.querySelector("#item .export-menu-items")); return [a.animationName, a.animationDuration]; })()'), ["menu-drop", "0.2s"]);
    // The click that follows a hover keeps it open, and so does moving into the menu.
    await b.evaluate('document.querySelector("#item .export-menu > summary").click()');
    assert.equal(await open(), true);
    await delay(250);
    const item = await box("#item .export-menu-items button");
    await mouse(item.cx, item.cy); await delay(400);
    assert.equal(await open(), true);
    await mouse(640, 500);
    await b.waitFor("menuTimes.closed");
    const times = await b.evaluate("({ open: menuTimes.opened - menuTimes.over, close: menuTimes.closed - menuTimes.left })");
    assert.ok(times.open >= 115 && times.open < 220, `opened after ${times.open}`);
    assert.ok(times.close >= 295 && times.close < 420, `closed after ${times.close}`);
  });

  await t.test("buttons lift on hover and are pulled by a mouse within 80 px", async () => {
    await mouse(640, 600); await delay(700);
    const shift = () => b.evaluate('(() => { const s = document.getElementById("next").style; return [parseFloat(s.getPropertyValue("--pull-x")) || 0, parseFloat(s.getPropertyValue("--pull-y")) || 0]; })()');
    const rest = await box("#next");
    await mouse(rest.x + rest.w + 95, rest.cy); await delay(80);
    assert.deepEqual(await shift(), [0, 0], "outside the field");
    await mouse(rest.cx + 30, rest.cy); await delay(80);
    assert.ok(Math.abs((await shift())[0] - 9) < .2, "30 % of 30 px");
    await mouse(rest.x + rest.w + 70, rest.cy); await delay(80);
    assert.ok(Math.abs((await shift())[0] - 12) < .2, "at most 12 px");
    // Other buttons lift but stay where they are.
    const plain = await box("#study-mode");
    await mouse(plain.cx + 20, plain.cy); await delay(80);
    assert.equal(await b.evaluate('document.querySelectorAll("[data-pulled]").length'), 0, "only the main buttons are magnetic");
    // Under CI load a single CDP mouse event can be delivered before the
    // browser has updated its CSS hover state. Retry the same position until
    // the state is observable, then give the transition time to settle.
    for (let attempt = 0; attempt < 8; attempt++) {
      await mouse(rest.cx, rest.cy);
      if (await b.evaluate('document.getElementById("next").matches(":hover")')) break;
      await delay(40);
    }
    await b.waitFor('document.getElementById("next").matches(":hover")');
    await delay(260);
    const hover = await b.evaluate('(() => { const s = getComputedStyle(document.getElementById("next")); return { translate: s.translate, cursor: s.cursor, shadow: s.boxShadow !== "none", duration: s.transitionDuration.split(",")[0], easing: s.transitionTimingFunction.split(",")[0] }; })()');
    assert.deepEqual(hover, { translate: "0px -2px", cursor: "pointer", shadow: true, duration: "0.15s", easing: "ease-out" });
    await mouse(640, 600); await delay(700);
    assert.ok(Math.abs((await box("#next")).x - rest.x) < .5 && Math.abs((await box("#next")).y - rest.y) < .5, "back at rest");
  });

  await t.test("the bar shrinks after 80 px without moving the page", async () => {
    await b.viewport(800, 760);
    await b.open("/browse?scope=razavi&id=R040&lang=zh");
    const bar = y => b.evaluate(`(async () => { scrollTo(0, ${y}); await new Promise(r => setTimeout(r, 330)); const s = getComputedStyle(document.querySelector(".top"));
      return { height: document.querySelector(".top").getBoundingClientRect().height, card: Math.round(document.getElementById("item").getBoundingClientRect().top + scrollY), blur: s.backdropFilter, duration: s.transitionDuration.split(",")[0] }; })()`);
    const rest = await bar(0), before = await bar(78), after = await bar(300);
    assert.equal(rest.height, 56);
    assert.equal(before.height, 56);
    assert.equal(after.height, 48);
    assert.equal(after.card, rest.card);
    assert.equal(after.blur, "blur(12px)");
    assert.equal(after.duration, "0.2s");
    assert.equal((await bar(0)).height, 56);
  });

  await t.test("a sideways finger turns the card; a short or vertical one does not", async () => {
    await b.viewport(390, 800);
    await b.cdp("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 1 });
    await b.open("/browse?scope=razavi&id=R040&lang=zh");
    const swipe = async (dx, dy) => {
      const point = k => [{ x: 200 + dx * k, y: 330 + dy * k }];
      await b.cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: point(0) });
      for (let i = 1; i <= 6; i++) { await b.cdp("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: point(i / 6) }); await delay(40); }
      await b.cdp("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      await delay(700);
    };
    await swipe(-150, 6); assert.equal(await qid(), "R041");
    await swipe(150, 6); assert.equal(await qid(), "R040");
    await swipe(-40, 2); assert.equal(await qid(), "R040");
    await swipe(-20, -160); assert.equal(await qid(), "R040");
    assert.equal(await b.evaluate('document.getElementById("item").style.transform'), "");
    await b.cdp("Emulation.setTouchEmulationEnabled", { enabled: false });
  });

  await t.test("reduced motion switches directly", async () => {
    await b.cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    await b.viewport(1300, 850);
    await b.open("/browse?scope=razavi&id=R040&lang=en");
    assert.deepEqual(await b.evaluate(`(() => { document.querySelector('[data-solution-tab="detailed"]').click(); const folds = document.querySelectorAll(".fold").length;
      document.getElementById("next").click(); return [folds, document.documentElement.dataset.turn ?? null, document.getElementById("item").dataset.qid]; })()`), [0, null, "R041"]);
  });
  assert.deepEqual(b.errors, []);
});
