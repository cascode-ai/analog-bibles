import assert from 'node:assert/strict';
import { test } from 'node:test';
import { startBrowser } from './test-browser.mjs';

test('Study mode keeps solutions hidden until each question is revealed', { timeout: 120000 }, async t => {
  const b = await startBrowser();
  t.after(() => b.close());
  const click = selector => b.evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);
  const visible = selector => b.evaluate(`Boolean(document.querySelector(${JSON.stringify(selector)})?.getClientRects().length)`);
  const waitForQuestion = id => b.waitFor(`activeReader?.ready && activeReader.card.dataset.qid === '${id}'`);
  const reveal = '[data-reveal-solution]';
  const hide = '[data-hide-solution]';
  const answers = '.solution-tabs, .solution-content, .export-menu';
  const hidden = (card = '#item') => b.evaluate(`(() => {
    const card = document.querySelector(${JSON.stringify(card)});
    return card.hasAttribute('data-solution-hidden') &&
      [...card.querySelectorAll('${answers}')].every(el => !el.getClientRects().length);
  })()`);

  await t.test('single-question reading, steps, images, print and exports', async () => {
    await b.viewport(1440, 960);
    await b.open('/browse?id=R006&lang=en');
    await waitForQuestion('R006');
    assert.equal(await b.evaluate('document.getElementById("study-mode").getAttribute("aria-pressed")'), 'false');
    assert.equal(await visible('.q-answer'), true);
    const original = await b.evaluate('document.querySelector(".question-panel").innerHTML');
    await click('#study-mode');
    assert.equal(await hidden(), true);
    assert.equal(await b.evaluate('document.querySelector(".question-panel").innerHTML'), original);
    await b.evaluate(`document.querySelector('${reveal}').focus()`);
    assert.equal(await b.evaluate(`document.activeElement.matches('${reveal}')`), true);
    await b.cdp('Page.bringToFront');
    // Native key codes differ by platform, and sending one hides the page on macOS.
    for (const type of ['rawKeyDown', 'keyUp']) {
      await b.cdp('Input.dispatchKeyEvent', { type, key: ' ', code: 'Space', windowsVirtualKeyCode: 32 });
    }
    await b.waitFor('!document.querySelector("#item").hasAttribute("data-solution-hidden")');
    assert.equal(await b.evaluate(`document.activeElement.matches('${hide}')`), true);
    for (const tab of ['answer', 'detailed', 'grading']) {
      assert.equal(await visible(`[data-solution-tab=${tab}]`), true);
    }
    assert.equal(await visible('.q-answer .katex'), true);
    await click('[data-solution-tab=detailed]');
    await b.evaluate(`const s = document.querySelector('.step-jump');
      s.value = '1'; s.dispatchEvent(new Event('change'));`);
    assert.equal(await b.evaluate('document.querySelector("[data-step-number=\\"2\\"]").open'), true);
    await click('[data-steps-open=true]');
    assert.equal(await b.evaluate("[...document.querySelectorAll('.q-steps details.step')].every(s => s.open)"), true);
    await b.evaluate('document.querySelector(".q-steps img").scrollIntoView({ block: "center" })');
    await b.waitFor('document.querySelector(".q-steps img")?.naturalWidth > 0');
    await click('.q-steps .pic');
    assert.equal(await visible('#zoom'), true);
    await click(hide);
    assert.equal(await hidden(), true);
    assert.equal(await visible('#zoom'), false);
    assert.equal(await b.evaluate(`document.activeElement.matches('${reveal}')`), true);
    await click('.question-panel .pic');
    assert.equal(await visible('#zoom'), true);
    await click('#zoom');

    await b.evaluate(`window.studyExports = [];
      window.print = () => studyExports.push('print');
      Object.defineProperty(navigator, 'clipboard', {value:{writeText: async () => studyExports.push('copy')}});
      downloadFile = () => studyExports.push('download');`);
    for (const type of ['print', 'markdown', 'zip']) await click(`[data-export=${type}]`);
    assert.deepEqual(await b.evaluate('studyExports'), []);
    await b.cdp('Emulation.setEmulatedMedia', { media: 'print' });
    assert.equal(await hidden(), true);
    assert.equal(await visible(reveal), false);
    assert.equal(await visible('.q-question'), true);
    await b.cdp('Emulation.setEmulatedMedia', { media: '' });

    await click(reveal);
    await click('[data-export=markdown]');
    await b.waitFor('studyExports.includes("copy")');
    await b.evaluate(`const fetchOriginal = window.fetch;
      const gate = new Promise(resolve => { window.releaseImageFetches = resolve; });
      window.fetch = async (...args) => {
        if (String(args[0]).startsWith('/b/R006.') && String(args[0]).includes('/figure-')) {
          window.imageFetchStarted = true;
          await gate;
        }
        return fetchOriginal(...args);
      };
      document.querySelector('[data-export=zip]').click();`);
    await b.waitFor('window.imageFetchStarted');
    await click(hide);
    await b.evaluate('releaseImageFetches()');
    await b.waitFor('!document.querySelector("[data-export=zip]").disabled');
    assert.deepEqual(await b.evaluate('studyExports'), ['copy']);
    await click(reveal);
    await click('[data-export=zip]');
    await b.waitFor('studyExports.includes("download")');
    await click('[data-export=print]');
    assert.deepEqual(await b.evaluate('studyExports'), ['copy', 'download', 'print']);
    await b.evaluate('window.dispatchEvent(new Event("afterprint"))');
    await click(hide);
  });

  await t.test('navigation, Focus mode, language changes and reload', async () => {
    await click(reveal);
    await click('#next');
    await waitForQuestion('R007');
    assert.equal(await hidden(), true);
    await click('#prev');
    await waitForQuestion('R006');
    assert.equal(await hidden(), true);
    await click('#reader-focus');
    assert.equal(await b.evaluate('document.body.classList.contains("distraction-free")'), true);
    assert.equal(await hidden(), true);
    assert.equal(await visible(reveal), true);
    await click(reveal);
    assert.equal(await visible(hide), true);
    await click(hide);
    await b.cdp('Input.dispatchKeyEvent', { type: 'keyDown', key: 'f', code: 'KeyF' });
    await click('#lang-switch');
    await waitForQuestion('R006');
    assert.equal(await hidden(), true);
    assert.equal(await b.evaluate(`document.querySelector('${reveal}').textContent`), '揭晓答案');
    await b.waitFor('document.querySelector(".q-question").lang === "zh" && activeReader?.ready');
    assert.equal(await hidden(), true);
    await click(reveal);
    await click('[data-solution-tab=detailed]');
    await b.cdp('Page.reload');
    await waitForQuestion('R006');
    assert.equal(await hidden(), true);
    assert.equal(await b.evaluate('localStorage.getItem("ab.studyMode")'), '1');
    await click('#study-mode');
    assert.equal(await visible('.q-answer'), true);
    assert.equal(await visible('.export-menu'), true);
    assert.equal(await visible(hide), false);
  });

  await t.test('Gray and Allen list cards reveal independently on narrow screens', async () => {
    await b.viewport(390, 844);
    for (const [book, first, second, language, color] of [
      ['gray', 'G001', 'G002', 'en', 'rgb(31, 127, 108)'],
      ['allen', 'A001', 'A002', 'zh', 'rgb(168, 90, 58)'],
    ]) {
      await b.open(`/browse?scope=${book}&id=${first}&view=list&lang=${language}`);
      await click('#study-mode');
      await b.waitFor(`document.querySelector('#card-${second}')?.exportContent?.answer.length > 20`);
      assert.equal(await b.evaluate('getComputedStyle(document.getElementById("study-mode")).color'), color);
      assert.equal(await hidden(`#card-${first}`), true);
      assert.equal(await hidden(`#card-${second}`), true);
      await click(`#card-${first} ${reveal}`);
      assert.equal(await visible(`#card-${first} .q-answer`), true);
      assert.equal(await hidden(`#card-${second}`), true);
      await click(`#card-${second} ${reveal}`);
      await click(`#card-${first} ${hide}`);
      assert.equal(await hidden(`#card-${first}`), true);
      assert.equal(await visible(`#card-${second} .q-answer`), true);
      assert.equal(await b.evaluate('document.documentElement.scrollWidth <= innerWidth'), true);
      if (book === 'gray') await click('#study-mode');
    }
  });
  assert.deepEqual(b.errors, []);
});

