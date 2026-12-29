import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const source = fs.readFileSync(new URL("public/study-lists.js", import.meta.url), "utf8");

function setup() {
  const values = new Map();
  const storage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: (key) => values.delete(key),
  };
  const context = {
    window: { localStorage: storage },
    localStorage: storage,
    crypto: { randomUUID: () => "list-1" },
    Date,
    Math,
  };
  vm.runInNewContext(source, context);
  return { api: context.window.ABStudyLists, storage };
}

test("normalizes invalid and duplicate list data", () => {
  const { api } = setup();
  const value = api.normalize({ favorites: ["q1", "q1", 4], lists: [
    { id: "a", name: "  Signals   ", questionIds: ["q1", "q1"] },
    { id: "a", name: "duplicate" },
    { id: "", name: "ignored" },
  ] });
  assert.equal(JSON.stringify(value), JSON.stringify({ version: 1, favorites: ["q1"], lists: [{ id: "a", name: "Signals", questionIds: ["q1"] }] }));
});

test("persists favorites and custom list membership", () => {
  const { api, storage } = setup();
  let data = api.load(storage);
  const created = api.create(data, "Exam review");
  assert.ok(created);
  data = api.setMembership(created.data, created.list.id, "q-1", true);
  data = api.toggleFavorite(data, "q-1");
  api.save(data, storage);
  const loaded = api.load(storage);
  assert.equal(loaded.favorites[0], "q-1");
  assert.equal(api.hasMembership(loaded, created.list.id, "q-1"), true);
  assert.equal(api.toggleFavorite(loaded, "q-1").favorites.length, 0);
});

test("rejects duplicate names and supports rename and delete", () => {
  const { api } = setup();
  const first = api.create(api.load(), "Signals");
  assert.ok(first);
  assert.equal(api.create(first.data, " signals "), null);
  const renamed = api.rename(first.data, first.list.id, "Final review");
  assert.equal(renamed.list.name, "Final review");
  assert.equal(api.remove(renamed.data, first.list.id).lists.length, 0);
});

test("corrupt storage falls back to an empty model", () => {
  const { api, storage } = setup();
  storage.setItem(api.KEY, "not-json");
  assert.equal(JSON.stringify(api.load(storage)), JSON.stringify({ version: 1, favorites: [], lists: [] }));
});
