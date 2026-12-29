// Motion for the reader: jelly buttons, stacked question cards and folding answers.
// It is decoration only. Each effect wraps an ordinary update, runs that update
// directly when motion is reduced or unsupported, and never blocks input.
const calmMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
const motionOff = () => document.hidden || calmMotion?.matches !== false;

// ---------- jelly ----------

const jellyTargets = `.btn, .toolbar .steps button, [role="tab"], .export-menu > summary, .top-actions button,
  .solution-tools button, .step-menu > summary, .dialog-close, #sidebar-toggle`;

document.addEventListener("click", (event) => {
  const button = event.target.closest?.(jellyTargets);
  if (!button || button.disabled || motionOff()) return;
  // Wide buttons wobble less, so the edge travels about the same distance.
  const k = Math.min(1, 72 / button.offsetWidth);
  const at = (x, y, offset) => ({ scale: `${1 + x * k} ${1 + y * Math.min(1, k * 1.6)}`, offset });
  button.animate([at(0, 0, 0), at(-.1, -.16, .16), at(.13, -.07, .36), at(-.05, .07, .56), at(.025, -.02, .77), at(0, 0, 1)],
    { duration: 440, easing: "ease-out" });
}, true);

// ---------- magnetic buttons ----------

// A mouse within 80 px pulls the nearest button towards it: 30 % of the distance
// to its centre, at most 12 px. Only one button moves, so neighbours never collide.
// Only the three that matter most: previous, next and "report a problem".
const magnetTargets = "#prev, #next, .feedback-open";
let magnet = null, magnetFrame = 0;

function releaseMagnet() {
  if (!magnet) return;
  const { button } = magnet;
  magnet = null;
  button.style.removeProperty("--pull-x");
  button.style.removeProperty("--pull-y");
  delete button.dataset.pulled;
  button.dataset.springing = "";
  setTimeout(() => { if (magnet?.button !== button) delete button.dataset.springing; }, 600);
}

function pullNearest(x, y) {
  let best = null;
  const scope = document.querySelector("dialog[open]") ?? document;
  for (const button of scope.querySelectorAll(magnetTargets)) {
    if (button.disabled) continue;
    const r = button.getBoundingClientRect();
    // Keep the attraction on the button's row. A large vertical tolerance
    // makes controls in the question header accidentally move the toolbar.
    const verticalGap = Math.max(r.top - y, 0, y - r.bottom);
    if (!r.width || verticalGap > 28) continue;
    // Measure from the resting place, not from where a pull or a spring has it now.
    const [px = 0, py = 0] = getComputedStyle(button).translate.split(" ").map((part) => parseFloat(part) || 0);
    const left = r.left - px, top = r.top - py;
    const gap = Math.hypot(Math.max(left - x, 0, x - left - r.width), Math.max(top - y, 0, y - top - r.height));
    if (gap <= 80 && (!best || gap < best.gap)) best = { button, gap, dx: x - left - r.width / 2, dy: y - top - r.height / 2 };
  }
  if (magnet && magnet.button !== best?.button) releaseMagnet();
  if (!best) return;
  const distance = Math.hypot(best.dx, best.dy), pull = distance ? Math.min(12, distance * .3) / distance : 0;
  magnet = { button: best.button, x: best.dx * pull, y: best.dy * pull };
  delete best.button.dataset.springing;
  best.button.dataset.pulled = "";
  best.button.style.setProperty("--pull-x", `${magnet.x.toFixed(1)}px`);
  best.button.style.setProperty("--pull-y", `${magnet.y.toFixed(1)}px`);
}

document.addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse" || event.buttons || motionOff()) return;
  cancelAnimationFrame(magnetFrame);
  magnetFrame = requestAnimationFrame(() => pullNearest(event.clientX, event.clientY));
}, { passive: true });
document.documentElement.addEventListener("pointerleave", () => { cancelAnimationFrame(magnetFrame); releaseMagnet(); });

// ---------- menus that open on hover ----------

// Open after 120 ms on the trigger, close 300 ms after leaving it and its menu.
const hoverMenus = new WeakMap();
const menuOf = (node) => node?.closest?.(".export-menu, .step-menu");