test('Study and unopened solution tabs defer math and images until reveal or print', async t => {
  const b = await startBrowser();
  t.after(() => b.close());
  await b.open('/browse?scope=razavi&id=R001&lang=zh&study=1');
  await b.waitFor('activeReader?.ready');
  assert.equal(await b.evaluate('document.querySelectorAll(".solution-panel .katex, .solution-panel img, .solution-content[data-rendered]").length'), 0);
  assert.ok(!b.requests.some(r => r.path.includes("solution-curves")));
  await b.evaluate('document.querySelector("[data-reveal-solution]").click()');
  assert.equal(await b.evaluate('!!document.querySelector(".q-answer .katex") && !!document.querySelector(".q-answer img")'), true);
  assert.equal(await b.evaluate('document.querySelector(".q-steps").childElementCount + document.querySelector(".grading .md").childElementCount'), 0);
  const printed = await b.evaluate(`(() => {
    let result;
    window.print = () => {
      result = [...document.querySelectorAll(".solution-content")].map(el => !el.hidden && !!el.querySelector(".md").textContent.trim());
      window.dispatchEvent(new Event("afterprint"));
    };
    document.querySelector('[data-export="print"]').click();
    return result;
  })()`);
  assert.deepEqual(printed, [true, true, true]);
  assert.equal(await b.evaluate('document.querySelector(".steps-sol").hidden && document.querySelector(".grading").hidden'), true);
  assert.deepEqual(b.errors, []);
});

