// Local-only favorites and custom study lists. The reader owns the UI and
// keeps the data in this small, versioned model so it can evolve safely.
(() => {
  const KEY = "ab.studyLists";
  const VERSION = 1;
  const MAX_NAME = 80;
  const empty = () => ({ version: VERSION, favorites: [], lists: [] });
  const text = (value) => String(value ?? "").trim().replace(/\s+/g, " ").slice(0, MAX_NAME);
  const uniqueStrings = (values) => [...new Set((Array.isArray(values) ? values : [])
    .filter((value) => typeof value === "string" && value.length > 0))];
  const makeId = () => {
    try { return crypto.randomUUID(); } catch { return `list-${Date.now()}-${Math.random().toString(36).slice(2)}`; }
  };

  function normalize(raw) {
    const value = raw && typeof raw === "object" ? raw : {};
    const lists = [];
    for (const item of Array.isArray(value.lists) ? value.lists : []) {
      if (!item || typeof item !== "object") continue;
      const id = typeof item.id === "string" ? item.id.trim() : "";
      const name = text(item.name);
      if (!id || !name || lists.some((list) => list.id === id)) continue;
      lists.push({ id, name, questionIds: uniqueStrings(item.questionIds ?? item.ids) });
    }
    return { version: VERSION, favorites: uniqueStrings(value.favorites), lists };
  }

  function load(storage = window.localStorage) {
    try { return normalize(JSON.parse(storage.getItem(KEY) || "null")); } catch { return empty(); }
  }

  function save(data, storage = window.localStorage) {
    const normalized = normalize(data);
    try { storage.setItem(KEY, JSON.stringify(normalized)); } catch { /* private window or quota */ }
    return normalized;
  }

  function toggleFavorite(data, questionId) {
    const next = normalize(data);
    const at = next.favorites.indexOf(questionId);
    if (at < 0) next.favorites.push(questionId);
    else next.favorites.splice(at, 1);
    return next;
  }

  function create(data, name) {
    const next = normalize(data);
    const clean = text(name);
    if (!clean || next.lists.some((list) => list.name.toLocaleLowerCase() === clean.toLocaleLowerCase())) return null;
    const list = { id: makeId(), name: clean, questionIds: [] };
    next.lists.push(list);
    return { data: next, list };
  }

  function rename(data, listId, name) {
    const next = normalize(data);
    const clean = text(name);
    const list = next.lists.find((item) => item.id === listId);
    if (!list || !clean || next.lists.some((item) => item.id !== listId && item.name.toLocaleLowerCase() === clean.toLocaleLowerCase())) return null;
    list.name = clean;
    return { data: next, list };
  }

  function remove(data, listId) {
    const next = normalize(data);
    const at = next.lists.findIndex((list) => list.id === listId);
    if (at < 0) return next;
    next.lists.splice(at, 1);
    return next;
  }

  function setMembership(data, listId, questionId, enabled) {
    const next = normalize(data);
    const list = next.lists.find((item) => item.id === listId);
    if (!list || typeof questionId !== "string" || !questionId) return next;
    const at = list.questionIds.indexOf(questionId);
    if (enabled && at < 0) list.questionIds.push(questionId);
    if (!enabled && at >= 0) list.questionIds.splice(at, 1);
    return next;
  }

  function hasMembership(data, listId, questionId) {
    const list = normalize(data).lists.find((item) => item.id === listId);
    return Boolean(list?.questionIds.includes(questionId));
  }

  window.ABStudyLists = { KEY, normalize, load, save, toggleFavorite, create, rename, remove, setMembership, hasMembership };
})();
