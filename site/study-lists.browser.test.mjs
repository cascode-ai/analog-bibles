import assert from "node:assert/strict";
import { test } from "node:test";
import { startBrowser } from "./test-browser.mjs";

test("favorites and custom study lists survive the reader UI", { timeout: 60000 }, async (t) => {
  const b = await startBrowser();
  t.after(() => b.close());
  await b.open("/browse?id=R006&lang=en");
  await b.waitFor("activeReader?.ready && activeReader.card.dataset.qid === 'R006'");
  await b.evaluate("document.querySelector('[data-toggle-favorite]').click()");
  await b.waitFor("JSON.parse(localStorage.getItem('ab.studyLists')).favorites.includes('R006')");
  assert.equal(await b.evaluate("document.querySelector('[data-toggle-favorite]').getAttribute('aria-pressed')"), "true");

  await b.evaluate("document.querySelector('#new-collection').click()");
  await b.evaluate("document.querySelector('#collection-name').value = 'Exam review'; document.querySelector('#collection-form').requestSubmit()");
  await b.waitFor("document.querySelectorAll('#collections [data-kind=collection]').length === 2");
  const listId = await b.evaluate("document.querySelector('#collections [data-kind=collection][data-key]:not([data-key=favorites])').dataset.key");
  await b.evaluate("document.querySelector('[data-open-collection-picker]').click()");
  await b.waitFor("document.querySelector('#collection-picker-dialog').open");
  await b.evaluate("document.querySelector('#collection-picker-options input').checked = true; document.querySelector('#collection-picker-form').requestSubmit()");
  await b.waitFor(`JSON.parse(localStorage.getItem('ab.studyLists')).lists.find(list => list.id === '${listId}').questionIds.includes('R006')`);
  await b.evaluate(`document.querySelector('#collections [data-key="${listId}"]').click()`);
  await b.waitFor(`new URL(location.href).searchParams.get('collection') === '${listId}'`);
  assert.equal(await b.evaluate("document.querySelector('#total').textContent.includes('1')"), true);
});