test('the list recycles distant cards and restores tabs and folds on return', { timeout: 90000 }, async t => {
  const b = await startBrowser();
  t.after(() => b.close());
  for (const [width, lang] of [[390, 'zh'], [1440, 'en']]) {
    await b.viewport(width, 844);
    await b.open('/browse?scope=razavi&id=R001&view=list&lang=' + lang);
    await b.waitFor('!!$("card-R002")?.exportContent');
    assert.equal(await b.evaluate('document.querySelectorAll(".q-steps .katex").length'), 0);
    assert.ok(await b.evaluate('feed.end <= 4'));
    await b.evaluate(`
      $("card-R001").querySelector("[data-solution-tab=detailed]").click();
      $("card-R001").querySelector("details.step").open = false;
      window.firstFrame = $("card-R001").querySelector(".image-viewport");
    `);
    for (let i = 2; i <= 10; i++) {
      const id = 'R' + String(i).padStart(3, '0');
      await b.waitFor(`!!$("card-${id}")?.exportContent`);
      await b.evaluate(`window.scrollBy(0, $("card-${id}").getBoundingClientRect().top - headerBottom() - 10)`);
      await b.waitFor(`state.cards[state.index].id === "${id}"`);
    }
    assert.equal(await b.evaluate('!!$("card-R001")'), false);
    assert.ok(await b.evaluate('document.querySelectorAll("#cards article").length <= 5'));
    assert.equal(await b.evaluate('solutionNavigation.size'), 0);
    assert.ok(await b.evaluate('firstFrame && !imageViews.has(firstFrame)'));
    await b.evaluate('window.scrollTo(0,0)');
    await b.waitFor('!!$("card-R001")?.querySelector(".q-steps details.step")');
    assert.ok(await b.evaluate('!$("card-R001").querySelector(".q-steps details.step").open && !$("card-R001").querySelector(".steps-sol").hidden'));
    assert.equal(await b.evaluate('new URL(location).searchParams.get("id")'), 'R001');
    assert.equal(await b.evaluate('document.documentElement.scrollWidth <= innerWidth'), true);
  }
  assert.deepEqual(b.errors, []);
});

test('single-question navigation warms only filtered neighbors and reuses sanitized content', async t => {
  const b = await startBrowser();
  t.after(() => b.close());
  await b.cdp('Page.addScriptToEvaluateOnNewDocument', { source: `
    Object.defineProperty(navigator, 'connection', { value: { saveData: true } });
  ` });
  await b.open('/browse?scope=razavi&id=R194&lang=en');
  await b.waitFor('activeReader?.ready');
  const requests = () => b.requests.filter(r => r.path.startsWith('/b/') && r.path.endsWith('.json'))
    .map(r => r.path.split('/').pop().split('.')[0]).sort();
  assert.deepEqual(requests(), ['R194'], 'data saver skips speculative requests');
  await b.evaluate(`
    navigator.connection.saveData = false;
    const budgets = [40, 12];
    window.requestIdleCallback = fn => setTimeout(() => {
      const budget = budgets.shift() ?? 0;
      fn({ timeRemaining: () => budget });
    }, 0);
    const originalRender = renderMarkdown;
    const rendered = [];
    renderMarkdown = text => { rendered.push(text); return originalRender(text); };
    setSearch('Razavi 4.17(b)');
  `);
  await b.waitFor('activeReader?.ready && budgets.length === 0');
  assert.deepEqual(requests(), ['R192', 'R194', 'R196']);
  await b.evaluate('const warmed = rendered.slice(); $("next").click()');
  await b.waitFor('activeReader?.ready && activeReader.card.dataset.qid === "R196"');
  assert.equal(await b.evaluate('warmed.includes($("item").exportContent.question)'), true);
  assert.equal(await b.evaluate('warmed.includes($("item").exportContent.answer)'), false, 'skip a long answer in a short idle period');
  assert.equal(await b.evaluate('rendered.filter(s => s === $("item").exportContent.question).length'), 1);
  assert.equal(await b.evaluate('document.querySelector("#search-matches [aria-current]").dataset.searchId'), 'R196');
  await b.evaluate('$("prev").click()');
  await b.waitFor('activeReader?.ready && activeReader.card.dataset.qid === "R194"');
  assert.equal(await b.evaluate('rendered.includes($("item").exportContent.question)'), false);
  assert.deepEqual(requests(), ['R192', 'R194', 'R196']);
  assert.deepEqual(b.errors, []);
});