document.addEventListener("pointerover", (event) => {
  const menu = menuOf(event.target);
  if (!menu || event.pointerType !== "mouse" || menu.contains(event.relatedTarget)) return;
  clearTimeout(hoverMenus.get(menu));
  if (!menu.open) hoverMenus.set(menu, setTimeout(() => { menu.open = true; menu.dataset.hovered = ""; }, 120));
});
document.addEventListener("pointerout", (event) => {
  const menu = menuOf(event.target);
  if (!menu || event.pointerType !== "mouse" || menu.contains(event.relatedTarget)) return;
  clearTimeout(hoverMenus.get(menu));
  // A select inside the menu can hold the pointer elsewhere while it is in use.
  hoverMenus.set(menu, setTimeout(() => {
    if (!menu.querySelector("select:focus")) menu.open = false;
    delete menu.dataset.hovered;
  }, 300));
});
// The click that follows a hover must not close the menu it just opened.
document.addEventListener("click", (event) => {
  const menu = event.target.closest?.("summary") && menuOf(event.target);
  if (!menu || !("hovered" in menu.dataset)) return;
  delete menu.dataset.hovered;
  if (menu.open) event.preventDefault();
}, true);

// ---------- stacked cards ----------

let cardTurn = null;

// Slides the current card away and lets the next one rise from the stack, or lays
// the previous one back on top. Turning again before it ends skips the animation.
function turnCard(direction, update, from = 0) {
  if (cardTurn) { cardTurn.skipTransition(); cardTurn = null; return update(); }
  if (!direction || !document.startViewTransition || motionOff()) return update();
  const root = document.documentElement;
  root.dataset.turn = direction > 0 ? "next" : "previous";
  root.style.setProperty("--turn-from", `${from}px`);
  // The page is frozen until the callback settles: never wait long for the network.
  const turn = cardTurn = document.startViewTransition(() => Promise.race([update(), new Promise((done) => setTimeout(done, 60))]));
  turn.ready.catch(() => {});
  turn.finished.catch(() => {}).then(() => {
    if (cardTurn && cardTurn !== turn) return;
    cardTurn = null;
    delete root.dataset.turn;
  });
}