test('responsive reading context, navigation and bookmarks', { timeout: 120000 }, async t => {
  const b = await startBrowser();
  t.after(() => b.close());
  const click = selector => b.evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);
  const ready = () => b.waitFor('activeReader?.ready && activeReader.panel.isConnected');
  await b.viewport(1024, 768);
  await b.open('/browse?scope=razavi&id=R006&lang=zh');
  await ready();
  await t.test('medium screens retain a usable split and accessible directory', async () => {
    const m = await b.evaluate('({side:getComputedStyle(document.querySelector(".sidebar-shell")).display,left:document.querySelector(".question-panel").clientWidth,right:document.querySelector(".solution-panel").clientWidth,overflow:document.documentElement.scrollWidth>innerWidth})');
    assert.equal(m.side, 'none');
    assert.ok(m.left > 340 && m.right > 500);
    assert.equal(m.overflow, false);
    await click('#navigation-trigger');
    assert.equal(await b.evaluate('document.getElementById("navigation-dialog").open'), true);
    await click('#navigation-done');
    await b.viewport(1440, 960);
    assert.notEqual(await b.evaluate('getComputedStyle(document.querySelector(".sidebar-shell")).display'), 'none');
  });
  await t.test('mobile question peek retains the actual image, reading position and focus', async () => {
    await b.viewport(390, 844);
    await b.waitFor('[...document.querySelectorAll(".question-panel img")].every(i=>i.complete&&i.naturalWidth)');
    await b.evaluate('window.originalQuestion=document.querySelector(".question-panel");document.querySelector(".solution-panel").scrollIntoView();window.scrollBy(0,250);window.answerPosition=scrollY');
    await b.waitFor('!document.querySelector(".reader-context").hidden');
    await click('.reader-context button');
    assert.equal(await b.evaluate('document.querySelector(".question-peek .question-panel")===originalQuestion'), true);
    assert.equal(await b.evaluate('document.querySelectorAll(".question-panel").length'), 1);
    await click('.question-peek .pic');
    assert.equal(await b.evaluate('!document.getElementById("zoom").hidden && document.querySelector(".question-peek").contains(document.getElementById("zoom"))'), true);
    await b.cdp('Input.dispatchKeyEvent', { type:'keyDown', key:'Escape', code:'Escape' });
    assert.equal(await b.evaluate('document.querySelector(".question-peek").open && document.getElementById("zoom").hidden'), true);
    await b.cdp('Input.dispatchKeyEvent', { type:'keyDown', key:'Escape', code:'Escape' });
    await b.waitFor('!document.querySelector(".question-peek").open');
    assert.equal(await b.evaluate('document.querySelector(".cols > .question-panel")===originalQuestion'), true);
    assert.ok(await b.evaluate('Math.abs(scrollY-answerPosition)<2'));
    assert.equal(await b.evaluate('document.activeElement.matches(".reader-context button")'), true);
  });
  await t.test('step jump and question navigation restore the selected answer and place', async () => {
    await b.open('/browse?scope=razavi&id=R005&lang=zh');
    await ready();
    await click('[data-solution-tab=detailed]');
    await b.evaluate('const s=document.querySelector(".step-jump");s.value="2";s.dispatchEvent(new Event("change"))');
    await b.waitFor('document.querySelector(".solution-tools").dataset.currentStep==="3"');
    await b.evaluate('window.savedPosition=scrollY');
    await click('#next');
    await b.waitFor('activeReader?.ready&&activeReader.card.dataset.qid==="R006"');
    await click('#prev');
    await b.waitFor('activeReader?.ready&&activeReader.card.dataset.qid==="R005"');
    assert.equal(await b.evaluate('document.querySelector("#item [data-solution-tab][aria-selected=true]").dataset.solutionTab'), 'detailed');
    assert.ok(await b.evaluate('Math.abs(scrollY-savedPosition)<2'));
    await b.cdp('Page.reload');
    await b.waitFor('activeReader?.ready');
    assert.equal(await b.evaluate('document.querySelector("#item [data-solution-tab][aria-selected=true]").dataset.solutionTab'), 'detailed');
    assert.ok(await b.evaluate('scrollY>500'));
  });
  await t.test('wide formulas accept keyboard scrolling without changing the question', async () => {
    await b.open('/browse?scope=razavi&id=R001&lang=en');
    await ready();
    await b.evaluate('document.querySelector(".solution-panel").scrollIntoView()');
    await b.waitFor('document.querySelector("[data-reader-overflow]")');
    await b.evaluate('document.querySelector("[data-reader-overflow]").focus()');
    for (let i=0;i<5;i++) await b.cdp('Input.dispatchKeyEvent', {type:'keyDown',key:'ArrowRight',code:'ArrowRight'});
    await b.waitFor('document.querySelector("[data-reader-overflow]").scrollLeft>0');
    assert.equal(await b.evaluate('state.cards[state.index].id'), 'R001');
  });
  await t.test('sticky question heading masks scrolling content', async () => {
    await b.viewport(1024, 640);
    await b.open('/browse?id=R196&lang=zh');
    await ready();
    await b.waitFor('[...document.querySelectorAll(".question-panel img")].every(img => img.complete && img.naturalWidth)');
    const heading = await b.evaluate(`(() => {
      const panel = document.querySelector('.question-panel');
      const heading = panel.querySelector('h4');
      const text = panel.querySelector('.q-question');
      const top = heading.getBoundingClientRect().top;
      panel.scrollTop = text.getBoundingClientRect().top - top;
      return {
        scrollTop: panel.scrollTop,
        offset: heading.getBoundingClientRect().top - top,
        textBehindHeading: text.getBoundingClientRect().top < heading.getBoundingClientRect().bottom,
        background: getComputedStyle(heading).backgroundColor,
        pageBackground: getComputedStyle(document.body).backgroundColor,
      };
    })()`);
    assert.ok(heading.scrollTop > 0);
    assert.ok(Math.abs(heading.offset) < 1);
    assert.equal(heading.textBehindHeading, true);
    assert.match(heading.background, /^rgb\(/);
    assert.equal(heading.background, heading.pageBackground);
  });
  await t.test('sticky answer navigation masks scrolling content', async () => {
    for (const theme of ['light']) for (const width of [390, 1440]) {
      await b.viewport(width, 900);
      await b.open('/browse?id=R001&lang=zh');
      await click('[data-solution-tab=detailed]');
      await b.evaluate(`(() => {
        const panel = document.querySelector('.solution-panel');
        if (getComputedStyle(panel).overflowY === 'auto') panel.scrollTop = 350;
        else document.querySelector('[data-step-number="2"]').scrollIntoView();
      })()`);
      await b.evaluate('new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))');
      const chrome = await b.evaluate(`(() => {
        const tabs = document.querySelector('.solution-tabs');
        const tools = document.querySelector('.solution-tools');
        return {
          colors: [tabs, tools].map(el => getComputedStyle(el).backgroundColor),
          tabsBottom: tabs.getBoundingClientRect().bottom,
          toolsTop: tools.getBoundingClientRect().top,
          overflow: document.documentElement.scrollWidth > innerWidth
        };
      })()`);
      for (const color of chrome.colors) {
        assert.match(color, /^rgb\(/, `${width}/${theme}: sticky surface must be opaque`);
      }
      assert.ok(chrome.toolsTop >= chrome.tabsBottom - 1, `${width}/${theme}: sticky controls overlap`);
      assert.equal(chrome.overflow, false);
    }
  });
  await t.test('pane preference survives navigation and dark mobile surfaces remain bounded', async () => {
    await b.viewport(1440,960);
    // Gate the request before the first card can prefetch its neighbor.
    const { identifier } = await b.cdp('Page.addScriptToEvaluateOnNewDocument', { source: `
      const realFetch = window.fetch;
      const gate = new Promise(resolve => { window.__releaseR002 = resolve; });
      window.r002Requests = [];
      window.fetch = async (url, options) => {
        if (String(url).startsWith('/b/R002.') && url.endsWith('.json')) {
          window.r002Requests.push(options?.priority);
          await gate;
        }
        return realFetch(url, options);
      };
    ` });
    await b.open('/browse?scope=razavi&id=R001&lang=zh');
    await b.cdp('Page.removeScriptToEvaluateOnNewDocument', { identifier });
    await ready();
    assert.equal(await b.evaluate('activeReader?.card.dataset.qid'), 'R001');
    assert.deepEqual(await b.evaluate('r002Requests'), ['low']);
    await b.evaluate('sessionStorage.removeItem("ab.reader.positions")');
    await b.evaluate('resizePanes(document.querySelector(".pane-resizer"),48)');
    try {
      await click('#next');
      await b.waitFor('document.querySelector("#item")?.dataset.qid==="R002"');
      const loading = await b.evaluate('({ hasActiveReader: activeReader !== null, activeKey: activeReader?.key ?? null, ready: Boolean(activeReader?.ready), value: document.querySelector(".pane-resizer").getAttribute("aria-valuenow") })');
      assert.equal(loading.hasActiveReader, false);
      assert.equal(loading.activeKey, null);
      assert.equal(loading.ready, false);
      assert.equal(loading.value, '48');
      assert.deepEqual(await b.evaluate('r002Requests'), ['low'], 'navigation reuses the pending prefetch');
    } finally {
      await b.evaluate('window.__releaseR002?.(); delete window.__releaseR002');
    }
    await b.waitFor('activeReader?.ready&&activeReader.card.dataset.qid==="R002"');
    assert.equal(await b.evaluate('activeReader.key.startsWith("R002:")'), true);
    assert.equal(await b.evaluate('document.querySelector(".pane-resizer").getAttribute("aria-valuenow")'), '48');
    await b.cdp('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:'dark'}]});
    await b.viewport(320,740);
    await b.evaluate('document.querySelector(".solution-panel").scrollIntoView()');
    await b.waitFor('!document.querySelector(".reader-context").hidden');
    assert.equal(await b.evaluate('document.documentElement.scrollWidth>innerWidth'), false);
    await click('.reader-context button');
    const peekSurface = await b.evaluate(`(() => {
      const peek = document.querySelector('.question-peek');
      const probe = document.createElement('span');
      probe.style.backgroundColor = 'var(--surface-raised)';
      peek.append(probe);
      const expected = getComputedStyle(probe).backgroundColor;
      probe.remove();
      return { actual: getComputedStyle(peek).backgroundColor, expected };
    })()`);
    assert.equal(peekSurface.actual, peekSurface.expected);
    assert.notEqual(peekSurface.actual, 'rgba(0, 0, 0, 0)');
    await click('.question-peek button');
    assert.deepEqual(b.errors, []);
  });
  await t.test('explicit focus keeps the answer state and provides a desktop directory', async () => {
    await b.viewport(1440, 960);
    await b.open('/browse?id=R377&lang=zh');
    await ready();
    await click('[data-solution-tab=detailed]');
    await b.evaluate('document.querySelector(".solution-panel").scrollTop=240');
    const before = await b.evaluate('document.querySelector(".solution-panel").scrollTop');
    await click('#reader-focus');
    await b.evaluate('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))');
    assert.equal(await b.evaluate('document.body.classList.contains("distraction-free")'), true);
    assert.equal(await b.evaluate('getComputedStyle(document.querySelector(".top")).display'), 'none');
    assert.equal(await b.evaluate('document.querySelector(".solution-panel").scrollTop'), before);
    await click('#navigation-trigger');
    assert.equal(await b.evaluate('document.getElementById("navigation-dialog").open'), true);
    await click('#navigation-done');
    await b.evaluate('document.activeElement.blur()');
    await b.cdp('Input.dispatchKeyEvent', {type:'keyDown',key:'f',code:'KeyF'});
    assert.equal(await b.evaluate('state.distractionFree'), false);
    assert.equal(await b.evaluate('document.querySelector("#item [data-solution-tab][aria-selected=true]").dataset.solutionTab'), 'detailed');
    await b.viewport(320, 740);
    await b.evaluate('state.distractionFree = true; updateReaderFocus()');
    assert.equal(await b.evaluate('document.documentElement.scrollWidth>innerWidth'), false);
    assert.equal(await b.evaluate('getComputedStyle(document.querySelector(".toolbar-main")).display'), 'none');
    assert.equal(await b.evaluate('getComputedStyle(document.getElementById("prev")).display'), 'flex');
    assert.equal(await b.evaluate('getComputedStyle(document.getElementById("next")).display'), 'flex');
  });
  await t.test('image arrival settles and honors reduced motion', async () => {
    await b.viewport(1440, 900);
    await b.cdp('Emulation.setEmulatedMedia', {features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
    await b.open('/browse?id=R015&lang=zh');
    await b.waitFor('document.querySelector(".question-panel img")?.naturalWidth>0');
    await click('.question-panel .pic');
    assert.equal(await b.evaluate('getComputedStyle(document.querySelector("#zoom img")).animationName'), 'zoom-arrive');
    await b.evaluate('Promise.all(document.querySelector("#zoom img").getAnimations().map(a=>a.finished))');
    assert.equal(await b.evaluate('Math.round(new DOMMatrix(getComputedStyle(document.querySelector("#zoom img")).transform).a*1000)'), 1000);
    await b.cdp('Input.dispatchKeyEvent', {type:'keyDown',key:'Escape',code:'Escape'});
    await b.cdp('Emulation.setEmulatedMedia', {features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    await click('.question-panel .pic');
    assert.equal(await b.evaluate('getComputedStyle(document.querySelector("#zoom img")).animationName'), 'none');
    await b.cdp('Input.dispatchKeyEvent', {type:'keyDown',key:'Escape',code:'Escape'});
    await b.cdp('Emulation.setEmulatedMedia', {features:[]});
    assert.deepEqual(b.errors, []);
  });
});

test('Reviewed links and the directory share the effective review filter', { timeout: 120000 }, async t => {
  const b = await startBrowser();
  t.after(() => b.close());
  const click = selector => b.evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);
  await b.viewport(390, 844);
  await b.open('/browse?lang=zh');
  const origin = await b.evaluate('location.origin');
  const counts = await b.evaluate(`['all', 'gray'].map(book => state.all.filter(q =>
    (book === 'all' || q.book === book) && q.reviewStatus === 'APPROVED').length)`);
  assert.equal(await b.evaluate('document.getElementById("reviewed-only").checked'), false);

  await b.cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await b.cdp('Page.navigate', { url: origin + '/zh/' });
  await b.waitFor('document.querySelector("#reviewedLink")?.textContent');
  assert.equal(await b.evaluate('document.querySelector("#reviewedLink").textContent'), '已审核 ' + counts[0]);
  assert.equal(await b.evaluate(`(() => {
    const study = getComputedStyle(document.querySelector('.features a'));
    return ['#total', '#metricsLink span', '#reviewedLink'].every(selector => {
      const el = document.querySelector(selector);
      const style = getComputedStyle(el);
      return el.getBoundingClientRect().width > 0 && style.font === study.font && style.color === study.color;
    });
  })()`), true);
  await click('[data-book="gray"]');
  assert.equal(await b.evaluate('document.querySelector("#reviewedLink").textContent'), '已审核 ' + counts[1]);
  await click('#reviewedLink');
  await b.waitFor('location.pathname === "/browse" && state.ready && state.reviewedOnly');
  assert.equal(await b.evaluate('state.scope'), 'gray');
  assert.equal(await b.evaluate('state.cards.length'), counts[1]);
  assert.equal(await b.evaluate('state.cards.every(q => q.book === "gray" && q.reviewStatus === "APPROVED")'), true);
  const bookmark = await b.evaluate('location.pathname + location.search');
  assert.match(bookmark, /[?&]reviewed=1\b/);
  await b.open(bookmark + '&view=list');
  await click('#navigation-trigger');
  assert.equal(await b.evaluate('document.querySelector("#navigation-dialog #reviewed-only").checked'), true);
  assert.equal(await b.evaluate('document.querySelector("#reviewed-count").textContent'), String(counts[1]));
  await click('#reviewed-only');
  assert.equal(await b.evaluate('location.search.includes("reviewed=")'), false);

  await b.viewport(1440, 960);
  await b.open('/browse?scope=razavi&id=R001&lang=en');
  await click('#reviewed-only');
  assert.equal(await b.evaluate('state.cards[state.index].id'), 'R001');
  await click('#next');
  assert.equal(await b.evaluate('state.cards[state.index].reviewStatus'), 'APPROVED');
  await click('#prev');
  await b.evaluate('setSearch("R001")');
  assert.equal(await b.evaluate('document.querySelector("#reviewed-count").textContent'), '1');
  // Simulate an approval becoming invalid without changing any question files.
  await b.evaluate('state.cards[0].reviewStatus = "UNREVIEWED"; setSearch("R001")');
  assert.equal(await b.evaluate('state.cards.length'), 0);
  await click('#clear-reviewed');
  assert.equal(await b.evaluate('state.cards[state.index].id'), 'R001');
  assert.equal(await b.evaluate('state.search'), 'R001');
  assert.deepEqual(b.errors, []);
});

test('Reader bookmarks retain language, study mode and campaign parameters', { timeout: 120000 }, async t => {
  const b = await startBrowser();
  t.after(() => b.close());
  const query = () => b.evaluate('Object.fromEntries(new URLSearchParams(location.search))');
  const click = selector => b.evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);
  await b.viewport(1440, 900);
  await b.open('/browse?id=R001&lang=en');
  await click('#lang-switch');
  assert.equal(await b.evaluate('localStorage.getItem("ab.lang")'), 'zh');

  await b.open('/browse?scope=gray&id=G045&lang=en&study=1&reviewed=1&utm_source=reddit&utm_medium=post&utm_campaign=Gray%20%26%20Co&key=obsolete&status=old');
  const expected = {
    scope: 'gray', id: 'G045', lang: 'en', study: '1', reviewed: '1',
    utm_source: 'reddit', utm_medium: 'post', utm_campaign: 'Gray & Co',
  };
  assert.deepEqual(await query(), expected);
  assert.equal(await b.evaluate('localStorage.getItem("ab.lang")'), 'zh');
  await b.open(await b.evaluate('location.pathname + location.search'));
  assert.equal(await b.evaluate('document.documentElement.lang'), 'en');
  assert.equal(await b.evaluate('document.querySelector("#item").hasAttribute("data-solution-hidden")'), true);
  await click('#study-mode');
  assert.equal((await query()).study, undefined);
  await click('#study-mode');
  await click('#lang-switch');
  await click('#reading-view');
  await b.waitFor('Boolean(document.querySelector("#card-G045 .q-question p"))');
  assert.deepEqual(await query(), { ...expected, lang: 'zh', view: 'list' });
  await click('#lang-switch');
  assert.deepEqual(await query(), { ...expected, lang: 'en', view: 'list' });
  assert.equal(await b.evaluate('localStorage.getItem("analog-bibles-lang")'), 'en');
  assert.equal(await b.evaluate('document.querySelector(".top .brand").search'), '?lang=en');

  // A translated list must stay on the linked question even after earlier cards load.
  await b.open('/browse?scope=razavi&id=R050&lang=en&view=list');
  await b.waitFor('feed.start < state.index && document.querySelector("#card-R050 .q-question")?.lang === "en"');
  await click('#lang-switch');
  await b.waitFor('document.querySelector("#card-R050 .q-question")?.lang === "zh"');
  await b.waitFor('document.querySelector("#card-R050").previousElementSibling?.querySelector(".q-question")?.lang === "zh"');
  await b.evaluate('document.fonts.ready.then(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r(true)))))');
  assert.equal((await query()).id, 'R050');
  assert.equal(await b.evaluate('document.querySelector("#card-R050").getBoundingClientRect().top <= readingLine()'), true);
  assert.deepEqual(b.errors, []);
});

test('Wafer zoom warms reader assets only on activation and remains cancellable', async t => {
  const b = await startBrowser();
  t.after(() => b.close());
  await b.viewport(1440, 900);
  const motion = value => b.cdp('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value }],
  });
  // Without WebGL the page swaps in a 2D canvas, so look the element up each time.
  const wafer = 'document.getElementById("wafer")';
  const home = async () => {
    await b.cdp('Page.navigate', { url: b.origin + '/zh/' });
    await b.waitFor(`location.pathname === "/zh/" && !!${wafer}?.onkeydown`);
    await b.evaluate(`${wafer}.focus()`);
  };
  const enter = `${wafer}.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }))`;
  await motion('no-preference');
  await home();
  assert.equal(await b.evaluate(`(() => {
    Object.defineProperty(navigator, 'connection', { configurable: true, value: {saveData: true} });
    ${enter};
    const skipped = run && !run.warmup;
    window.dispatchEvent(new KeyboardEvent('keydown', {key:'Escape'}));
    delete navigator.connection;
    return skipped && !run && !hub.classList.contains('zooming');
  })()`), true);
  const assets = await b.evaluate('readerAssets');
  assert.deepEqual(assets.map(path => path.split('.')[0]), ['/assets/index', '/assets/app', '/assets/style']);
  assert.ok(!b.requests.some(r => assets.includes(r.path)));
  const duration = await b.evaluate(`${enter}; run.duration`);
  assert.ok(duration >= 300 && duration <= 400);
  await b.waitFor('location.pathname === "/browse" && state.ready && $("item").dataset.qid === "G025"');
  assert.equal(await b.evaluate('lang'), 'zh');
  const navigation = b.requests.findIndex(r => r.path === '/browse');
  for (const asset of assets) {
    assert.ok(b.requests.slice(0, navigation).some(r => r.path === asset), asset);
    assert.equal(b.requests.filter(r => r.path === asset).length, 1, asset);
  }
  assert.ok(!b.requests.some(r => r.path.startsWith('/assets/search')));
  await b.waitFor('!document.activeViewTransition');
  await motion('reduce');
  await home();
  assert.equal(await b.evaluate(`${enter}; navigating && !run`), true);
  await b.waitFor('location.pathname === "/browse" && state.ready');
  assert.deepEqual(b.errors, []);
});

test('Homepage language redirects retain campaigns and Study mode follows the chosen book', { timeout: 120000 }, async t => {
  const b = await startBrowser();
  t.after(() => b.close());
  await b.viewport(390, 844);
  await b.open('/browse?lang=en');
  const origin = await b.evaluate('location.origin');
  await b.evaluate('localStorage.setItem("analog-bibles-lang", "zh")');
  await b.cdp('Page.navigate', { url: origin + '/?utm_source=github&utm_campaign=launch%20day' });
  await b.waitFor('location.pathname === "/zh/" && document.querySelector("#reviewedLink")?.textContent');
  const campaign = () => b.evaluate('new URLSearchParams(location.search).get("utm_campaign")');
  assert.equal(await campaign(), 'launch day');
  await b.evaluate(`document.querySelector('[data-book="allen"]').click()`);
  const study = () => b.evaluate('Object.fromEntries(new URL(document.querySelector("#studyLink").href).searchParams)');
  assert.deepEqual(await study(), { scope: 'allen', lang: 'zh', study: '1' });
  await b.evaluate('document.querySelector("#language").click()');
  await b.waitFor('location.pathname === "/" && document.querySelector("#reviewedLink")?.textContent');
  assert.equal(await campaign(), 'launch day');
  assert.deepEqual(await study(), { scope: 'allen', lang: 'en', study: '1' });
  await b.evaluate('document.querySelector("#studyLink").click()');
  await b.waitFor('location.pathname === "/browse" && state.ready');
  assert.equal(await b.evaluate('state.scope === "allen" && state.studyMode && state.cards[state.index].book === "allen"'), true);
  await b.cdp('Page.navigate', { url: origin + '/zh/?lang=en&utm_campaign=lab' });
  await b.waitFor('location.pathname === "/" && document.querySelector("#reviewedLink")?.textContent');
  assert.equal(await campaign(), 'lab');

  await b.cdp('Page.navigate', { url: origin + '/sim/?lang=en&study=1' });
  await b.waitFor('document.querySelector("#back")?.search.includes("study=1")');
  await b.evaluate('document.querySelector("#lang-switch").click()');
  assert.equal(await b.evaluate('document.querySelector("#back").search'), '?lang=zh&study=1');
  await b.evaluate('document.querySelector("#back").click()');
  await b.waitFor('location.pathname === "/browse" && state.ready');
  assert.equal(await b.evaluate('state.studyMode && document.documentElement.lang === "zh-CN"'), true);
  assert.deepEqual(b.errors, []);
});

test('Interactive labs span difficulty levels and compose with other filters', { timeout: 120000 }, async t => {
  const b = await startBrowser();
  t.after(() => b.close());
  const click = selector => b.evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);
  await b.viewport(1440, 960);
  await b.open('/browse?lang=en&id=G045');
  const labs = await b.evaluate('state.all.filter(q => q.sim).map(q => q.id)');
  assert.equal(await b.evaluate('document.getElementById("labs-count").textContent'), String(labs.length));
  await click('#labs-only');
  assert.deepEqual(await b.evaluate('state.cards.map(q => q.id)'), labs);
  assert.equal(await b.evaluate('state.cards[state.index].id'), 'G045');
  await click('#reviewed-only');
  await click('[data-kind="level"][data-key="simulation"]');
  assert.equal(await b.evaluate('state.cards.length > 0 && state.cards.every(q => q.sim && q.level === "simulation" && q.reviewStatus === "APPROVED")'), true);
  await click('#lang-switch');
  const bookmark = await b.evaluate('location.pathname + location.search');
  assert.match(bookmark, /labs=1/);
  await b.viewport(390, 844);
  await b.open(bookmark);
  await click('#navigation-trigger');
  assert.equal(await b.evaluate('document.querySelector("#navigation-dialog #labs-only").checked'), true);
  assert.equal(await b.evaluate('state.reviewedOnly && state.level === "simulation" && lang === "zh"'), true);
  await click('#labs-only');
  assert.equal(await b.evaluate('location.search.includes("labs=")'), false);

  await b.viewport(1440, 960);
  await b.open('/browse?lang=en&id=R001&labs=1');
  assert.equal(await b.evaluate('state.cards.every(q => q.sim)'), true);
  await b.evaluate('setSearch("R001")');
  await click('#clear-labs');
  assert.equal(await b.evaluate('state.cards[0].id'), 'R001');
});