// One finger sideways moves the card. Wide formulas, images and text fields keep
// their own gestures, and the screen edges stay with the browser's Back gesture.
function enableCardSwipe(card, { canTurn, turn }) {
  let drag = null;
  const keep = "[data-reader-overflow], .image-viewport, .solution-tablist, input, textarea, select, .pane-resizer, dialog";
  const release = () => { card.style.transform = ""; delete card.dataset.dragging; };
  card.addEventListener("touchstart", (event) => {
    const touch = event.touches[0];
    drag = null;
    if (event.touches.length !== 1 || touch.clientX < 24 || touch.clientX > innerWidth - 24 || event.target.closest(keep)) return;
    drag = { x: touch.clientX, y: touch.clientY, at: event.timeStamp, dx: 0, live: false };
  }, { passive: true });
  card.addEventListener("touchmove", (event) => {
    if (!drag) return;
    if (event.touches.length !== 1) { if (drag.live) settle(); drag = null; return; }
    const dx = event.touches[0].clientX - drag.x, dy = event.touches[0].clientY - drag.y;
    if (!drag.live) {
      if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) { drag = null; return; }
      if (Math.abs(dx) < 12 || Math.abs(dx) < 1.4 * Math.abs(dy) || !canTurn(0)) return;
      drag.live = true;
      card.dataset.dragging = "";
    }
    if (event.cancelable) event.preventDefault();
    drag.dx = canTurn(-Math.sign(dx)) ? dx : dx * .22;
    if (calmMotion?.matches === false) card.style.transform = `translateX(${drag.dx}px) rotate(${drag.dx * .012}deg)`;
  }, { passive: false });
  function settle() {
    const from = card.style.transform || "none";
    release();
    if (!motionOff()) card.animate([{ transform: from }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(.2, 1.6, .4, 1)" });
  }
  const end = (event) => {
    if (!drag?.live) { drag = null; return; }
    const { dx, at } = drag, direction = -Math.sign(dx);
    drag = null;
    const quick = Math.abs(dx) > 36 && Math.abs(dx) / Math.max(1, event.timeStamp - at) > .45;
    if (event.type === "touchend" && canTurn(direction) && (quick || Math.abs(dx) > Math.min(110, innerWidth * .26))) turn(direction, dx, release);
    else settle();
  };
  card.addEventListener("touchend", end);
  card.addEventListener("touchcancel", end);
}

// ---------- folding answers ----------

// Copies only the blocks inside the visible window, each at its exact place.
function foldSheet(content, stage) {
  const shell = content.cloneNode(false);
  shell.removeAttribute("id"); shell.removeAttribute("role"); shell.removeAttribute("tabindex"); shell.removeAttribute("aria-labelledby");
  shell.style.cssText = "display:contents";
  const place = (block, parent) => {
    const r = block.getBoundingClientRect();
    if (!r.height || r.bottom < stage.top || r.top > stage.top + stage.height) return;
    const copy = block.cloneNode(true);
    for (const node of [copy, ...copy.querySelectorAll("[id]")]) node.removeAttribute("id");
    copy.style.cssText += `;position:absolute;margin:0;max-width:none;box-sizing:border-box;top:${r.top - stage.top}px;left:${r.left - stage.left}px;width:${r.width}px`;
    // On its own the copy no longer collapses its first child's top margin.
    for (let from = block, to = copy; from.firstElementChild && to.firstElementChild; from = from.firstElementChild, to = to.firstElementChild) {
      const style = getComputedStyle(from), child = getComputedStyle(from.firstElementChild);
      if (style.paddingTop !== "0px" || style.borderTopWidth !== "0px" || !/^(block|list-item)$/.test(child.display)) break;
      to.firstElementChild.style.marginTop = "0";
    }
    parent.append(copy);
  };
  for (const part of content.children) {
    if (!part.matches(".md")) { place(part, shell); continue; }
    const inner = part.cloneNode(false);
    inner.style.cssText = "display:contents";
    for (const block of part.children) place(block, inner);
    shell.append(inner);
  }
  return shell;
}

// The window is a sheet with a crease across its middle. Going forward the lower
// half folds up and carries the top of the next page on its back; going back, the
// upper half folds down. The new page underneath is live from the first frame.
function foldPanel(panel, forward, update) {
  panel.querySelector(":scope > .fold")?.remove();
  const tabs = panel.querySelector(".solution-tabs"), shown = () => panel.querySelector('[role="tabpanel"]:not([hidden])');
  if (motionOff() || !panel.animate || !tabs || !shown()) return update();
  const measure = () => {
    const p = panel.getBoundingClientRect(), top = tabs.getBoundingClientRect().bottom;
    return { top, left: p.left, width: panel.clientWidth, height: Math.min(innerHeight, p.bottom) - top, offset: top - p.top };
  };
  const before = measure();
  if (before.height < 120) return update();
  const sheets = [foldSheet(shown(), before), foldSheet(shown(), before)];
  update();
  const stage = { ...measure(), height: before.height };
  const half = Math.round(stage.height / 2), rest = stage.height - half;
  const div = (name, style, ...children) => {
    const el = document.createElement("div");
    el.className = name; el.style.cssText = style; el.append(...children);
    return el;
  };
  // Shift a sheet so that the lower half shows its lower part.
  const sheet = (content, y) => div("fold-sheet", `top:${-y}px;height:${stage.height}px`, content);
  const shade = (name) => div(`fold-shade ${name}`, "");
  const upper = `top:0;height:${half}px`, lower = `top:${half}px;height:${rest}px`;
  const [still, moving] = forward ? [upper, lower] : [lower, upper];
  const front = div("fold-face", "", sheet(sheets[1], forward ? half : 0), shade("fold-front"));
  const back = div("fold-face fold-back", forward ? `height:${half}px` : `top:auto;bottom:0;height:${rest}px`, sheet(foldSheet(shown(), stage), forward ? 0 : half), shade("fold-rear"));
  const flap = div("fold-flap", `${moving};transform-origin:50% ${forward ? "0" : "100%"}`, front, back);
  const fold = div("fold", `top:${stage.offset + panel.scrollTop}px;height:${stage.height}px;width:${stage.width}px`,
    div("fold-half", moving, shade("fold-under")), div("fold-half fold-paper", still, sheet(sheets[0], forward ? 0 : half)), flap);
  fold.setAttribute("aria-hidden", "true");
  fold.inert = true;
  panel.append(fold);
  const timing = { duration: 460, easing: "cubic-bezier(.5, .02, .2, 1)", fill: "both" };
  const fade = (name, from, to) => fold.querySelector(name).animate([{ opacity: from }, { opacity: to }], timing);
  fade(".fold-front", 0, .9); fade(".fold-rear", .9, 0); fade(".fold-under", .8, 0);
  flap.animate([{ transform: "rotateX(0)" }, { transform: `rotateX(${forward ? 180 : -180}deg)` }], timing)
    .finished.catch(() => {}).then(() => fold.remove());
}

// ---------- sticky navigation ----------

// The bar shrinks once the page, or a pane of the split reader, has moved 80 px.
// It grows back a little later than it shrank, so the extra room cannot make it flicker.
let scrolledFrame = 0;
function updateScrolled() {
  scrolledFrame = 0;
  const panes = [...document.querySelectorAll("#item > .cols > .panel")].map((pane) => pane.scrollTop);
  const y = Math.max(window.scrollY, 0, ...panes), root = document.documentElement;
  const was = root.hasAttribute("data-scrolled"), now = y > (was ? 48 : 80);
  if (was === now) return;
  root.toggleAttribute("data-scrolled", now);
  root.dispatchEvent(new Event("barchange"));
}
document.addEventListener("scroll", () => { scrolledFrame ||= requestAnimationFrame(updateScrolled); }, { capture: true, passive: true });
