// One question at a time: the question, its figures, then the reference answer.
// English by default; the language button switches to Chinese.

const STRINGS = {
  en: {
    sub: "Razavi · Gray · Allen textbook problems",
    settings: "Settings",
    browse: "Browse",
    switchLang: "切换到中文",
    search: "Search ID, problem no. or text (/)",
    searchLabel: "Search questions",
    searchResults: "Search results",
    searchCount: (n) => `${n} matched`,
    searchParent: "Includes whole problems where the subpart is not listed.",
    searchIndexLoading: "Loading question text…",
    searchIndexFailed: "Could not load question text.",
    searchMore: "Show more",
    searchRetry: "Retry search",
    searchOutside: "Matches exist outside the current filters.",
    searchAll: "Clear filters and search all books",
    sideWidth: "Sidebar width",
    analytics: "Analytics",
    privacy: "Privacy",
    themeLabel: "Theme",
    themeToggle: "Toggle light and dark theme",
    themeDark: "Dark",
    themeLight: "Light",
    sideWidthTitle: "Drag to resize; double-click to reset",
    book: "Book",
    chapterPicker: "Chapter",
    allChapters: "All chapters",
    chapterQuestion: "Question in chapter",
    difficulty: "Difficulty",
    hintBrowse: "Keys: ← → step · R random · / search",
    navigationButton: "Contents & search",
    navigationTitle: "Contents & search",
    closeNavigation: "Close contents",
    backToReading: "Back to reading",
    randomQuestion: "Random question",
    shortcutsButton: "Shortcuts",
    shortcuts: "Keyboard shortcuts",
    closeShortcuts: "Close keyboard shortcuts",
    shortcutTyping: "Question navigation and random selection stay off while typing.",
    shortcutQuestion: "Previous / next question",
    shortcutChapter: "Previous / next chapter",
    shortcutSearch: "Focus search",
    shortcutHelp: "Open this help",
    shortcutEscape: "Close a dialog or image",
    prev: "Previous question (←)",
    next: "Next question (→)",
    randomTitle: "A random question (R)",
    loading: "Loading…",
    loadFailed: "Failed to load.",
    indexFailed: "Could not load the questions. Please refresh.",
    noMatch: "No questions match these filters.",
    reviewedOnly: "Reviewed only",
    noReviewed: "No reviewed questions match these filters.",
    clearReviewed: "Show all review statuses",
    questionNotFound: "Question not found",
    bookAll: "All, in order",
    bookRandom: "Random",
    all: "All",
    easy: "Easy",
    medium: "Medium",
    hard: "Hard",
    simulation: "Simulation problems",
    labsOnly: "Interactive labs only",
    noLabs: "No interactive labs match these filters.",
    clearLabs: "Show all matching problems",
    collections: "My lists",
    favorites: "Favorites",
    newCollection: "New list",
    collectionName: "List name",
    collectionNamePh: "e.g. Differential pairs",
    collectionCreate: "Create list",
    collectionRename: "Rename list",
    collectionEdit: "Edit list",
    collectionPicker: "Add to lists",
    collectionPickerHint: "Choose the lists for this question.",
    collectionPickerEmpty: "Create a list to organize questions.",
    collectionPickerNew: "New list",
    collectionSave: "Save",
    collectionCancel: "Cancel",
    collectionDelete: "Delete list",
    collectionDeleteConfirm: (name) => `Delete “${name}”? Questions will stay in the library.`,
    collectionDuplicate: "A list with this name already exists.",
    collectionNameRequired: "Enter a list name.",
    favoriteAdd: "Add to favorites",
    favoriteRemove: "Remove from favorites",
    favoriteAdded: "Added to favorites",
    favoriteRemoved: "Removed from favorites",
    collectionAdded: "Added to list",
    collectionRemoved: "Removed from list",
    noCollectionQuestions: "No questions in this list yet.",
    closeDialog: "Close",
    question: "Question",
    answer: "Reference answer",
    grading: "Grading notes",
    refFig: "Reference figure",
    fig: (n) => `Fig. ${n}`,
    earlier: "↑ Show earlier questions",
    focus: "Single question",
    listView: "Scrolling list",
    singleQuestion: "Single question",
    multipleQuestions: "Scroll view",
    readingViewTitle: (focus) => focus ? "Scroll through many questions on one page" : "Read one question at a time",
    solution: "Solution",
    expandSteps: "Expand all steps",
    collapseStep: "Collapse step",
    expandStep: "Expand step",
    collapseResult: "Collapse result",
    expandResult: "Expand result",
    moreStepActions: "More step actions",
    collapseSteps: "Collapse all steps",
    stepPosition: (n, total) => `Step ${n} / ${total}`,
    resultPosition: "Result",
    readingControls: "Reading controls",
    questionNavigation: "Question navigation",
    listPositionLabel: "Position",
    searchPositionLabel: "Result",
    tabSteps: (n) => n === 1 ? "1 step" : `${num(n)} steps`,
    prevChapterShort: "Prev chapter",
    nextChapterShort: "Next chapter",
    hideSidebar: "Collapse sidebar",
    showSidebar: "Expand sidebar",
    prevCh: "Previous chapter (Shift+←)",
    nextCh: "Next chapter (Shift+→)",
    gotoTitle: "Enter a list position or a textbook problem number",
    chapter: (n) => `Ch. ${n}`,
    exercise: (e) => `Problem ${e}`,
    chapterNeedsBook: "Pick one book (Razavi, Gray or Allen) to step by chapter",
    detailed: "Detailed solution",
    studyMode: "Hide answers",
    studyModeTitle: "Answers stay hidden until you reveal them",
    solutionHidden: "Solution hidden.",
    revealSolution: "Reveal solution",
    hideSolution: "Hide solution",
    export: "Export",
    exportPrint: "Print / save PDF",
    exportMarkdown: "Copy Markdown",
    exportZip: "Download Markdown with images (.zip)",
    exportZipPending: "Preparing Markdown and images…",
    exportZipReady: "Select Extract All, then open the Markdown file alongside its images.",
    exportZipFailed: "Could not package Markdown and images. Try again.",
    exportTitle: "Export this question",
    copiedFormula: "Formula LaTeX copied.",
    copiedMarkdown: "Question Markdown copied.",
    copyFormula: "Copy formula LaTeX",
    copyFailed: "Could not copy the formula.",
    markdownCopyFailed: "Could not copy the question.",
    unreviewed: "Unreviewed",
    reviewed: "Reviewed",
    reviewer: (name) => `Reviewer: ${name}`,
    reviewerAi: (model) => ` with ${model}`,
    versionUnverified: "Version unverified",
    revisionHistory: "Revision history",
    historyGithub: "View file history on GitHub ↗",
    historyNote: "Each review applies to the version checked at the time. Times are local.",
    historyUnavailable: "File history is available on GitHub.",
    historyEmpty: "No revisions recorded yet.",
    historyCommit: "Content revision",
    historyAdded: "Content added",
    historyLink: (id) => `View commit ${id} on GitHub`,
    historyParts: { question: "Question", answer: "Reference answer / grading", detailed: "Detailed solution", figures: "Figures", other: "Other files" },
    historyStatus: { APPROVED: "Approved by a reviewer", NEEDS_REVISION: "Revision requested", IN_REVIEW: "In review", UNREVIEWED: "Marked unreviewed" },
    feedback: "Report a problem",
    feedbackPrompt: "Describe the problem",
    feedbackArea: "Where is the problem?",
    feedbackSnapshot: "Source at the reported version",
    feedbackType: "What kind of problem is it?",
    feedbackTypeHint: "Choose the closest match. You can explain the details below.",
    feedbackConceptual: "Answer or conceptual error",
    feedbackMath: "Formula, calculation, or unit error",
    feedbackFigure: "Circuit diagram, plot, or image error",
    feedbackTranslation: "English and Chinese do not match",
    feedbackFormatting: "Formatting, formula display, or link problem",
    feedbackOther: "Other",
    feedbackQuestion: "Question or question figure",
    feedbackAnswer: "Reference answer",
    feedbackDetailed: "Detailed solution",
    feedbackGrading: "Grading notes",
    feedbackNotice: "This opens a public GitHub Issue. Your report is reviewed by maintainers and does not change the answer’s review status automatically.",
    feedbackContinue: "Continue to GitHub",
    bookName: { razavi: "Razavi", gray: "Gray", allen: "Allen" },
  },
  zh: {
    sub: "Razavi · Gray · Allen 教材习题",
    settings: "设置",
    browse: "浏览",
    switchLang: "Switch to English",
    search: "搜索 ID、题号或题目（/）",
    searchLabel: "搜索题目",
    searchResults: "搜索结果",
    searchCount: (n) => `找到 ${n} 道题`,
    searchParent: "未单独收录的子题会显示对应整题。",
    searchIndexLoading: "正在加载题干索引…",
    searchIndexFailed: "题干索引加载失败。",
    searchMore: "显示更多",
    searchRetry: "重试搜索",
    searchOutside: "当前筛选范围之外有匹配的题目。",
    searchAll: "清除筛选并搜索全部教材",
    sideWidth: "侧边栏宽度",
    analytics: "访问统计",
    privacy: "隐私",
    themeLabel: "主题",
    themeToggle: "切换深浅色主题",
    themeDark: "深色",
    themeLight: "浅色",
    sideWidthTitle: "拖动调整宽度，双击恢复默认",
    book: "教材",
    chapterPicker: "章节",
    allChapters: "全部章节",
    chapterQuestion: "本章题目",
    difficulty: "难度",
    hintBrowse: "快捷键：← → 翻题 · R 随机 · / 搜索",
    navigationButton: "目录 / 搜索",
    navigationTitle: "目录与搜索",
    closeNavigation: "关闭目录",
    backToReading: "返回阅读",
    randomQuestion: "随机一道题",
    shortcutsButton: "快捷键",
    shortcuts: "键盘快捷键",
    closeShortcuts: "关闭快捷键说明",
    shortcutTyping: "输入文字时，不会触发翻题或随机跳题。",
    shortcutQuestion: "上一题 / 下一题",
    shortcutChapter: "上一章 / 下一章",
    shortcutSearch: "聚焦搜索框",
    shortcutHelp: "打开快捷键说明",
    shortcutEscape: "关闭弹窗或图片",
    prev: "上一题 (←)",
    next: "下一题 (→)",
    randomTitle: "随机一道题 (R)",
    loading: "加载中…",
    loadFailed: "加载失败。",
    indexFailed: "题库加载失败，请刷新重试。",
    noMatch: "没有符合条件的题目。",
    reviewedOnly: "仅看已审核",
    noReviewed: "当前条件下暂无已审核题目。",
    clearReviewed: "取消审核筛选",
    questionNotFound: "未找到题目",
    bookAll: "全部（按顺序）",
    bookRandom: "随机",
    all: "全部",
    easy: "简单",
    medium: "中等",
    hard: "困难",
    simulation: "仿真类习题",
    labsOnly: "仅看可在线仿真的题目",
    noLabs: "当前条件下暂无可在线仿真的题目。",
    clearLabs: "取消在线仿真筛选",
    collections: "我的题单",
    favorites: "收藏",
    newCollection: "新建题单",
    collectionName: "题单名称",
    collectionNamePh: "例如：差分对复习",
    collectionCreate: "创建题单",
    collectionRename: "重命名题单",
    collectionEdit: "编辑题单",
    collectionPicker: "加入题单",
    collectionPickerHint: "选择要加入的题单。",
    collectionPickerEmpty: "先创建一个题单来整理题目。",
    collectionPickerNew: "新建题单",
    collectionSave: "保存",
    collectionCancel: "取消",
    collectionDelete: "删除题单",
    collectionDeleteConfirm: (name) => `确定删除“${name}”？题目本身不会被删除。`,
    collectionDuplicate: "已经有同名题单了。",
    collectionNameRequired: "请输入题单名称。",
    favoriteAdd: "加入收藏",
    favoriteRemove: "取消收藏",
    favoriteAdded: "已加入收藏",
    favoriteRemoved: "已取消收藏",
    collectionAdded: "已加入题单",
    collectionRemoved: "已移出题单",
    noCollectionQuestions: "这个题单还没有题目。",
    closeDialog: "关闭",
    question: "题目",
    answer: "参考答案",
    grading: "评分说明",
    refFig: "参考图",
    fig: (n) => `图 ${n}`,
    earlier: "↑ 显示前面的题",
    focus: "单题阅读",
    listView: "连续浏览",
    singleQuestion: "单题阅读",
    multipleQuestions: "滚动浏览",
    readingViewTitle: (focus) => focus ? "在一页里连续滚动看多道题" : "一次只看一道题",
    solution: "解答",
    expandSteps: "全部展开",
    collapseStep: "收起这一步",
    expandStep: "展开这一步",
    collapseResult: "收起结论",
    expandResult: "展开结论",
    moreStepActions: "更多步骤操作",
    collapseSteps: "全部收起",
    stepPosition: (n, total) => `第 ${n} / ${total} 步`,
    resultPosition: "结论",
    readingControls: "阅读控制",
    questionNavigation: "题目导航",
    listPositionLabel: "序号",
    searchPositionLabel: "结果",
    tabSteps: (n) => `${num(n)} 步`,
    prevChapterShort: "上一章",
    nextChapterShort: "下一章",
    hideSidebar: "收起侧边栏",
    showSidebar: "展开侧边栏",
    prevCh: "上一章 (Shift+←)",
    nextCh: "下一章 (Shift+→)",
    gotoTitle: "输入列表序号或教材题号后按回车",
    chapter: (n) => `第 ${n} 章`,
    exercise: (e) => `习题 ${e}`,
    chapterNeedsBook: "先选一本书（Razavi、Gray 或 Allen）才能按章跳转",
    detailed: "详细步骤",
    studyMode: "先藏答案",
    studyModeTitle: "先自己做，答案点开才显示",
    solutionHidden: "答案已隐藏。",
    revealSolution: "揭晓答案",
    hideSolution: "隐藏答案",
    export: "导出",
    exportPrint: "打印 / 保存 PDF",
    exportMarkdown: "复制 Markdown",
    exportZip: "下载 Markdown（含图片，ZIP）",
    exportZipPending: "正在打包 Markdown 和图片…",
    exportZipReady: "请先全部解压，再打开与图片同目录的 Markdown 文件。",
    exportZipFailed: "Markdown 和图片打包失败，请重试。",
    exportTitle: "导出这道题",
    copiedFormula: "公式 LaTeX 已复制。",
    copiedMarkdown: "题目 Markdown 已复制。",
    copyFormula: "复制公式 LaTeX",
    copyFailed: "公式复制失败。",
    markdownCopyFailed: "题目复制失败。",
    unreviewed: "未审核",
    reviewed: "已审核",
    reviewer: (name) => `审核人: ${name}`,
    reviewerAi: (model) => `, ${model}`,
    versionUnverified: "版本未核实",
    revisionHistory: "修订历史",
    historyGithub: "在 GitHub 查看文件历史 ↗",
    historyNote: "每次审核仅对应当时的版本。时间按本地时区显示。",
    historyUnavailable: "文件修订记录可前往 GitHub 查看。",
    historyEmpty: "暂无修订记录。",
    historyCommit: "内容修订",
    historyAdded: "新增内容",
    historyLink: (id) => `在 GitHub 查看提交 ${id}`,
    historyParts: { question: "题干", answer: "参考答案与评分说明", detailed: "详细步骤", figures: "配图", other: "其他文件" },
    historyStatus: { APPROVED: "人工审核通过", NEEDS_REVISION: "需要修订", IN_REVIEW: "审核中", UNREVIEWED: "标为未审核" },
    feedback: "反馈此题",
    feedbackPrompt: "请描述你发现的问题",
    feedbackArea: "问题在哪个部分？",
    feedbackSnapshot: "反馈时的题目快照",
    feedbackType: "问题大致属于哪一类？",
    feedbackTypeHint: "选择最接近的一项，具体情况可以在下面说明。",
    feedbackConceptual: "答案或概念错误",
    feedbackMath: "公式、计算或单位错误",
    feedbackFigure: "电路图、曲线或图片错误",
    feedbackTranslation: "中英文内容不一致",
    feedbackFormatting: "排版、公式显示或链接问题",
    feedbackOther: "其他问题",
    feedbackQuestion: "题目或题图",
    feedbackAnswer: "参考答案",
    feedbackDetailed: "详细步骤",
    feedbackGrading: "评分说明",
    feedbackNotice: "这会打开一个公开的 GitHub Issue。反馈由维护者核对，不会自动改变答案的审核状态。",
    feedbackContinue: "前往 GitHub 提交",
    bookName: { razavi: "Razavi", gray: "Gray", allen: "Allen" },
  },
};

// "all" walks the three books in their order (→ is the next question);
// "random" is the same questions shuffled.
const BOOKS = [
  { key: "all", label: "bookAll" },
  { key: "random", label: "bookRandom" },
  { key: "razavi" },
  { key: "gray" },
  { key: "allen" },
];
const LEVELS = ["all", "easy", "medium", "hard", "simulation"];
const FEEDBACK_CATEGORIES = [
  { key: "conceptual", label: "feedbackConceptual" },
  { key: "math", label: "feedbackMath" },
  { key: "figure", label: "feedbackFigure" },
  { key: "translation", label: "feedbackTranslation" },
  { key: "formatting", label: "feedbackFormatting" },
  { key: "other", label: "feedbackOther" },
];
const FEEDBACK_AREAS = [
  { key: "question", label: "feedbackQuestion", selector: ".q-question" },
  { key: "answer", label: "feedbackAnswer", selector: ".q-answer" },
  { key: "detailed", label: "feedbackDetailed", selector: ".q-steps" },
  { key: "grading", label: "feedbackGrading", selector: ".grading .md" },
];

const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* private window */ } },
};
// Remove credentials and review metadata left by older versions.
try {
  for (const key of ["ab.key", "ab.client", "ab.mineIds", "ab.author"]) localStorage.removeItem(key);
} catch { /* storage unavailable */ }

const params = new URLSearchParams(location.search);
// A link's ?lang= wins, then the reader's last choice; English otherwise.
const preferredLang = store.get("ab.lang") || store.get("analog-bibles-lang");
let lang = ["en", "zh"].includes(params.get("lang")) ? params.get("lang") : preferredLang === "zh" ? "zh" : "en";
const t = (key, ...args) => {
  const value = STRINGS[lang][key];
  return typeof value === "function" ? value(...args) : value;
};
const bookName = (book) => STRINGS[lang].bookName[book] || book;

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const num = (n) => n.toLocaleString("en-US");

const state = {
  all: [],
  shuffled: [],
  scope: BOOKS.some((b) => b.key === params.get("scope")) ? params.get("scope") : "all",
  chapter: params.get("chapter") || "",
  reviewedOnly: params.get("reviewed") === "1",
  labsOnly: params.get("labs") === "1",
  level: LEVELS.includes(params.get("level")) ? params.get("level") : "all",
  collection: params.get("collection") || "",
  collections: window.ABStudyLists?.load?.() || { version: 1, favorites: [], lists: [] },
  search: "",
  // Browse opens one question at a time (question left, answer right); the
  // scrolling list of cards is the alternative, ?view=list.
  focus: params.get("view") !== "list",
  studyMode: params.get("study") === "1" || store.get("ab.studyMode") === "1",
  studyQuestionId: null,
  revealedSolutions: new Set(),
  sidebarClosed: store.get("ab.sidebarClosed") === "1",
  cards: [],
  index: 0,
  ready: false,
  missingQuestionId: null,
};

// ---------- language ----------

// The reader has one look: light paper. A choice saved by an older version is ignored.
function applyTheme() {
  const root = document.documentElement;
  if (root.dataset) root.dataset.theme = "light";
}

function applyLanguage() {
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); el.title = t(el.dataset.i18nPh); });
  $("side-resizer").setAttribute("aria-label", t("sideWidth"));
  $("side-resizer").title = t("sideWidthTitle");
  document.querySelectorAll("[data-i18n-title]").forEach((el) => { el.title = t(el.dataset.i18nTitle); });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  const button = $("lang-switch");
  button.title = t("switchLang");
  button.setAttribute("aria-label", t("switchLang"));
  const brand = document.querySelector(".top .brand");
  if (brand) brand.href = lang === "zh" ? "/zh/" : "/?lang=en";
  applyTheme();
  for (const id of ["study-mode", "mobile-study-mode"]) $(id).setAttribute("aria-pressed", String(state.studyMode));
  applySidebar();
}

function applySidebar() {
  $("side").hidden = state.sidebarClosed && !navigationDialog.open;
  document.body.classList.toggle("sidebar-collapsed", state.sidebarClosed);
  const button = $("sidebar-toggle");
  const label = t(state.sidebarClosed ? "showSidebar" : "hideSidebar");
  button.setAttribute("aria-expanded", String(!state.sidebarClosed));
  button.setAttribute("aria-label", label);
  button.title = label;
}

function setSidebar(closed) {
  state.sidebarClosed = closed;
  store.set("ab.sidebarClosed", closed ? "1" : "0");
  applySidebar();
}

$("sidebar-toggle").addEventListener("click", () => setSidebar(!state.sidebarClosed));

// The sidebar's width: drag its right edge (or ←/→ on it), double-click to reset.
const SIDE_DEFAULT = 260, SIDE_MIN = 180, SIDE_MAX = 480;
function setSideWidth(px, save = true) {
  const value = Math.max(SIDE_MIN, Math.min(SIDE_MAX, Math.round(px)));
  document.documentElement.style?.setProperty("--side-w", `${value}px`);
  $("side-resizer").setAttribute("aria-valuenow", String(value));
  if (save) store.set("ab.sideWidth", String(value));
}
setSideWidth(Number(store.get("ab.sideWidth")) || SIDE_DEFAULT, false);
$("side-resizer").addEventListener("pointerdown", (event) => {
  if (event.button !== 0) return;
  event.preventDefault();
  const handle = event.currentTarget;
  handle.setPointerCapture(event.pointerId);
  handle.classList.add("dragging");
  const left = handle.closest(".sidebar-shell").getBoundingClientRect().left;
  const move = (e) => setSideWidth(e.clientX - left);
  const end = () => {
    handle.classList.remove("dragging");
    handle.removeEventListener("pointermove", move);
    handle.removeEventListener("lostpointercapture", end);
  };
  handle.addEventListener("pointermove", move);
  handle.addEventListener("lostpointercapture", end);
});
$("side-resizer").addEventListener("dblclick", () => setSideWidth(SIDE_DEFAULT));
$("side-resizer").addEventListener("keydown", (event) => {
  const now = Number($("side-resizer").getAttribute("aria-valuenow"));
  const to = { ArrowLeft: now - 20, ArrowRight: now + 20, Home: SIDE_MIN, End: SIDE_MAX }[event.key];
  if (to === undefined) return;
  event.preventDefault();
  event.stopPropagation();
  setSideWidth(to);
});

// Reuse the one real sidebar in the narrow-screen left drawer. Moving it keeps
// input listeners, filters and search text intact without duplicate controls.
let barFollower = 0;
const compactNavigation = window.matchMedia?.("(max-width: 1199px)");
const navigationDialog = $("navigation-dialog");
const shortcutsDialog = $("shortcuts-dialog");
const historyDialog = $("history-dialog");

function updateOverlayState() {
  document.body.classList.toggle("overlay-open", Boolean(document.querySelector("dialog[open]")));
}

function restoreNavigation() {
  const side = $("side");
  if (side.parentElement === $("navigation-content")) document.querySelector(".sidebar-shell").append(side);
  $("navigation-trigger").setAttribute("aria-expanded", "false");
  applySidebar();
  updateOverlayState();
}

function closeNavigation() {
  if (navigationDialog.open) navigationDialog.close();
  restoreNavigation();
}

function openNavigation(focusSearch = false) {
  if (!compactNavigation?.matches) {
    setSidebar(false);
    if (focusSearch) $("search").focus();
    return;
  }
  if (!navigationDialog.open) {
    $("navigation-content").append($("side"));
    $("side").hidden = false;
    navigationDialog.showModal();
    $("navigation-trigger").setAttribute("aria-expanded", "true");
    updateOverlayState();
  }
  (focusSearch ? $("search") : $("navigation-title")).focus({ preventScroll: true });
}

function keepDialogFocus(event, dialog) {
  const controls = [...dialog.querySelectorAll("button, input, textarea, select, a[href], [tabindex]")]
    .filter((node) => node.tabIndex >= 0 && !node.disabled && node.getClientRects().length);
  const first = controls[0], last = controls.at(-1);
  if (!first) return;
  const active = document.activeElement;
  if (!controls.includes(active) || (!event.shiftKey && active === last) || (event.shiftKey && active === first)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
}

function openShortcuts() {
  if (!shortcutsDialog.open) shortcutsDialog.showModal();
  updateOverlayState();
}

$("navigation-trigger").addEventListener("click", () => openNavigation());
$("navigation-close").addEventListener("click", closeNavigation);
$("navigation-done").addEventListener("click", closeNavigation);
navigationDialog.addEventListener("close", restoreNavigation);
$("keyboard-help").addEventListener("click", openShortcuts);
$("shortcuts-close").addEventListener("click", () => shortcutsDialog.close());
shortcutsDialog.addEventListener("close", updateOverlayState);
$("history-close").addEventListener("click", () => historyDialog.close());
historyDialog.addEventListener("close", updateOverlayState);
for (const dialog of [navigationDialog, shortcutsDialog, historyDialog]) {
  dialog.addEventListener("click", (event) => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });
}
compactNavigation?.addEventListener("change", () => {
  if (!compactNavigation.matches && navigationDialog.open) {
    closeNavigation();
    $("sidebar-toggle").focus({ preventScroll: true });
  }
});


// ---------- visitor analytics, as on Analog Canvas ----------
// The homepage shows the public totals. Only the production site counts this
// page load: once, without blocking anything, and never for a browser that asks
// not to be tracked.
function reportPageLoad() {
  if (document.visibilityState === "hidden") return;
  let largestPaint = 0;
  let observer = null;
  try {
    observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) largestPaint = entry.startTime;
    });
    observer.observe({ type: "largest-contentful-paint", buffered: true });
  } catch {
    observer = null;
  }
  const send = () => {
    observer?.disconnect();
    const navigation = performance.getEntriesByType("navigation")[0];
    if (!navigation) return;
    const shown = largestPaint || navigation.loadEventEnd;
    if (!(navigation.responseStart > 0) || !(shown > 0)) return;
    fetch("/api/track/load", {
      method: "POST",
      headers: { "content-type": "application/json" },
      credentials: "same-origin",
      keepalive: true,
      cache: "no-store",
      body: JSON.stringify({ t: Math.round(navigation.responseStart), l: Math.round(shown) }),
    }).catch(() => {});
  };
  // The largest paint settles shortly after load.
  const afterLoad = () => setTimeout(send, 3000);
  if (document.readyState === "complete") afterLoad();
  else addEventListener("load", afterLoad, { once: true });
}

function trackVisit() {
  if (typeof fetch !== "function") return;
  const host = String(location.hostname || "");
  const counted = host === "analog-bibles.tokenzhang.com" || host.endsWith(".workers.dev");
  if (!counted) return;
  // Do Not Track and Global Privacy Control both mean: do not count me.
  if (navigator.doNotTrack === "1" || navigator.globalPrivacyControl === true) return;
  let referrer = "";
  try {
    const from = new URL(document.referrer);
    if (/^https?:$/.test(from.protocol)) referrer = from.origin;
  } catch {
    // Direct visit or opaque referrer.
  }
  const source = (new URLSearchParams(location.search).get("utm_source") ?? "").trim().toLowerCase().slice(0, 40);
  fetch("/api/track", {
    method: "POST",
    headers: { "content-type": "application/json" },
    credentials: "same-origin",
    keepalive: true,
    cache: "no-store",
    body: JSON.stringify({ p: location.pathname, r: referrer, s: source }),
  }).catch(() => {});
  reportPageLoad();
}

$("lang-switch").addEventListener("click", () => {
  lang = lang === "en" ? "zh" : "en";
  store.set("ab.lang", lang);
  store.set("analog-bibles-lang", lang);
  applyLanguage();
  if (state.missingQuestionId !== null) {
    const url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
    renderMissingQuestion();
  } else if (!state.ready) syncUrl();
  else if (state.focus) renderItem();
  else {
    // Pin the current question as earlier cards load at their translated heights.
    renderFeed(state.index);
  }
});

// ---------- data ----------

// The question texts for the search box, fetched the first time someone
// searches (the light index the page starts with leaves them out).
let searchText = null;
let searchLoad = null;
let searchFailed = false;
let searchTextZh = null;
let searchLoadZh = null;
let searchFailedZh = false;
const hasHan = (query) => /\p{Script=Han}/u.test(query);
const bookAliases = {
  razavi: "razavi", 拉扎维: "razavi", 拉札维: "razavi", 拉扎維: "razavi", 拉札維: "razavi",
  gray: "gray", 格雷: "gray",
  allen: "allen", 艾伦: "allen", 艾倫: "allen",
};
const SEARCH_MAX = 256;
const normalizeReference = (value) => value.normalize("NFKC").trim()
  .replace(/[‐‑‒–—−]/g, "-").replace(/\s+/g, " ");
const displayedExercise = (value) => value.replace(/(?:,\s*|\s+\()Fig\.\s+.*$/i, "");
const labelKey = value => value.toLowerCase().replace(/ /g, "");

// Classify before folding case: V and A may be units. A-1 is an appendix, A1 an ID.
function parseQuery(query) {
  const value = normalizeReference(query);
  const id = value.match(/^([rga]) ?(\d{1,3})$/i) || value.match(/^([rg])-(\d{1,3})$/i);
  if (id) return { id: id[1].toLowerCase() + id[2].padStart(3, "0") };
  if (/^(?:gr|al)sim-\d+(?:-\d+)+$/i.test(value)) return { id: value.toLowerCase() };
  if (/^\d+(?:\.\d+)? ?(?:[vVWHFS]|A|K|C|T)$/.test(value)) return null;
  const reference = value.match(/^(?:(razavi|gray|allen|拉[扎札][维維]|格雷|艾[伦倫]) ?(?:· ?)?)?(?:problems? |p\.? ?|[习習][题題] ?|第 ?)?(\d+(?: ?[.-] ?\d+)+|a ?- ?\d+)(.*?) ?[题題]?$/i);
  if (!reference) return null;
  const [, alias, rawNumber, rest] = reference;
  const book = bookAliases[alias?.toLowerCase()];
  const number = labelKey(rawNumber);
  let suffix = labelKey(rest);
  if (/^[a-z]$/.test(suffix)) suffix = "(" + suffix + ")";
  if (!suffix) return { book, number };
  if (/^(?:\([a-z]+\))+$/.test(suffix)) return { book, number, suffix };
  if (/^[,(]/.test(suffix)) return { book, label: number + suffix };
  return null;
}

// Build groups once per metadata index. Keep explicit figure/circuit labels
// separate from the prefix tree of textbook numbers and nested subparts.
let referenceIndex;
function referenceGroups(index) {
  if (referenceIndex?.index === index) return referenceIndex;
  const groups = new Map();
  const whole = new Map();
  function add(map, key, q) {
    if (!map.has(key)) map.set(key, new Set());
    map.get(key).add(q);
  }
  for (const q of index) {
    const label = labelKey(normalizeReference(q.ex || ""));
    const number = label.match(/^(?:\d+(?:[.-]\d+)+|a-\d+)/)?.[0];
    if (!number) continue;
    add(groups, label, q);
    add(groups, number, q);
    if (label === number) add(whole, number, q);
    let prefix = number;
    for (const part of label.slice(number.length).matchAll(/\([a-z]+\)/g)) {
      if (part.index !== prefix.length - number.length) break;
      prefix += part[0];
      add(groups, prefix, q);
    }
  }
  referenceIndex = { index, groups, whole };
  return referenceIndex;
}

let referenceCache;
function searchReference(query, index = state.all) {
  if (referenceCache?.query === query && referenceCache.index === index) return referenceCache.reference;
  const reference = query && query.length <= SEARCH_MAX ? parseQuery(query) : null;
  if (reference && !reference.id) {
    const { groups, whole } = referenceGroups(index);
    const { label, number, suffix = "" } = reference;
    reference.exact = groups.get(label || number + suffix);
    if (/^\([a-z]\)$/.test(suffix)) {
      const books = new Set(Array.from(reference.exact || [], q => q.book));
      reference.parents = new Set(Array.from(whole.get(number) || []).filter(q => !books.has(q.book)));
    }
  }
  referenceCache = { query, index, reference };
  return reference;
}

// Plain text only. Snippets still go through esc() at the HTML boundary.
const mathSymbols = new Map(Object.entries({
  mu: "μ", Omega: "Ω", omega: "ω", alpha: "α", beta: "β", gamma: "γ",
  pi: "π", lambda: "λ", Delta: "Δ", sigma: "σ", approx: "≈", times: "×",
  cdot: "·", le: "≤", ge: "≥", leq: "≤", geq: "≥", pm: "±", infty: "∞",
}));
function plainSearchText(raw) {
  return raw.normalize("NFKC")
    .replace(/^#[^\r\n]*[\r\n]+/, "")
    .replace(/^[ \t]*#{1,6}[ \t]+/gm, "").replace(/\*\*/g, "")
    .replace(/!?\[([^\]\n]{1,256})\]\([^)\n]*\)/g, "$1")
    // Preserve token boundaries in fractions and implicit products such as
    // g_mR_D. Handle a nested subscript without evaluating arbitrary TeX.
    .replace(/\\d?frac\{((?:[^{}]|\{[^{}]*\})*)\}\{((?:[^{}]|\{[^{}]*\})*)\}/g, "($1)/($2)")
    .replace(/\\(?:d?frac|overline|bar)\b/g, " ").replace(/\}\{/g, "} {")
    .replace(/(\d)(?=[a-zA-Z]_)/g, "$1 ")
    .replace(/([gG]_m|\})(?=[a-zA-Z]|\\Delta)/g, "$1 ")
    .replace(/\\(?:mathrm|text|mathit|mathbf|operatorname|left|right|displaystyle)\b/g, "")
    .replace(/\\[ ,;:!]|\\(?:quad|qquad)\b/g, " ")
    .replace(/\\([a-zA-Z]+)/g, (_, name) => mathSymbols.get(name) || name)
    .replace(/[$\\{}\x60]/g, "").replace(/\s+/g, " ").trim();
}

// Keep the vocabulary small and explicit. Aliases never generate regexes.
function searchKey(line) {
  return line
    .replace(/\b([vig])_(?=[a-z0-9])/gi, "$1")
    .replace(/([a-zA-Z])[‐‑‒–—-](?=[a-zA-Z])/g, "$1 ")
    .replace(/(\d) ?([fpnuμmkMG]?) ?(Hz|ohms?|Ω|[VAFWsHm])(?![a-z])/gi, (_, n, prefix, unit) => {
      const scale = prefix === "M" ? "mega" : prefix === "u" ? "μ" : prefix;
      return n + " " + scale + (/^(?:Ω|ohms?)$/i.test(unit) ? "ohm" : unit);
    })
    .toLowerCase()
    .replace(/\b(mosfet|nmos|pmos|bjt|amp|transistor|amplifier|capacitor|resistor|circuit|stage|pair)s\b/g, "$1")
    .replace(/差[動动][對对]|差分對/g, "差分对")
    .replace(/運算放大器/g, "运算放大器")
    .replace(/跨導/g, "跨导").replace(/小信號/g, "小信号")
    .replace(/(\p{Script=Han}) | (?=\p{Script=Han})/gu, "$1")
    .replace(/\s+/g, " ").trim();
}

const documents = new WeakMap();
function searchDocument(q, chinese) {
  const raw = chinese ? searchTextZh?.[q.id] : q.t ?? searchText?.[q.id];
  if (typeof raw !== "string") return null;
  if (!documents.has(q)) documents.set(q, {});
  const cache = documents.get(q);
  const language = chinese ? "zh" : "en";
  if (cache[language]?.raw !== raw) {
    const line = plainSearchText(raw);
    cache[language] = { raw, line, key: searchKey(line) };
  }
  return cache[language];
}

// Expand only whole queries. Replacing phrases in documents would hide
// "common mode" inside "common mode rejection ratio", for example.
const searchAliases = new Map();
for (const group of [
  ["op amp", "opamp", "opamps", "operational amplifier"],
  ["cmrr", "common mode rejection ratio"],
  ["gbw", "gbwp", "gain bandwidth product"],
  ["运放", "運放", "运算放大器"],
]) {
  for (const key of group) searchAliases.set(key, group);
}
// The generic device term includes both polarities, never the reverse.
searchAliases.set("mos管", ["mos管", "nmos管", "pmos管"]);

let textQuery;
function currentTextQuery() {
  if (textQuery?.query !== state.search) {
    const query = state.search;
    const key = query.length <= SEARCH_MAX ? searchKey(plainSearchText(query)) : "";
    textQuery = { query, terms: searchAliases.get(key) || [key], chinese: hasHan(query), offsets: new WeakMap() };
  }
  return textQuery;
}

function findTerm(text, key) {
  if (!key) return -1;
  const word = /[a-z0-9α-ω]/;
  for (let i = text.indexOf(key); i >= 0; i = text.indexOf(key, i + 1)) {
    const end = i + key.length;
    if (word.test(key[0]) && word.test(text.charAt(i - 1))) continue;
    if (word.test(key.at(-1)) && word.test(text.charAt(end))) continue;
    if (/^\d/.test(key) && text[i - 1] === "." && /\d/.test(text[i - 2])) continue;
    if (/\d$/.test(key) && text[end] === "." && /\d/.test(text[end + 1])) continue;
    return i;
  }
  return -1;
}

function matchOffset(doc) {
  if (!doc) return -1;
  const { offsets, terms } = currentTextQuery();
  if (!offsets.has(doc)) {
    let first = -1;
    for (const term of terms) {
      const at = findTerm(doc.key, term);
      if (at >= 0 && (first < 0 || at < first)) first = at;
    }
    offsets.set(doc, first);
  }
  return offsets.get(doc);
}

function searchMatches(q) {
  if (!state.search) return true;
  const reference = searchReference(state.search, state.all.length ? state.all : [q]);
  if (reference?.id) return q.id.toLowerCase() === reference.id;
  if (reference) {
    if (reference.book && reference.book !== q.book) return false;
    return Boolean(reference.exact?.has(q) || reference.parents?.has(q));
  }
  return matchOffset(searchDocument(q, currentTextQuery().chinese)) >= 0;
}

function loadSearch(chinese = false) {
  const url = chinese ? window.AB?.searchZh : window.AB?.search;
  const loaded = chinese ? searchTextZh : searchText;
  const loading = chinese ? searchLoadZh : searchLoad;
  if (loaded || loading || !url) return loading;
  const signal = typeof AbortSignal !== "undefined" ? AbortSignal.timeout?.(20000) : undefined;
  const pending = fetch(url, { signal })
    .then((response) => {
      if (!response.ok) throw new Error(`Search index: ${response.status}`);
      return response.json();
    })
    .then((texts) => {
      if (!texts || typeof texts !== "object" || Array.isArray(texts) ||
          state.all.some(q => typeof texts[q.id] !== "string")) {
        throw new Error("Incomplete search index");
      }
      if (chinese) {
        searchTextZh = texts;
        searchFailedZh = false;
      } else {
        searchText = texts;
        searchFailed = false;
      }
    }).catch(() => {
      if (chinese) searchFailedZh = true;
      else searchFailed = true;
    })
    .finally(() => {
      if (chinese) searchLoadZh = null;
      else searchLoad = null;
      if (state.ready && state.search && !searchReference(state.search) && hasHan(state.search) === chinese) {
        refilter(pendingSearchId || state.cards[state.index]?.id);
        if (chinese ? searchTextZh : searchText) pendingSearchId = undefined;
        render(state.index);
      }
    });
  if (chinese) searchLoadZh = pending;
  else searchLoad = pending;
  return pending;
}

// All Markdown for a question version shares one cached request.
const bundles = new Map();
function bundle(q, priority = "auto") {
  if (!q.v) return Promise.resolve(null);
  const url = `/b/${encodeURIComponent(q.id)}.${encodeURIComponent(q.v)}.json`;
  if (!bundles.has(url)) {
    const pending = getJSON(url, { priority }).then((files) => {
      const required = ["instruction.md", "golden_solution.md"];
      if (q.sol) required.push("detailed_solution.md");
      if (q.zh) required.push(...required.map((file) => file.replace(/\.md$/, ".zh.md")));
      return required.every((file) => typeof files?.[file] === "string") ? files : null;
    }).catch(() => null).then((files) => {
      if (!files) bundles.delete(url);
      return files;
    });
    bundles.set(url, pending);
  }
  return bundles.get(url);
}

function asset(q, file) {
  const id = encodeURIComponent(q.id);
  const name = encodeURIComponent(file);
  if (q.v && q.versionedImages && /\.(?:png|svg)$/i.test(file)) {
    return `/b/${id}.${encodeURIComponent(q.v)}/${name}`;
  }
  return `/q/${id}/${name}`;
}

async function getJSON(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) throw new Error(`${url}: ${response.status}`);
  return response.json();
}

function shuffle(list) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const chapterOf = (q) => `${q.book}:${q.ch}`;

function matches(q, { scope = state.scope, level = state.level, chapter = state.chapter,
  reviewedOnly = state.reviewedOnly, labsOnly = state.labsOnly, collection = state.collection } = {}) {
  if (scope !== "random" && scope !== "all" && q.book !== scope) return false;
  if (chapter && chapterOf(q) !== chapter) return false;
  if (reviewedOnly && q.reviewStatus !== "APPROVED") return false;
  if (labsOnly && !q.sim) return false;
  if (level !== "all" && q.level !== level) return false;
  if (collection === "favorites" && !state.collections.favorites.includes(q.id)) return false;
  if (collection && collection !== "favorites") {
    const list = state.collections.lists.find((item) => item.id === collection);
    if (!list || !list.questionIds.includes(q.id)) return false;
  }
  return searchMatches(q);
}

function refilter(keepId) {
  const base = state.scope === "random" ? state.shuffled : state.all;
  state.cards = base.filter((q) => matches(q));
  const at = keepId ? state.cards.findIndex((q) => q.id === keepId) : -1;
  state.index = at >= 0 ? at : 0;
}

// ---------- markdown + math ----------

function renderMarkdown(text) {
  const sanitizer = window.DOMPurify;
  if (!sanitizer?.isSupported) return `<p>${esc(text)}</p>`;
  const { src, maths } = readerMath.extract(text);
  const html = window.marked ? window.marked.parse(src) : `<p>${esc(src)}</p>`;
  const renderedHtml = html.replace(/<!--[\s\S]*?-->|<(?:[^"'<>]|"[^"]*"|'[^']*')+>|@@MATH(\d+)@@/g, (part, i) => {
    // Keep math in image descriptions and other HTML attributes as text.
    if (i === undefined) return part.replace(/@@MATH(\d+)@@/g, (_, j) => esc(maths[Number(j)].tex));
    const { tex, display } = maths[Number(i)];
    let rendered;
    try {
      rendered = readerMath.render(window.katex, tex, display);
    } catch {
      rendered = esc(display ? `$$${tex}$$` : `$${tex}$`);
    }
    const className = display ? "formula-display" : "formula-inline";
    const label = esc(t("copyFormula"));
    return `<span class="${className}">${rendered}<button type="button" class="formula-copy-button" data-formula-tex="${esc(tex)}" aria-label="${label}" title="${label}"></button></span>`;
  });
  // Sanitize the final HTML, including attributes restored during math rendering.
  return sanitizer.sanitize(renderedHtml, {
    USE_PROFILES: { html: true, mathMl: true, svg: true },
    FORBID_TAGS: ["style", "form", "input", "select", "textarea"],
  });
}

// Keep only sanitized markup, never live controls, scroll positions or open folds.
const recentMarkdown = new Map();
function cardMarkup(text) {
  const key = lang + ":" + text;
  const html = recentMarkdown.get(key) ?? renderMarkdown(text);
  recentMarkdown.delete(key);
  recentMarkdown.set(key, html);
  if (recentMarkdown.size > 24) recentMarkdown.delete(recentMarkdown.keys().next().value);
  return html;
}

function renderCardMarkdown(box, text, q) {
  const template = document.createElement("template");
  template.innerHTML = cardMarkup(text);
  if (q.versionedImages) {
    const prefix = `/q/${encodeURIComponent(q.id)}/`;
    for (const img of template.content.querySelectorAll("img[src]")) {
      const src = img.getAttribute("src");
      if (src.startsWith(prefix)) img.src = asset(q, src.slice(prefix.length));
    }
  }
  box.replaceChildren(template.content);
}

// The answer file: its title, the answer, then the grading notes.
function splitSolution(text) {
  const heading = /^##[ \t]+(?:Grading notes|评分说明)[ \t]*(?:\r?\n|$)/m.exec(text);
  const body = (heading ? text.slice(0, heading.index) : text)
    .replace(/^#[ \t]+[^\r\n]*(?:\r?\n|$)/, "")
    .replace(/^## Reference answer\s*\n/m, "");
  return { body, grading: heading ? text.slice(heading.index + heading[0].length) : "" };
}

// ---------- sidebar ----------

const SEARCH_PAGE_SIZE = 12;
let searchLimit = SEARCH_PAGE_SIZE;

function searchMessage() {
  const chinese = hasHan(state.search);
  const usesLazyIndex = chinese ? window.AB?.searchZh : state.all[0]?.t === undefined && window.AB?.search;
  const reference = searchReference(state.search);
  if (state.search && usesLazyIndex && !reference) {
    if (chinese ? searchLoadZh : searchLoad) return t("searchIndexLoading");
    if (chinese ? searchFailedZh : searchFailed) return t("searchIndexFailed");
  }
  if (!state.cards.length && state.search && state.all.some(searchMatches)) return t("searchOutside");
  if (!state.cards.length && state.search) return t("noMatch");
  if (!state.cards.length && state.labsOnly) return t("noLabs");
  if (!state.cards.length && state.collection) return t("noCollectionQuestions");
  if (!state.cards.length) return t(state.reviewedOnly ? "noReviewed" : "noMatch");
  const count = t("searchCount", num(state.cards.length));
  const includesParent = reference?.parents && state.cards.some(q => reference.parents.has(q));
  return includesParent ? count + " · " + t("searchParent") : count;
}

function emptyResults() {
  const message = searchMessage();
  if (message === t("searchOutside")) {
    if (state.reviewedOnly && state.all.some(q => matches(q, { reviewedOnly: false }))) {
      return `<p class="empty">${message} <button type="button" class="btn" id="clear-reviewed">${t("clearReviewed")}</button></p>`;
    }
    if (state.labsOnly && state.all.some(q => matches(q, { labsOnly: false }))) {
      return `<p class="empty">${message} <button type="button" class="btn" id="clear-labs">${t("clearLabs")}</button></p>`;
    }
    return `<p class="empty">${message} <button type="button" class="btn" id="clear-search-filters">${t("searchAll")}</button></p>`;
  }
  if (state.labsOnly && message === t("noLabs")) {
    return `<p class="empty">${message} <button type="button" class="btn" id="clear-labs">${t("clearLabs")}</button></p>`;
  }
  const clear = state.reviewedOnly && message === t("noReviewed")
    ? ` <button type="button" class="btn" id="clear-reviewed">${t("clearReviewed")}</button>` : "";
  return `<p class="empty">${message}${clear}</p>`;
}

function excerptAt(line, at) {
  const end = at + 100;
  return `${at ? "…" : ""}${line.slice(at, end)}${line.length > end ? "…" : ""}`;
}

function searchExcerpt(q) {
  const reference = searchReference(state.search);
  const doc = searchDocument(q, reference ? lang === "zh" : hasHan(state.search));
  if (!doc) return "";
  return excerptAt(doc.line, reference ? 0 : Math.max(0, matchOffset(doc) - 24));
}

// Reference matching only needs metadata. Share the reader's bilingual
// bundles for visible snippets when no keyword index is cached.
async function fillReferenceExcerpt(button, q, currentId) {
  const files = await bundle(q, q.id === currentId ? "auto" : "low");
  if (!files || !button.isConnected) return;
  const raw = lang === "zh" ? files["instruction.zh.md"] || files["instruction.md"] : files["instruction.md"];
  const excerpt = document.createElement("span");
  excerpt.className = "search-excerpt";
  excerpt.textContent = excerptAt(plainSearchText(raw), 0);
  button.append(excerpt);
}

function renderSearchResults() {
  $("search-results").hidden = !state.search;
  if (!state.search) return;
  const list = $("search-matches");
  const focused = document.activeElement?.dataset?.searchId;
  const message = searchMessage();
  if ($("search-status").textContent !== message) $("search-status").textContent = message;
  const results = state.cards.slice(0, searchLimit);
  const currentId = state.cards[state.index]?.id;
  if (currentId && state.index >= searchLimit) results.push(state.cards[state.index]);
  list.innerHTML = results.map((q) => {
    const title = problemTitle(q);
    const excerpt = searchExcerpt(q);
    return `<li><button type="button" class="search-match" data-search-id="${esc(q.id)}"${q.id === currentId ? ' aria-current="true"' : ""}>
      <strong>${esc(title)}</strong> <span class="search-match-id">${esc(q.id)}</span>
      ${excerpt ? `<span class="search-excerpt">${esc(excerpt)}</span>` : ""}
    </button></li>`;
  }).join("");
  if (searchReference(state.search)) {
    list.querySelectorAll("button").forEach((button, i) => {
      if (!button.querySelector(".search-excerpt")) fillReferenceExcerpt(button, results[i], currentId);
    });
  }
  if (focused) [...list.querySelectorAll("button")].find((button) => button.dataset.searchId === focused)?.focus({ preventScroll: true });
  $("search-more").hidden = state.cards.length <= searchLimit;
  $("search-retry").hidden = message !== t("searchIndexFailed");
  $("search-all").hidden = message !== t("searchOutside");
}

function updateSearchCurrent() {
  if (!state.search) return;
  const currentId = state.cards[state.index]?.id;
  const results = $("search-matches");
  if ((state.index >= searchLimit || results.children.length > searchLimit) &&
      results.querySelector('[aria-current="true"]')?.dataset.searchId !== currentId) {
    renderSearchResults();
    return;
  }
  results.querySelector('[aria-current="true"]')?.removeAttribute("aria-current");
  results.querySelector(`[data-search-id="${currentId}"]`)?.setAttribute("aria-current", "true");
}

function chapterChoices() {
  const chapters = new Map();
  if (state.scope === "random") return chapters;
  for (const q of state.all) {
    if (state.scope !== "all" && q.book !== state.scope) continue;
    const key = chapterOf(q);
    if (!chapters.has(key)) chapters.set(key, { book: q.book, chapter: q.ch, count: 0 });
    if (matches(q, { chapter: "" })) chapters.get(key).count++;
  }
  return chapters;
}

function renderChapterPicker() {
  const select = $("chapter-select");
  const choices = chapterChoices();
  select.replaceChildren(new Option(t("allChapters"), ""));
  for (const [key, { book, chapter, count }] of choices) {
    const titles = window.AB?.chapterTitles?.[book]?.[chapter];
    const title = titles?.[lang === "zh" ? 0 : 1];
    const name = t("chapter", chapter) + (title ? ` · ${title}` : "");
    const label = state.scope === "all" ? `${bookName(book)} · ${name}` : name;
    const option = new Option(`${label} (${num(count)})`, key);
    option.disabled = !count && key !== state.chapter;
    select.add(option);
  }
  select.value = state.chapter;
  select.disabled = !choices.size;
  const trigger = $("chapter-select-trigger");
  const menu = $("chapter-select-menu");
  const selected = [...select.options].find((option) => option.value === select.value) || select.options[0];
  trigger.disabled = select.disabled;
  trigger.querySelector(".custom-select-value").textContent = selected?.textContent || t("allChapters");
  trigger.setAttribute("aria-label", selected?.textContent || t("allChapters"));
  trigger.setAttribute("aria-expanded", String(!menu.hidden));
  menu.innerHTML = [...select.options].map((option) =>
    `<button type="button" role="option" class="custom-select-option${option.value === select.value ? " is-selected" : ""}" data-chapter-value="${esc(option.value)}"${option.disabled ? " disabled" : ""} aria-selected="${option.value === select.value}">${esc(option.textContent)}</button>`
  ).join("");

  const questions = $("chapter-question");
  $("chapter-questions").hidden = !state.chapter;
  questions.replaceChildren(...(state.chapter ? state.cards.map(q =>
    new Option(`${t("exercise", displayedExercise(q.ex))} · ${q.id}`, q.id)) : []));
  questions.disabled = !state.chapter || !state.cards.length;
}

function renderSide() {
  const row = (key, label, on, count, kind) =>
    `<button type="button" class="row${on ? " on" : ""}" data-kind="${kind}" data-key="${key}">` +
    `<span>${esc(label)}</span><span class="n">${num(count)}</span></button>`;
  $("scopes").innerHTML = BOOKS.map((b) =>
    row(b.key, b.label ? t(b.label) : bookName(b.key), b.key === state.scope,
      state.all.filter((q) => matches(q, { scope: b.key, chapter: b.key === state.scope ? state.chapter : "" })).length, "scope")).join("");
  $("levels").innerHTML = LEVELS.map((l) =>
    row(l, t(l), l === state.level, state.all.filter((q) => matches(q, { level: l })).length, "level")).join("");
  renderCollections();
  $("labs-only").disabled = false;
  $("labs-only").checked = state.labsOnly;
  $("labs-count").textContent = num(state.cards.filter(q => q.sim).length);
  $("reviewed-only").disabled = false;
  $("reviewed-only").checked = state.reviewedOnly;
  $("reviewed-count").textContent = num(state.cards.filter(q => q.reviewStatus === "APPROVED").length);
  renderChapterPicker();
  renderSearchResults();
}

function collectionCount(collection) {
  return state.all.filter((q) => matches(q, { collection })).length;
}

function collectionIcon(add = false) {
  return `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 6h10M4 10h10M4 14h10"/>${add ? '<path d="M18 14v6M15 17h6"/>' : ""}</svg>`;
}

function favoriteIcon(filled = false) {
  return `<svg viewBox="0 0 24 24" width="16" height="16" fill="${filled ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="m12 3.8 2.55 5.17 5.71.83-4.13 4.03.98 5.69L12 16.84l-5.11 2.68.98-5.69L3.74 9.8l5.71-.83L12 3.8Z"/></svg>`;
}

function renderCollections() {
  const favoriteOn = state.collection === "favorites";
  const favorite = `<button type="button" class="row collection-row${favoriteOn ? " on" : ""}" data-kind="collection" data-key="favorites">
    <span class="collection-label"><span class="collection-icon" aria-hidden="true">★</span>${esc(t("favorites"))}</span><span class="n">${num(collectionCount("favorites"))}</span></button>`;
  const lists = state.collections.lists.map((list) => `<div class="collection-row-wrap">
    <button type="button" class="row collection-row${state.collection === list.id ? " on" : ""}" data-kind="collection" data-key="${esc(list.id)}">
      <span class="collection-label"><span class="collection-icon" aria-hidden="true">${collectionIcon()}</span>${esc(list.name)}</span><span class="n">${num(collectionCount(list.id))}</span>
    </button><button type="button" class="collection-edit" data-collection-edit="${esc(list.id)}" aria-label="${esc(t("collectionEdit"))}: ${esc(list.name)}">⋯</button>
  </div>`).join("");
  $("collections").innerHTML = favorite + lists;
}

// Reader headings and search results share a title. IDs distinguish variants.
function problemTitle(q) {
  const number = displayedExercise(q.ex);
  return `${bookName(q.book)} · ${t("exercise", number)}`;
}

function readerFilters() {
  const search = new URLSearchParams({ scope: state.scope });
  if (state.chapter) search.set("chapter", state.chapter);
  if (state.level !== "all") search.set("level", state.level);
  if (state.reviewedOnly) search.set("reviewed", "1");
  if (state.labsOnly) search.set("labs", "1");
  if (state.collection) search.set("collection", state.collection);
  if (!state.focus) search.set("view", "list");
  return search;
}

function syncUrl() {
  const q = state.cards[state.index];
  document.title = q ? `${q.id} · ${problemTitle(q)} · Analog Bibles` : "Analog Bibles";
  if (state.studyMode && state.focus && state.studyQuestionId !== q?.id) state.revealedSolutions.clear();
  state.studyQuestionId = q?.id;
  updateSearchCurrent();
  if (state.chapter) $("chapter-question").value = q?.id || "";
  const search = readerFilters();
  if (q) search.set("id", q.id);
  else if (pendingSearchId) search.set("id", pendingSearchId);
  search.set("lang", lang);
  if (state.studyMode) search.set("study", "1");
  // Keep campaign attribution without carrying over obsolete review credentials.
  for (const [key, value] of params) if (key.startsWith("utm_")) search.append(key, value);
  // Keep the free-form query private to this history entry.
  history.replaceState(state.search ? { readerSearch: state.search } : null, "", "/browse?" + search);
  const readingView = $("reading-view");
  readingView.textContent = t(state.focus ? "multipleQuestions" : "singleQuestion");
  readingView.title = t("readingViewTitle", state.focus);
  readingView.setAttribute("aria-label", readingView.title);
  $("mobile-reading-view").textContent = readingView.textContent;
}

function solutionHidden(card) {
  return state.studyMode && !state.revealedSolutions.has(card.dataset.qid);
}

function updateSolutionVisibility(card) {
  const hidden = solutionHidden(card);
  card.toggleAttribute("data-solution-hidden", hidden);
  card.querySelector(".study-prompt").hidden = !hidden;
  card.querySelector("[data-hide-solution]").hidden = !state.studyMode || hidden;
  const simulation = card.querySelector("[data-simulation]");
  if (simulation) {
    const search = new URLSearchParams({ q: card.dataset.qid, lang });
    if (state.studyMode) {
      search.set("study", "1");
      if (!hidden) search.set("reference", "1");
    }
    for (const [key, value] of readerFilters()) search.set(key, value);
    simulation.href = "/sim/?" + search;
  }
  if (hidden) {
    card.querySelector(".export-menu").open = false;
    closeAnswerZoom(card);
  } else if (card.exportContent) {
    ensureSolution(card, card.querySelector('[role="tab"][aria-selected="true"]').dataset.solutionTab);
  }
}

function toggleStudyMode() {
  state.studyMode = !state.studyMode;
  state.revealedSolutions.clear();
  store.set("ab.studyMode", state.studyMode ? "1" : "0");
  if (state.ready) syncUrl();
  for (const id of ["study-mode", "mobile-study-mode"]) $(id).setAttribute("aria-pressed", String(state.studyMode));
  document.querySelectorAll("#item[data-qid], #cards > [data-qid]").forEach(updateSolutionVisibility);
  refreshReaderExperience();
  scheduleSolutionNavigation();
}

// ---------- the question ----------

async function renderItem({ direction = 0 } = {}) {
  saveReaderPosition();
  feed.mounted.clear();
  feed.positions.clear();
  activeReader = null;
  if (state.studyMode) closeAnswerZoom();
  document.querySelector('.question-peek[open]')?.close();
  disposeSolutionNavigation($("item"));
  disposeImageViews($("item"));
  cardSizes.disconnect();
  pin.el = null;
  document.body.classList.add("single-reading");
  // Moving within the same results only changes the selection (see syncUrl).
  if (!direction) renderSide();
  updatePosition();
  syncUrl();
  const q = state.cards[state.index];
  const item = $("item");
  item.className = "item reader";
  if (q && document.documentElement.dataset) document.documentElement.dataset.book = q.book;
  if (!q) {
    delete item.dataset.qid;
    item.removeAttribute("data-solution-hidden");
    item.innerHTML = emptyResults();
    return;
  }
  item.dataset.qid = q.id;
  item.exportContent = null;
  item.innerHTML = cardHead(q) + cardBody(q);
  restorePaneWidth(item);
  updateSolutionVisibility(item);
  if (await fillCard(item, q)) warmNeighbors(activeReader, direction || 1);
}

function warmNeighbors(reader, direction) {
  const connection = navigator.connection;
  if (document.hidden || connection?.saveData || /^(slow-)?2g$/.test(connection?.effectiveType)) return;
  const ahead = state.cards[state.index + direction];
  const behind = state.cards[state.index - direction];
  // Quick paging outruns one question at a time; each is only a few kilobytes.
  for (const near of [behind, state.cards[state.index + 2 * direction], state.cards[state.index + 3 * direction]]) {
    if (near?.v) bundle(near, "low");
  }
  if (!ahead?.v) return;
  bundle(ahead, "low").then(files => {
    if (!files || reader !== activeReader || !window.requestIdleCallback) return;
    // Only typeset in the direction of travel. Yield between sections and
    // discard pending work on another navigation, including a language change.
    const suffix = lang === "zh" && ahead.zh ? ".zh.md" : ".md";
    function warmSection(deadline, answer = false) {
      if (reader !== activeReader || document.hidden) return;
      if (answer && state.studyMode) return;
      const section = answer ? splitSolution(files["golden_solution" + suffix]).body : files["instruction" + suffix];
      // Typesetting is synchronous. Estimate the work from the source length
      // (roughly 24 characters/ms on math-heavy cards), capped at one short section.
      const budget = deadline.timeRemaining();
      if (budget >= 10 && section.length <= Math.min(1200, budget * 24)) cardMarkup(section);
      if (!answer && !state.studyMode) requestIdleCallback(next => warmSection(next, true));
    }
    requestIdleCallback(warmSection);
  });
}

// Who approved the question, with which AI and when: one line per person, newest first.
function reviewTime(at) {
  const d = new Date(at), two = (n) => String(n).padStart(2, "0");
  return `<time datetime="${esc(at)}">${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())} ${two(d.getHours())}:${two(d.getMinutes())}</time>`;
}

function reviewCredit(q) {
  if (q.reviewStatus !== "APPROVED") return "";
  const log = q.reviews ?? [];
  const row = ({ by, ai, at }) => `[${reviewTime(at)}] ${esc((by ? t("reviewer", by) : t("reviewed")) + (ai ? t("reviewerAi", ai) : ""))}`;
  const rows = log.length ? log.map(row) : [t("reviewed")];
  return `<footer class="card-foot">${rows.map((text) => `<div class="reviewed-by">${text}</div>`).join("")}</footer>`;
}

const repo = "https://github.com/cascode-ai/analog-bibles";

function historyRow({ at, commit, added, parts, status, by, ai }) {
  const title = commit ? t(added ? "historyAdded" : "historyCommit") : t("historyStatus")[status];
  const detail = commit
    ? esc(parts.map(part => t("historyParts")[part]).join(" · ")) +
      ` <a href="${repo}/commit/${encodeURIComponent(commit)}" aria-label="${esc(t("historyLink", commit.slice(0, 8)))}" target="_blank" rel="noopener">${esc(commit.slice(0, 8))} ↗</a>`
    : [by && esc(t("reviewer", by)), ai && `Agent: ${esc(ai)}`].filter(Boolean).join("<br>");
  return `<li class="${status === "APPROVED" ? "approved" : ""}">
    <div><strong>${esc(title)}</strong> ${reviewTime(at)}</div>${detail}</li>`;
}

async function openHistory(link, q) {
  $("history-title").textContent = t("revisionHistory") + " · " + q.id;
  $("history-github").href = link.href;
  // Each request owns a fresh node so a late response cannot replace another question's history.
  const panel = document.createElement("div");
  panel.textContent = t("loading");
  $("history-content").replaceChildren(panel);
  $("history-content").scrollTop = 0;
  historyDialog.showModal();
  updateOverlayState();
  try {
    const { timelines, complete } = await getJSON(`/assets/history/${q.history}.json`);
    const events = timelines[q.id];
    panel.innerHTML = (complete ? "" : `<p>${t("historyUnavailable")}</p>`) +
      (events.length ? `<p>${t("historyNote")}</p><ol>${events.map(historyRow).join("")}</ol>`
        : complete ? t("historyEmpty") : "");
  } catch {
    panel.textContent = t("loadFailed") + " " + t("historyUnavailable");
  }
}

function cardHead(q) {
  const historyUrl = `${repo}/commits/main/${encodeURIComponent(q.book)}/${encodeURIComponent(q.id)}/`;
  const favorite = state.collections.favorites.includes(q.id);
  return `
    <div class="head">
      <h2 class="problem-title">${esc(problemTitle(q))}</h2>
      <span class="id">${esc(q.id)}</span>
      ${q.reviewStatus !== "APPROVED" ? `<span class="review-status">${t("unreviewed")}</span>` : ""}
      <span class="tag lv-${q.level}">${t(q.level)}</span>
      <a class="revision-history" href="${historyUrl}" target="_blank" rel="noopener"${q.history ? ' aria-haspopup="dialog" aria-controls="history-dialog"' : ""}>${t("revisionHistory")}</a>
      <button type="button" class="collection-star${favorite ? " is-favorite" : ""}" data-toggle-favorite="${esc(q.id)}" aria-label="${esc(t(favorite ? "favoriteRemove" : "favoriteAdd"))}" title="${esc(t(favorite ? "favoriteRemove" : "favoriteAdd"))}" aria-pressed="${favorite}">${favoriteIcon(favorite)}</button>
      <button type="button" class="collection-add" data-open-collection-picker="${esc(q.id)}" aria-label="${esc(t("collectionPicker"))}" title="${esc(t("collectionPicker"))}">${collectionIcon(true)}</button>
      ${exportMenu()}
    </div>`;
}

function exportMenu() {
  return `<details class="export-menu">
    <summary title="${esc(t("exportTitle"))}">${t("export")}</summary>
    <div class="export-menu-items">
      <button type="button" data-export="print">${t("exportPrint")}</button>
      <button type="button" data-export="markdown" disabled>${t("exportMarkdown")}</button>
      <button type="button" data-export="zip" disabled>${t("exportZip")}</button>
    </div>
  </details>`;
}

// Tall figures go beside the text when there is room; wide ones stay above it.
function figureLayout(q) {
  const size = q.figSizes?.[0];
  return size ? ` data-figure="${size[0] / size[1] > 2.1 ? "wide" : "tall"}" style="--figure-width:${size[0]}px"` : "";
}

// Shows the whole question at once where it can. The figures take the height the
// text leaves; only when that is too little does the text tighten, by three small steps.
function fitQuestion(card) {
  const panel = card.querySelector(".question-panel"), sheet = panel?.querySelector(".question-sheet");
  if (!sheet || !panel.clientWidth) return;
  const phone = innerWidth <= 600, style = getComputedStyle(panel), link = panel.querySelector(".simulation-link");
  const top = panel.getBoundingClientRect().top + scrollY;
  const room = (readerBounded(panel) ? panel.clientHeight : innerHeight - top) - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom) - (link ? link.offsetHeight + 12 : 0);
  const text = sheet.querySelector(".q-question"), pics = sheet.querySelector(".pics"), figures = [...pics.children];
  for (let step = 0; ; step++) {
    if (step) sheet.dataset.dense = step; else delete sheet.dataset.dense;
    const last = step === (phone ? 1 : 3);
    if (!figures.length) {
      if (last || text.offsetHeight <= room) return;
      continue;
    }
    const beside = pics.offsetLeft > text.offsetLeft;
    // Everything in the figure block that is not image: captions, gaps and borders.
    const rows = new Map();
    for (const figure of figures) rows.set(figure.offsetTop, Math.max(rows.get(figure.offsetTop) ?? 0, figure.querySelector("img").offsetHeight));
    const around = pics.offsetHeight - [...rows.values()].reduce((sum, height) => sum + height, 0);
    const each = ((beside ? room : room - text.offsetHeight - parseFloat(getComputedStyle(sheet).rowGap)) - around) / rows.size - 1;
    if (last || (each >= 170 && (!beside || text.offsetHeight <= room))) {
      const most = phone ? innerHeight * .34 : 460;
      sheet.style.setProperty("--figure-max", `${Math.round(Math.max(130, Math.min(most, each)))}px`);
      return;
    }
  }
}

// Refit when the pane changes size. Page scrolling moves the bar by 16 px: ignore that.
const questionSizes = new ResizeObserver(([{ target }]) => {
  // In the phone's question dialog keep the page's fit, or closing it moves the page.
  if (target.closest(".question-peek")) return;
  const [width, height] = [target.clientWidth, readerBounded(target) ? target.clientHeight : innerHeight];
  if (target.fitWidth === width && Math.abs(target.fitHeight - height) < 24) return;
  Object.assign(target, { fitWidth: width, fitHeight: height });
  fitQuestion(target.closest(".reader") ?? target);
});

function cardBody(q) {
  return `
    <div class="cols">
      <section class="panel question-panel" tabindex="-1" role="region" aria-label="${esc(t("question"))}">
        <h4>${t("question")}</h4>
        <div class="question-sheet"${figureLayout(q)}>
          <div class="md q-question"><p class="empty">${t("loading")}</p></div>
          <div class="pics">${q.figs.map((f, i) => picture(q, f, t("fig", i + 1))).join("")}</div>
        </div>
        ${q.sim ? `<a class="btn simulation-link" data-simulation href="/sim/?q=${encodeURIComponent(q.id)}">${lang === "zh" ? "打开仿真" : "Open simulation"}</a>` : ""}
      </section>
      <div class="pane-resizer" role="separator" tabindex="0" aria-label="${esc(t("solution"))}" aria-orientation="vertical" aria-valuemin="25" aria-valuemax="70" aria-valuenow="46"></div>
      <section class="panel solution-panel" tabindex="-1" role="region" aria-label="${esc(t("solution"))}">
        <div class="study-prompt" hidden>
          <p>${t("solutionHidden")}</p>
          <button type="button" class="btn" data-reveal-solution>${t("revealSolution")}</button>
        </div>
        <div class="solution-tabs">
          <div class="solution-tablist" role="tablist" aria-label="${esc(t("solution"))}">
            ${["answer", "detailed", "grading"].map((key) => `<button type="button" role="tab" id="${q.id}-tab-${key}" aria-controls="${q.id}-panel-${key}" aria-selected="${key === "answer"}" tabindex="${key === "answer" ? 0 : -1}" data-solution-tab="${key}"${key !== "answer" ? " hidden" : ""}><span class="tab-label">${t(key)}</span>${key === "detailed" ? '<span class="tab-steps"></span>' : ""}</button>`).join("")}
          </div>
          <button type="button" class="btn feedback-open" title="${esc(t("feedback"))}" aria-haspopup="dialog" aria-controls="feedback-dialog" disabled>${t("feedback")}</button>
          <button type="button" class="btn" data-hide-solution hidden>${t("hideSolution")}</button>
        </div>
        <div class="solution-content" role="tabpanel" id="${q.id}-panel-answer" aria-labelledby="${q.id}-tab-answer" tabindex="-1" data-solution-content="answer" data-print-label="${esc(t("answer"))}">
        <div class="md q-answer"><p class="empty">${t("loading")}</p></div>
        <div class="pics"></div>
        </div>
        ${q.sol ? `<div class="solution-content steps-sol" role="tabpanel" id="${q.id}-panel-detailed" aria-labelledby="${q.id}-tab-detailed" tabindex="-1" data-solution-content="detailed" data-print-label="${esc(t("detailed"))}" hidden>
          <div class="solution-tools" hidden>
            <span class="step-position"></span>
            <span class="step-actions">
              <button type="button" data-current-step-toggle></button>
              <details class="step-menu">
                <summary aria-label="${t("moreStepActions")}" title="${t("moreStepActions")}">⋯</summary>
                <div class="step-menu-items">
                  <button type="button" data-steps-open="true">${t("expandSteps")}</button>
                  <button type="button" data-steps-open="false">${t("collapseSteps")}</button>
                </div>
              </details>
            </span>
          </div>
          <div class="md q-steps"></div>
        </div>` : ""}
        <div class="solution-content grading" role="tabpanel" id="${q.id}-panel-grading" aria-labelledby="${q.id}-tab-grading" tabindex="-1" data-solution-content="grading" data-print-label="${esc(t("grading"))}" hidden><div class="md"></div></div>
      </section>
    </div>
    ${reviewCredit(q)}`;
}

// Fetches a card's question and answer into it; false if the card has since
// been replaced by another question.
// In Chinese, show the translated files and fall back to English where needed.
async function fillCard(el, q) {
  const questionBox = el.querySelector(".q-question");
  const request = el.cardRequest = Symbol();
  el.exportContent = null;
  delete el.dataset.contentVersion;
  const exportButtons = el.querySelectorAll('[data-export="markdown"], [data-export="zip"]');
  for (const button of exportButtons) button.disabled = true;
  const zh = lang === "zh" && q.zh;
  const files = await bundle(q);
  if (!questionBox.isConnected || el.cardRequest !== request) return false;
  const versionConfirmed = Boolean(files && q.versionedImages);
  const contentQuestion = versionConfirmed ? q : { ...q, versionedImages: false };
  const get = (name) => (files
    ? (typeof files[name] === "string" ? Promise.resolve(files[name]) : Promise.reject(404))
    : fetch(asset(contentQuestion, name)).then((r) => (r.ok ? r.text() : Promise.reject(r.status))));
  // A Chinese file that fails falls back to its English original, alone.
  const contentLang = {};
  const read = (base, locale) => get(locale === "zh" ? `${base}.zh.md` : `${base}.md`).then((text) => {
    contentLang[base] = locale;
    return text;
  });
  const pick = (base) => (zh ? read(base, "zh").catch(() => read(base, "en")) : read(base, "en"));
  const [question, solution, answerZh, steps] = await Promise.all([
    pick("instruction"),
    get("golden_solution.md"),
    zh ? get("golden_solution.zh.md").catch(() => "") : "",
    q.sol ? pick("detailed_solution") : "",
  ]).catch(() => [t("loadFailed"), t("loadFailed"), "", q.sol ? t("loadFailed") : ""]);
  if (!questionBox.isConnected || el.cardRequest !== request) return false;
  disposeSolutionNavigation(el);
  disposeImageViews(el);
  if (versionConfirmed) {
    el.dataset.contentVersion = q.v;
  } else {
    el.querySelector(".card-foot")?.remove();
    let badge = el.querySelector(".head > .review-status");
    if (!badge) {
      badge = document.createElement("span");
      badge.className = "review-status";
      el.querySelector(".head > .id").after(badge);
    }
    badge.textContent = t("versionUnverified");
  }
  if (!versionConfirmed && q.versionedImages) {
    el.querySelector(".question-sheet > .pics").innerHTML =
      q.figs.map((f, i) => picture(contentQuestion, f, t("fig", i + 1))).join("");
  }
  questionBox.lang = contentLang.instruction || lang;
  renderCardMarkdown(questionBox, question, contentQuestion);
  const original = splitSolution(solution);
  const translated = answerZh ? splitSolution(answerZh) : null;
  const answer = (translated || original).body;
  const detailed = steps.replace(/^# .*\n/, "");
  const hasChineseGrading = Boolean(translated?.grading.trim());
  const gradingText = hasChineseGrading ? translated.grading : original.grading;
  const gradingLabel = lang === "zh" && !hasChineseGrading ? "评分说明（英文）" : t("grading");
  el.exportContent = { q: contentQuestion, question, answer, detailed, grading: gradingText, gradingLabel };
  if (contentLang.instruction) {
    for (const button of exportButtons) button.disabled = false;
  }
  for (const content of el.querySelectorAll(".solution-content")) {
    delete content.dataset.rendered;
    content.querySelector(".md").replaceChildren();
  }
  el.querySelector(".solution-panel .pics").replaceChildren();
  el.querySelector(".q-answer").lang = translated ? "zh" : "en";
  if (q.sol) {
    const box = el.querySelector(".q-steps");
    box.lang = contentLang.detailed_solution || lang;
    const tab = el.querySelector('[data-solution-tab="detailed"]');
    tab.hidden = !steps.trim();
    // Count headings without typesetting the whole solution. Reconcile on first open.
    const headings = [...detailed.matchAll(/^###\s+(.+)$/gm)].map(match => match[1].trim());
    const count = headings.filter(title => stepPrefix.test(title)).length ||
      headings.filter(title => !resultHeading.test(title) && !figureHeading.test(title)).length;
    tab.querySelector(".tab-steps").textContent = count ? t("tabSteps", count) : "";
  }
  // Expose the grading tab only when the answer supplies nonempty notes.
  const gradingTab = el.querySelector('[data-solution-tab="grading"]');
  gradingTab.hidden = !gradingText.trim();
  gradingTab.querySelector(".tab-label").textContent = gradingLabel;
  el.querySelector('[data-solution-content="grading"]').dataset.printLabel = gradingLabel;
  const gradingBox = el.querySelector(".grading .md");
  gradingBox.lang = hasChineseGrading ? "zh" : "en";
  const feedbackButton = el.querySelector(".feedback-open");
  if (feedbackButton) feedbackButton.disabled = false;
  if (el.id === "item") {
    fitQuestion(el);
    questionSizes.disconnect();
    questionSizes.observe(el.querySelector(".question-panel"));
  }
  prepareImageViews(el.querySelector(".question-panel"));
  const saved = el.classList.contains("reader")
    ? readerBookmarks()[readerKey(q)] : feed.positions.get(q.id);
  el.savedFolds = saved?.folds;
  const selected = el.querySelector('[role="tab"][aria-selected="true"]');
  const tab = !solutionHidden(el) && ["answer", "detailed", "grading"].includes(saved?.tab)
    ? el.querySelector(`[data-solution-tab="${saved.tab}"]`) : selected;
  selectSolutionTab(tab && !tab.hidden ? tab : el.querySelector('[data-solution-tab="answer"]'));
  prepareReaderExperience(el, q, saved);
  return true;
}

function solutionFolds(card) {
  if (!card.querySelector('.steps-sol[data-rendered]')) return card.savedFolds;
  return [...card.querySelectorAll(".q-steps > details.step")].map(fold => fold.open);
}

// Use the same version-bound source as export. Each tab builds its DOM once per mount.
function ensureSolution(card, key) {
  const source = card.exportContent;
  if (!source || solutionHidden(card)) return;
  const content = card.querySelector(`[data-solution-content="${key}"]`);
  if (!content || content.hasAttribute("data-rendered")) return;
  const box = content.querySelector(".md");
  const { q } = source;
  renderCardMarkdown(box, key === "detailed" ? withDiagrams(q, source.detailed) : source[key], q);
  if (key === "answer") {
    content.querySelector(".pics").innerHTML = q.refs.map(f => picture(q, f, t("refFig"))).join("");
  } else if (key === "detailed") {
    foldSteps(box);
    const count = box.querySelectorAll(":scope > [data-step-number]").length;
    card.querySelector(".tab-steps").textContent = count ? t("tabSteps", count) : "";
    box.querySelectorAll(":scope > details.step").forEach((fold, i) => {
      if (typeof card.savedFolds?.[i] === "boolean") fold.open = card.savedFolds[i];
    });
    prepareSolutionNavigation(card);
  }
  content.dataset.rendered = "";
  prepareImageViews(content);
}

function selectSolutionTab(tab, fold = false) {
  if (tab.hidden) return;
  const panel = tab.closest(".solution-panel");
  const tabs = [...panel.querySelectorAll('[role="tab"]')];
  const move = tabs.indexOf(tab) - tabs.findIndex((button) => button.getAttribute("aria-selected") === "true");
  if (fold && move) return foldPanel(panel, move > 0, () => selectSolutionTab(tab));
  for (const button of panel.querySelectorAll('[role="tab"]')) {
    const selected = button === tab;
    button.setAttribute("aria-selected", String(selected));
    button.tabIndex = selected ? 0 : -1;
  }
  for (const content of panel.querySelectorAll('[role="tabpanel"]')) {
    content.hidden = content.dataset.solutionContent !== tab.dataset.solutionTab;
  }
  ensureSolution(panel.closest("[data-qid]"), tab.dataset.solutionTab);
  panel.scrollTop = 0;
  scheduleSolutionNavigation();
}

// Typeset the detailed solution while the pointer is on its way to the tab.
document.addEventListener("pointerover", (event) => {
  const tab = event.target.closest?.('[data-solution-tab="detailed"][aria-selected="false"]');
  const source = tab?.closest("[data-qid]")?.exportContent;
  if (source?.detailed && !tab.dataset.warm) {
    tab.dataset.warm = "";
    cardMarkup(withDiagrams(source.q, source.detailed));
  }
});

// "<!-- diagram: diagram-01.cir -->" marks where a drawing of the solution
// belongs: it becomes the drawn figure and its caption, once one exists.
const diagramMarker = /^<!--[ \t]*diagram:[ \t]*(diagram-\d+)\.cir[ \t]*-->[ \t]*\r?$/gm;

function withDiagrams(q, text) {
  return text.replace(diagramMarker, (_, name) => {
    if (!q.diags || !(name in q.diags)) return "";
    const src = asset(q, `${name}.svg`);
    const caption = q.diags[name];
    return `<figure class="diagram">
      <a class="pic" href="${src}" data-zoom="${src}"><img src="${src}" alt="${esc(caption || name)}" loading="lazy"></a>
      ${caption ? `<figcaption class="pic-label-row"><span class="pic-label">${esc(caption)}</span></figcaption>` : ""}
    </figure>`;
  });
}

// Keep the existing per-section folds, while distinguishing solution steps
// from explicitly labelled conclusions. Source Markdown is never rewritten.
const stepPrefix = /^(?:Step\s+(\d+)\b|第\s*(\d+)\s*步|(\d+)[.．](?=\s))\s*[—–:：.-]?\s*/i;
const resultHeading = /^(?:Results?|Final (?:answer|result)|Conclusion|Summary|结论|结果|最终(?:结果|答案)|小结)\s*[:：]?$/i;
const figureHeading = /^(?:Answer figures?|答案图)\s*[:：]?$/i;
function foldSteps(box) {
  const sections = [...box.querySelectorAll(":scope > h3")].map((heading) => {
    const text = readingText(heading);
    return { heading, text, number: text.match(stepPrefix) };
  });
  // Use section order when the author supplied no step numbers.
  const useSectionOrder = !sections.some(({ number }) => number);
  let nextStepNumber = 1;
  for (const { heading, text, number } of sections) {
    const result = resultHeading.test(text);
    const figures = figureHeading.test(text);
    const fold = document.createElement("details");
    fold.className = "step";
    fold.classList.toggle("result-section", result);
    fold.open = true;
    const summary = document.createElement("summary");
    const title = document.createElement("span");
    title.className = "step-title";
    title.innerHTML = heading.innerHTML;
    if (number || (useSectionOrder && !result && !figures)) {
      fold.dataset.stepNumber = number ? (number[1] || number[2] || number[3]) : String(nextStepNumber++);
      const badge = document.createElement("span");
      badge.className = "step-number";
      badge.textContent = fold.dataset.stepNumber;
      badge.setAttribute("aria-hidden", "true");
      summary.append(badge);
      // Preserve the accessible heading, including its original step number.
      // Only remove the redundant plain-text prefix from the visual title.
      summary.setAttribute("aria-label", text);
      if (number && title.firstChild?.nodeType === 3) {
        title.firstChild.textContent = title.firstChild.textContent.replace(stepPrefix, "");
      }
    }
    summary.append(title);
    fold.append(summary);
    let next = heading.nextSibling;
    // A parent-level heading must not accidentally become part of this fold.
    while (next && !(next.nodeType === 1 && /^H[1-3]$/.test(next.tagName))) {
      const move = next;
      next = next.nextSibling;
      fold.append(move);
    }
    heading.replaceWith(fold);
  }
}

function readingText(element) {
  const copy = element.cloneNode(true);
  // KaTeX supplies both MathML and visual text. Count the visual text once.
  copy.querySelectorAll(".katex-mathml, .image-controls, .image-selection").forEach((node) => node.remove());
  return copy.textContent.replace(/\s+/g, " ").trim();
}

const solutionNavigation = new Map();
let solutionNavigationFrame = null;
const solutionNavigationSizes = new ResizeObserver(() => scheduleSolutionNavigation());

function disposeSolutionNavigation(root) {
  for (const [panel, navigation] of solutionNavigation) {
    if (!root.contains(panel)) continue;
    for (const node of [panel, navigation.tabs, navigation.tools, navigation.box]) solutionNavigationSizes.unobserve(node);
    solutionNavigation.delete(panel);
  }
}

function prepareSolutionNavigation(card) {
  const panel = card.querySelector(".solution-panel");
  const box = panel.querySelector(".q-steps");
  if (!box) return;
  const tools = panel.querySelector(".solution-tools");
  const steps = [...box.querySelectorAll(":scope > [data-step-number]")];
  tools.hidden = !steps.length;
  if (!steps.length) return;
  const navigation = { box, tools, steps, tabs: panel.querySelector(".solution-tabs"), sections: [...box.querySelectorAll(":scope > [data-step-number], :scope > .result-section")] };
  navigation.sections.forEach((section, index) => { section.id = `${card.dataset.qid}-solution-section-${index + 1}`; });
  solutionNavigation.set(panel, navigation);
  if (card.classList.contains("reader")) prepareStepJump(panel, navigation);
  for (const node of [panel, navigation.tabs, tools, box]) solutionNavigationSizes.observe(node);
  scheduleSolutionNavigation();
}

function scheduleSolutionNavigation() {
  if (solutionNavigationFrame !== null || !solutionNavigation.size) return;
  solutionNavigationFrame = requestAnimationFrame(() => {
    solutionNavigationFrame = null;
    for (const [panel, navigation] of solutionNavigation) updateSolutionPosition(panel, navigation);
  });
}

function updateSolutionPosition(panel, navigation) {
  const { box, tools, tabs, steps, sections } = navigation;
  if (!panel.isConnected || panel.closest("[data-solution-hidden]") || box.closest("[role=tabpanel]").hidden) return;
  const rect = panel.getBoundingClientRect();
  if (rect.bottom < 0 || rect.top > innerHeight) return;
  const bounded = ["auto", "scroll"].includes(getComputedStyle(panel).overflowY);
  const top = bounded ? tabs.getBoundingClientRect().height : readerContentTop(panel);
  panel.style.setProperty("--solution-nav-top", `${top}px`);
  // The top bar can shrink by 16 px just after a jump has lined the step up below it.
  const line = (bounded ? rect.top : 0) + top + tools.getBoundingClientRect().height + (bounded ? 8 : 24);
  let current = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top > line) break;
    current = section;
  }
  // A toolbar fold pins this section until the reader actually scrolls again.
  // Layout changes caused by folding must not retarget the same button.
  const scroller = bounded ? panel : document.scrollingElement;
  if (navigation.pinned && Math.abs(scroller.scrollTop - navigation.pinnedScroll) < 1) current = navigation.pinned;
  else navigation.pinned = null;
  navigation.current = current;
  const result = current.classList.contains("result-section");
  const position = result ? t("resultPosition") : t("stepPosition", steps.indexOf(current) + 1, steps.length);
  const label = tools.querySelector(".step-position");
  if (label.textContent !== position) label.textContent = position;
  tools.dataset.currentStep = result ? "result" : current.dataset.stepNumber;
  const toggle = tools.querySelector("[data-current-step-toggle]");
  toggle.textContent = t(current.open ? (result ? "collapseResult" : "collapseStep") : (result ? "expandResult" : "expandStep"));
  toggle.setAttribute("aria-expanded", String(current.open));
  toggle.setAttribute("aria-controls", current.id);
  for (const section of sections) {
    const summary = section.querySelector("summary");
    if (section === current) summary.setAttribute("aria-current", "step");
    else summary.removeAttribute("aria-current");
  }
}

function toggleCurrentStep(button) {
  const panel = button.closest(".solution-panel");
  const navigation = solutionNavigation.get(panel);
  if (!navigation) return;
  updateSolutionPosition(panel, navigation);
  const current = navigation.current;
  if (!current) return;
  const bounded = ["auto", "scroll"].includes(getComputedStyle(panel).overflowY);
  const scroller = bounded ? panel : document.scrollingElement;
  current.open = !current.open;
  // Return to this section's title, keeping both it and the inverse action in
  // view even when collapsing a long step clamps the scroll container.
  const top = (bounded ? panel.getBoundingClientRect().top + navigation.tabs.getBoundingClientRect().height : readerContentTop(panel)) + navigation.tools.getBoundingClientRect().height + 8;
  scroller.scrollTop += current.getBoundingClientRect().top - top;
  navigation.pinned = current;
  navigation.pinnedScroll = scroller.scrollTop;
  updateSolutionPosition(panel, navigation);
  scheduleSolutionNavigation();
}

document.addEventListener("scroll", scheduleSolutionNavigation, { capture: true, passive: true });
document.addEventListener("toggle", (event) => {
  const navigation = solutionNavigation.get(event.target.closest?.(".solution-panel"));
  if (navigation && event.target.matches("details.step") && navigation.pinned !== event.target) navigation.pinned = null;
  scheduleSolutionNavigation();
}, true);
document.addEventListener("click", (event) => {
  for (const menu of document.querySelectorAll(".step-menu[open]")) if (!menu.contains(event.target)) menu.open = false;
});

window.addEventListener("resize", scheduleSolutionNavigation, { passive: true });


// ---------- browse: every question in one scrolling list ----------

// [start, end) includes measured spacers. Only nearby cards retain their DOM.
const feed = { start: 0, end: 0, mounted: new Set(), positions: new Map() };

// Where the sticky bar and toolbar end. Their height depends on the window
// width (the toolbar wraps on a phone), so a fixed offset misplaces the reader.
function headerBottom() {
  let bottom = 0;
  for (const el of document.querySelectorAll(".top, .toolbar")) bottom = Math.max(bottom, el.getBoundingClientRect().bottom);
  return bottom;
}

// A card whose top is above this line is the one being read.
function readingLine() {
  return headerBottom() + 70;
}

// Lays the list out again from the card at `from` (an index into cards).
function renderFeed(from = 0, keepPositions = false) {
  saveReaderPosition();
  if (keepPositions) {
    for (const card of feed.mounted) rememberCard(card);
  } else feed.positions.clear();
  feed.mounted.clear();
  activeReader = null;
  if (state.studyMode) closeAnswerZoom();
  disposeSolutionNavigation($("item"));
  disposeImageViews($("item"));
  document.body.classList.remove("single-reading");
  cardSizes.disconnect();
  pin.el = null;
  renderSide();
  feed.start = feed.end = Math.max(0, Math.min(from, state.cards.length - 1));
  const item = $("item");
  item.className = "feed";
  item.exportContent = null;
  delete item.dataset.qid;
  item.removeAttribute("data-solution-hidden");
  if (!state.cards.length) {
    window.scrollTo({ top: 0 });
    item.innerHTML = emptyResults();
    state.index = 0;
    syncUrl();
    renderPosition();
    return;
  }
  item.innerHTML = '<div id="cards"></div>';
  $("cards").append(feedCard(feed.end++));
  // Reset before pinning the first card and inserting earlier ones above it.
  window.scrollTo({ top: 0 });
  pin.el = $("cards").firstElementChild;
  pin.top = pin.el.getBoundingClientRect().top;
  pin.scrollY = window.scrollY;
  state.index = feed.start;
  syncUrl();
  renderPosition();
  onFeedScroll();
}

// Locate the row at a viewport coordinate, including after a scrollbar jump.
function rowAt(cards, y) {
  let low = 0, high = cards.children.length;
  while (low + 1 < high) {
    const mid = (low + high) >> 1;
    if (cards.children[mid].getBoundingClientRect().top <= y) low = mid;
    else high = mid;
  }
  return cards.children[low];
}

function onFeedScroll() {
  const cards = $("cards");
  if (state.focus || !cards) return;
  // During a language change the loading shells can be too short to scroll
  // the linked card to the reading line. Keep its identity until the user scrolls.
  const current = pin.el || rowAt(cards, readingLine());
  const at = Number(current.dataset.at);
  // Avoid expanding a screenful of temporary shells before the text arrives.
  const last = current.exportContent ? Number(rowAt(cards, innerHeight).dataset.at) : at;
  const first = Math.max(0, at - 1);
  const end = Math.min(state.cards.length, Math.max(at, last) + 2);
  for (const card of feed.mounted) {
    const index = Number(card.dataset.at);
    if ((index < first || index >= end) && !card.contains(document.activeElement)) unmountCard(card);
  }
  if (first < feed.start) cards.prepend(feedCard(--feed.start));
  if (end > feed.end) cards.append(feedCard(feed.end++));
  for (let i = first; i < end; i++) {
    const row = cards.children[i - feed.start];
    if (row.classList.contains("feed-spacer")) mountCard(row);
  }
  keepPlace();
  if (at !== state.index) {
    state.index = at;
    syncUrl();
    renderPosition();
  }
}

let feedFrame = null;
function scheduleFeed() {
  if (state.focus || feedFrame !== null) return;
  feedFrame = requestAnimationFrame(() => {
    feedFrame = null;
    onFeedScroll();
  });
}
window.addEventListener("scroll", scheduleFeed, { passive: true });
window.addEventListener("resize", scheduleFeed, { passive: true });

// The reader's place: the card at the top of the window and where it sits.
// Cards loading or growing above it (text, figures, earlier questions) would
// push it down; after any such change the page is scrolled to put it back.
// The reader's own scrolling moves the pin.
const pin = { el: null, top: 0, scrollY: 0 };

function setPin() {
  const cards = $("cards");
  if (state.focus || !cards) return;
  const el = rowAt(cards, readingLine());
  pin.el = el;
  pin.top = el.getBoundingClientRect().top;
  pin.scrollY = window.scrollY;
}

function keepPlace() {
  if (!pin.el || !pin.el.isConnected) return;
  const rect = pin.el.getBoundingClientRect();
  // A shorter tab or collapsed step can put the entire active card above
  // the viewport. Bring its solution back instead of skipping to a later card.
  if (pin.el.exportContent && pin.top < 0 && pin.top + rect.height < headerBottom()) {
    const panel = pin.el.querySelector(".solution-panel");
    pin.top = headerBottom() + 8 - (panel.getBoundingClientRect().top - rect.top);
  }
  const drift = rect.top - pin.top;
  if (Math.abs(drift) < 1) return;
  window.scrollBy(0, drift);
  pin.scrollY = window.scrollY;
}

window.addEventListener("scroll", () => {
  // A scroll this page made to keep the place is not the reader moving.
  if (window.scrollY !== pin.scrollY) setPin();
}, { passive: true });

const cardSizes = new ResizeObserver(() => {
  keepPlace();
  scheduleFeed();
});

function feedCard(at) {
  const q = state.cards[at];
  const el = document.createElement("article");
  el.className = "item";
  el.dataset.qid = q.id;
  el.dataset.at = String(at);
  el.id = `card-${q.id}`;
  el.innerHTML = cardHead(q) + cardBody(q);
  updateSolutionVisibility(el);
  // Keep the current card in place before reading its position after content loads.
  fillCard(el, q).then(loaded => {
    if (!loaded || !el.isConnected) return;
    el.style.minHeight = "";
    keepPlace();
    scheduleFeed();
  });
  feed.mounted.add(el);
  cardSizes.observe(el);
  return el;
}

function rememberCard(card) {
  if (!card.exportContent) return;
  feed.positions.set(card.dataset.qid, {
    tab: card.querySelector('[role="tab"][aria-selected="true"]').dataset.solutionTab,
    folds: solutionFolds(card),
  });
}

function unmountCard(card) {
  const spacer = document.createElement("div");
  spacer.className = "feed-spacer";
  spacer.dataset.at = card.dataset.at;
  spacer.style.height = card.getBoundingClientRect().height + "px";
  rememberCard(card);
  cardSizes.unobserve(card);
  disposeSolutionNavigation(card);
  disposeImageViews(card);
  feed.mounted.delete(card);
  if (pin.el === card) pin.el = spacer;
  card.replaceWith(spacer);
}

function mountCard(spacer) {
  const card = feedCard(Number(spacer.dataset.at));
  card.style.minHeight = spacer.style.height;
  if (pin.el === spacer) pin.el = card;
  spacer.replaceWith(card);
  return card;
}

// Scrolls to a card, laying the list out again when it is not near.
function scrollToCard(at) {
  if (!state.cards.length) return;
  at = Math.max(0, Math.min(state.cards.length - 1, at));
  if (state.studyMode && at !== state.index) {
    closeAnswerZoom();
    if (state.revealedSolutions.delete(state.cards[at].id)) {
      const card = $(`card-${state.cards[at].id}`);
      if (card) updateSolutionVisibility(card);
    }
  }
  if (at < feed.start || at >= feed.end || Math.abs(at - state.index) > 2) {
    renderFeed(at, true);
    return;
  }
  const el = $(`card-${state.cards[at].id}`) || mountCard($("cards").children[at - feed.start]);
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - headerBottom() - 14, behavior: "smooth" });
}

function renderPosition() {
  const total = state.cards.length;
  updatePosition();
}

// Browse shows one question unless the reader switches to the list of cards.
function render(from) {
  if (!state.focus) {
    const id = state.cards[from ?? 0]?.id;
    if (id !== state.studyQuestionId) state.revealedSolutions.delete(id);
    renderFeed(from ?? 0);
  } else {
    renderItem();
    window.scrollTo({ top: 0 });
  }
}


function picture(q, file, label) {
  const src = asset(q, file);
  const size = q.figSizes?.[q.figs.indexOf(file)];
  return `<div><a class="pic" href="${src}" data-zoom="${src}"><img src="${src}"${size ? ` style="--w:${size[0]}px;--r:${(size[0] / size[1]).toFixed(3)}"` : ""} alt="${esc(label)}" ${state.focus && /^figure-0*1\./.test(file) ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'}></a><div class="pic-label-row"><span class="pic-label">${esc(label)}</span></div></div>`;
}

// ---------- inline image reading ----------
// Translations are measured in CSS pixels; scale is relative to the existing
// fitted image, never to its natural pixel resolution. One observer and
// delegated listeners serve all images, including diagrams in Markdown.
const imageViews = new WeakMap();
let imageGesture = null;
let imageTouchGesture = null;
let imageScrollMotion = null;
const imageSizes = new ResizeObserver((entries) => {
  for (const { target } of entries) {
    const view = imageViews.get(target);
    if (view && (view.width !== target.clientWidth || view.height !== target.clientHeight)) fitImage(view);
  }
});

function disposeImageViews(root) {
  if (!root) return;
  if (imageScrollMotion && root.contains(imageScrollMotion.view.frame)) stopImageScroll();
  for (const frame of root.querySelectorAll(".image-viewport")) {
    const view = imageViews.get(frame);
    if (imageGesture?.view === view) cancelImageGesture();
    if (view) fitImage(view);
    imageSizes.unobserve(frame);
    imageViews.delete(frame);
  }
}

function prepareImageViews(root) {
  for (const img of root.querySelectorAll(".question-panel img, .solution-content img")) {
    let frame = img.closest(".image-viewport");
    if (!frame) {
      const link = img.closest("a.pic");
      const wrapper = document.createElement("div");
      wrapper.className = "image-view";
      frame = link || document.createElement(img.closest("a") ? "span" : "a");
      (link || img).replaceWith(wrapper);
      if (!link) {
        frame.className = "pic";
        frame.dataset.zoom = img.currentSrc || img.src;
        if (frame.tagName === "A") frame.href = frame.dataset.zoom;
        frame.append(img);
      }
      frame.classList.add("image-viewport");
      wrapper.append(frame);
      const selection = document.createElement("span");
      selection.className = "image-selection";
      selection.hidden = true;
      selection.setAttribute("aria-hidden", "true");
      frame.append(selection);
      const controls = document.createElement("div");
      controls.className = "image-controls";
      controls.hidden = true;
      controls.innerHTML = `<span class="image-scale"></span><span aria-hidden="true"> · </span><button type="button" data-image-fit title="${lang === "zh" ? "恢复适配大小" : "Restore fitted size"}">Fit</button>`;
      wrapper.append(controls);
    }
    if (imageViews.has(frame)) continue;
    img.draggable = false;
    frame.title = lang === "zh" ? "Ctrl + 滚轮或双指捏合缩放 · Shift + 拖动框选 · 双击恢复适配" : "Ctrl + scroll or pinch to zoom · Shift + drag to select · Double-click to fit";
    const view = { frame, img, scale: 1, x: 0, y: 0, suppressUntil: 0 };
    imageViews.set(frame, view);
    fitImage(view);
    imageSizes.observe(frame);
  }
}

function paintImage(view) {
  const { frame, img, scale, x, y } = view;
  img.style.transform = scale === 1 ? "" : `translate(${x}px, ${y}px) scale(${scale})`;
  frame.dataset.scale = String(scale);
  frame.classList.toggle("is-zoomed", scale > 1);
  const controls = frame.parentElement.querySelector(".image-controls");
  controls.hidden = scale === 1;
  controls.querySelector(".image-scale").textContent = `${Math.round(scale * 100)}%`;
}

let zoomSource;
function openZoom(src, source) {
  if (source.closest("[data-solution-hidden] .solution-content")) return;
  const overlay = $("zoom");
  zoomSource = source;
  overlay.querySelector("img").src = src;
  overlay.hidden = false;
}

function closeAnswerZoom(card = $("item")) {
  if (zoomSource?.closest(".solution-content") && card.contains(zoomSource)) {
    $("zoom").hidden = true;
    $("zoom").querySelector("img").removeAttribute("src");
    zoomSource = null;
  }
}

function fitImage(view, keepTouch = false) {
  if (imageScrollMotion?.view === view) stopImageScroll();
  if (imageGesture?.view === view) cancelImageGesture();
  if (!keepTouch && imageTouchGesture?.view === view) cancelImageTouchGesture();
  view.scale = 1;
  view.x = view.y = 0;
  view.suppressUntil = 0;
  view.img.style.transform = "";
  const rect = view.img.getBoundingClientRect();
  const frame = view.frame.getBoundingClientRect();
  view.base = { x: rect.left - frame.left, y: rect.top - frame.top, width: rect.width, height: rect.height };
  view.width = view.frame.clientWidth;
  view.height = view.frame.clientHeight;
  paintImage(view);
}

function constrainImage(view) {
  const { base, frame, scale } = view;
  // In a letterboxed axis, keep the whole image inside the viewport without
  // forcing it back to the center: that would break the pointer's anchor.
  const clampAxis = (value, start, size, border, available) => size * scale <= available
    ? Math.max(border - start, Math.min(border + available - start - size * scale, value))
    : Math.max(border + available - start - size * scale, Math.min(border - start, value));
  view.x = clampAxis(view.x, base.x, base.width, frame.clientLeft, frame.clientWidth);
  view.y = clampAxis(view.y, base.y, base.height, frame.clientTop, frame.clientHeight);
}

function zoomImage(view, scale, point, destination = point) {
  const next = Math.max(1, Math.min(12, scale));
  if (next <= 1.00001) return fitImage(view, true);
  const ratio = next / view.scale;
  view.x = destination.x - view.base.x - (point.x - view.base.x - view.x) * ratio;
  view.y = destination.y - view.base.y - (point.y - view.base.y - view.y) * ratio;
  view.scale = next;
  constrainImage(view);
  paintImage(view);
}

function imagePoint(view, event) {
  const rect = view.frame.getBoundingClientRect();
  return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}

function cancelImageGesture() {
  if (!imageGesture) return;
  const { view, pointerId } = imageGesture;
  imageGesture = null;
  view.frame.classList.remove("is-panning", "is-selecting");
  view.frame.querySelector(".image-selection").hidden = true;
  if (view.frame.hasPointerCapture(pointerId)) view.frame.releasePointerCapture(pointerId);
}

// Own image gestures from the first contact: native scrolling cannot be
// reclaimed reliably when the second finger arrives after the first moves.
// At 100%, single-finger movement scrolls the enclosing reader (with inertia).
function imageTouches(view, event) {
  return [...event.touches].filter((touch) => view.frame.contains(touch.target));
}

function beginImageTouch(view, touches) {
  const hadMultiple = touches.length >= 2 || !!imageTouchGesture?.hadMultiple;
  const rect = view.frame.getBoundingClientRect();
  if (touches.length >= 2) {
    const [a, b] = touches;
    imageTouchGesture = {
      view, mode: "pinch", hadMultiple, rect, ids: [a.identifier, b.identifier],
      distance: Math.max(4, Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY)),
      center: imagePoint(view, { clientX: (a.clientX + b.clientX) / 2, clientY: (a.clientY + b.clientY) / 2 }),
    };
  } else {
    // A fresh one-finger gesture on a zoomed image starts undecided. A
    // vertical drag should continue reading the page, while a horizontal
    // drag can pan the enlarged image. A finger released from a pinch keeps
    // the existing pan behavior so the pinch-to-pan handoff stays direct.
    const mode = view.scale > 1 ? (hadMultiple ? "pan" : "decide") : "scroll";
    imageTouchGesture = { view, mode, hadMultiple, rect, id: touches[0].identifier,
      start: imagePoint(view, touches[0]), x: view.x, y: view.y, moved: hadMultiple,
      clientY: touches[0].clientY, lastTime: performance.now(), velocity: 0, scrollTarget: imageScrollTarget(view) };
  }
  view.frame.classList.add("is-touching");
}

function imageScrollTarget(view) {
  for (let el = view.frame.parentElement; el && el !== document.body; el = el.parentElement) {
    if (/(auto|scroll)/.test(getComputedStyle(el).overflowY) && el.scrollHeight > el.clientHeight + 1) return el;
  }
  return document.scrollingElement;
}

function stopImageScroll() {
  if (imageScrollMotion) cancelAnimationFrame(imageScrollMotion.id);
  imageScrollMotion = null;
}

function coastImageScroll(gesture) {
  if (Math.abs(gesture.velocity) < .1 || performance.now() - gesture.lastTime > 90) return;
  const motion = { view: gesture.view, target: gesture.scrollTarget, velocity: Math.max(-2.5, Math.min(2.5, gesture.velocity)), last: performance.now() };
  imageScrollMotion = motion;
  const tick = (now) => {
    if (imageScrollMotion !== motion || !motion.view.frame.isConnected) return stopImageScroll();
    const elapsed = Math.min(32, now - motion.last);
    motion.last = now;
    const before = motion.target.scrollTop;
    motion.target.scrollTop += motion.velocity * elapsed;
    motion.velocity *= Math.exp(-elapsed / 160);
    if (Math.abs(motion.velocity) < .025 || motion.target.scrollTop === before) return stopImageScroll();
    motion.id = requestAnimationFrame(tick);
  };
  motion.id = requestAnimationFrame(tick);
}

function cancelImageTouchGesture() {
  if (!imageTouchGesture) return;
  imageTouchGesture.view.suppressUntil = performance.now() + 500;
  imageTouchGesture.view.frame.classList.remove("is-panning", "is-touching");
  imageTouchGesture = null;
}

document.addEventListener("touchstart", (event) => {
  stopImageScroll();
  const view = imageTouchGesture?.view || imageViews.get(event.target.closest(".image-viewport"));
  if (!view || !view.base.width || !view.base.height) return;
  const touches = imageTouches(view, event);
  if (!touches.length) return;
  if (event.cancelable) event.preventDefault();
  cancelImageGesture();
  beginImageTouch(view, touches);
}, { passive: false });

document.addEventListener("touchmove", (event) => {
  const gesture = imageTouchGesture;
  if (!gesture) return;
  if (event.cancelable) event.preventDefault();
  const { view } = gesture;
  const touches = imageTouches(view, event);
  if (gesture.mode === "pinch") {
    const [a, b] = gesture.ids.map((id) => touches.find((touch) => touch.identifier === id));
    if (!a || !b) return;
    const distance = Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY);
    const center = { x: (a.clientX + b.clientX) / 2 - gesture.rect.left, y: (a.clientY + b.clientY) / 2 - gesture.rect.top };
    // Incremental anchors respond immediately when reversing at a limit,
    // instead of requiring fingers to retrace an overshot distance first.
    zoomImage(view, view.scale * Math.max(4, distance) / gesture.distance, gesture.center, center);
    gesture.distance = Math.max(4, distance);
    gesture.center = center;
  } else {
    const touch = touches.find((touch) => touch.identifier === gesture.id);
    if (!touch) return;
    if (gesture.mode === "decide") {
      const dx = touch.clientX - gesture.rect.left - gesture.start.x;
      const dy = touch.clientY - gesture.rect.top - gesture.start.y;
      if (Math.hypot(dx, dy) <= 5) return;
      gesture.mode = Math.abs(dy) > Math.abs(dx) ? "scroll" : "pan";
    }
    if (gesture.mode === "pan") {
      const point = { x: touch.clientX - gesture.rect.left, y: touch.clientY - gesture.rect.top };
      view.x = gesture.x + point.x - gesture.start.x;
      view.y = gesture.y + point.y - gesture.start.y;
      constrainImage(view);
      paintImage(view);
      view.frame.classList.add("is-panning");
    } else if (gesture.mode === "scroll") {
      const now = performance.now();
      const delta = gesture.clientY - touch.clientY;
      gesture.moved ||= Math.abs(touch.clientY - gesture.rect.top - gesture.start.y) > 5;
      if (gesture.moved) {
        gesture.scrollTarget.scrollTop += delta;
        gesture.velocity = .25 * gesture.velocity + .75 * delta / Math.max(8, now - gesture.lastTime);
        gesture.clientY = touch.clientY;
        gesture.lastTime = now;
      }
    }
  }
  view.suppressUntil = performance.now() + 500;
}, { passive: false });

document.addEventListener("touchend", (event) => {
  if (!imageTouchGesture) return;
  if (event.cancelable) event.preventDefault();
  const gesture = imageTouchGesture;
  const view = gesture.view;
  const remaining = imageTouches(view, event);
  if (remaining.length) beginImageTouch(view, remaining);
  else {
    if (gesture.mode === "scroll" && !gesture.moved && !gesture.hadMultiple) {
      openZoom(view.img.currentSrc || view.img.src, view.frame);
    }
    cancelImageTouchGesture();
    if (gesture.mode === "scroll" && gesture.moved) coastImageScroll(gesture);
  }
}, { passive: false });
document.addEventListener("touchcancel", cancelImageTouchGesture);

document.addEventListener("load", (event) => {
  const frame = event.target.closest?.(".image-viewport");
  const view = frame && imageViews.get(frame);
  if (view && event.target === view.img) fitImage(view);
}, true);

function imageWheelKind(view, event) {
  // Chromium reports trackpad pinches as Ctrl+wheel. Every unmodified wheel
  // gesture belongs to the reader, so scrolling over a centered image cannot
  // accidentally zoom it. Horizontal wheel input may still pan a zoomed image.
  if (event.ctrlKey) return "pinch";
  return "scroll";
}

document.addEventListener("wheel", (event) => {
  stopImageScroll();
  const view = imageViews.get(event.target.closest(".image-viewport"));
  if (!view || !view.base.width || !view.base.height || (!event.deltaY && !event.deltaX)) return;
  const kind = imageWheelKind(view, event);
  if (kind === "scroll") {
    // Let vertical wheel input reach the reader. A zoomed image can still be
    // moved with horizontal wheel input when that axis is clearly dominant.
    if (view.scale > 1 && Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
      event.preventDefault();
      if (imageGesture || imageTouchGesture) return;
      view.x -= event.deltaX;
      constrainImage(view);
      paintImage(view);
    }
    return;
  }
  // A pinch is always local, including at 100%; letting Ctrl+wheel through
  // at that limit would unexpectedly zoom the entire browser page.
  if (kind === "mouse" && view.scale === 1 && event.deltaY > 0) return;
  event.preventDefault();
  if (imageGesture || imageTouchGesture) return;
  const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? view.height : 1);
  zoomImage(view, view.scale * Math.exp(-Math.max(-160, Math.min(160, delta)) * (kind === "pinch" ? .01 : .0015)), imagePoint(view, event));
}, { passive: false });

document.addEventListener("pointerdown", (event) => {
  const view = imageViews.get(event.target.closest(".image-viewport"));
  if (!view || event.pointerType === "touch" || event.button !== 0 || !event.isPrimary || !view.base.width) return;
  event.preventDefault();
  const start = imagePoint(view, event);
  imageGesture = { view, start, end: start, x: view.x, y: view.y, pointerId: event.pointerId, select: event.shiftKey, moved: false };
  view.frame.setPointerCapture(event.pointerId);
  if (event.shiftKey || view.scale > 1) view.frame.classList.add(event.shiftKey ? "is-selecting" : "is-panning");
});

document.addEventListener("pointermove", (event) => {
  const gesture = imageGesture;
  if (!gesture || event.pointerId !== gesture.pointerId) return;
  const { view, start } = gesture;
  const point = imagePoint(view, event);
  gesture.moved ||= Math.hypot(point.x - start.x, point.y - start.y) > 4;
  if (gesture.select) {
    gesture.end = { x: Math.max(0, Math.min(view.width, point.x)), y: Math.max(0, Math.min(view.height, point.y)) };
    const box = view.frame.querySelector(".image-selection");
    box.hidden = !gesture.moved;
    Object.assign(box.style, { left: `${Math.min(start.x, gesture.end.x)}px`, top: `${Math.min(start.y, gesture.end.y)}px`, width: `${Math.abs(start.x - gesture.end.x)}px`, height: `${Math.abs(start.y - gesture.end.y)}px` });
  } else if (gesture.moved && view.scale > 1) {
    view.x = gesture.x + point.x - start.x;
    view.y = gesture.y + point.y - start.y;
    constrainImage(view);
    paintImage(view);
  }
});

document.addEventListener("pointerup", (event) => {
  const gesture = imageGesture;
  if (!gesture || event.pointerId !== gesture.pointerId) return;
  const { view, start, end } = gesture;
  if (gesture.select) {
    const width = Math.abs(end.x - start.x), height = Math.abs(end.y - start.y);
    if (width >= 12 && height >= 12) zoomImage(view, view.scale * Math.min(view.width / width, view.height / height), { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 }, { x: view.width / 2, y: view.height / 2 });
  }
  view.suppressUntil = gesture.moved || gesture.select || view.scale > 1 ? performance.now() + 400 : 0;
  cancelImageGesture();
});
document.addEventListener("pointercancel", cancelImageGesture);
document.addEventListener("lostpointercapture", (event) => {
  if (imageGesture?.pointerId === event.pointerId) cancelImageGesture();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && imageGesture) {
    imageGesture.view.suppressUntil = performance.now() + 400;
    cancelImageGesture();
    event.preventDefault();
    event.stopImmediatePropagation();
  }
});
document.addEventListener("dblclick", (event) => {
  const view = imageViews.get(event.target.closest(".image-viewport"));
  if (view && view.scale > 1) { event.preventDefault(); fitImage(view); }
});
document.addEventListener("click", (event) => {
  const fit = event.target.closest("[data-image-fit]");
  const frame = fit ? fit.closest(".image-view").querySelector(".image-viewport") : event.target.closest(".image-viewport");
  const view = frame && imageViews.get(frame);
  if (!view) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  if (fit) { fitImage(view); frame.focus({ preventScroll: true }); }
  else if (view.scale === 1 && performance.now() >= view.suppressUntil && !event.shiftKey) {
    openZoom(view.img.currentSrc || view.img.src, frame);
  }
}, true);

// ---------- actions ----------

let toastTimer = null;

function notify(text, error = false, duration = 2400) {
  const toast = $("toast");
  if (!toast) return;
  clearTimeout(toastTimer);
  toast.textContent = text;
  toast.classList.toggle("err", error);
  toast.hidden = false;
  toastTimer = setTimeout(() => { toast.hidden = true; }, duration);
}

let collectionEditId = null;
let pickerQuestionId = null;

function persistCollections(next, keepId = state.cards[state.index]?.id) {
  state.collections = window.ABStudyLists.normalize(next);
  window.ABStudyLists.save(state.collections);
  if (state.collection && state.collection !== "favorites" && !state.collections.lists.some((list) => list.id === state.collection)) state.collection = "";
  refilter(keepId);
  render(Math.max(0, state.index));
}

function closeCollectionDialog() {
  const dialog = $("collection-dialog");
  if (dialog.open) dialog.close();
  updateOverlayState();
}

function openCollectionDialog(listId = null, fromPicker = false) {
  if (!fromPicker) pickerQuestionId = null;
  collectionEditId = listId;
  const list = listId ? state.collections.lists.find((item) => item.id === listId) : null;
  $("collection-dialog-title").textContent = t(list ? "collectionRename" : "collectionCreate");
  $("collection-name").value = list?.name || "";
  $("collection-delete").hidden = !list;
  $("collection-dialog-error").hidden = true;
  $("collection-dialog").showModal();
  updateOverlayState();
  $("collection-name").focus({ preventScroll: true });
}

function renderCollectionPicker() {
  const options = $("collection-picker-options");
  const q = state.all.find((item) => item.id === pickerQuestionId);
  $("collection-picker-question").textContent = q ? `${q.id} · ${problemTitle(q)}` : "";
  if (!state.collections.lists.length) {
    options.innerHTML = `<p class="collection-picker-empty">${esc(t("collectionPickerEmpty"))}</p>`;
    $("collection-picker-save").disabled = true;
    return;
  }
  $("collection-picker-save").disabled = false;
  options.innerHTML = state.collections.lists.map((list) => `<label class="collection-option">
    <input type="checkbox" data-picker-list="${esc(list.id)}"${window.ABStudyLists.hasMembership(state.collections, list.id, pickerQuestionId) ? " checked" : ""}>
    <span>${esc(list.name)}</span>
  </label>`).join("");
}

function openCollectionPicker(questionId) {
  pickerQuestionId = questionId;
  renderCollectionPicker();
  $("collection-picker-dialog").showModal();
  updateOverlayState();
}

function closeCollectionPicker() {
  const dialog = $("collection-picker-dialog");
  if (dialog.open) dialog.close();
  pickerQuestionId = null;
  updateOverlayState();
}

$("collection-dialog-close").addEventListener("click", closeCollectionDialog);
$("collection-cancel").addEventListener("click", closeCollectionDialog);
$("collection-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = $("collection-name").value;
  const result = collectionEditId
    ? window.ABStudyLists.rename(state.collections, collectionEditId, name)
    : window.ABStudyLists.create(state.collections, name);
  if (!result) {
    const error = $("collection-dialog-error");
    error.textContent = name.trim() ? t("collectionDuplicate") : t("collectionNameRequired");
    error.hidden = false;
    return;
  }
  persistCollections(result.data);
  closeCollectionDialog();
  if (pickerQuestionId) openCollectionPicker(pickerQuestionId);
});
$("collection-delete").addEventListener("click", () => {
  const list = state.collections.lists.find((item) => item.id === collectionEditId);
  if (!list || !window.confirm(t("collectionDeleteConfirm", list.name))) return;
  persistCollections(window.ABStudyLists.remove(state.collections, collectionEditId));
  closeCollectionDialog();
});
$("collection-picker-close").addEventListener("click", closeCollectionPicker);
$("collection-picker-cancel").addEventListener("click", closeCollectionPicker);
$("collection-picker-new").addEventListener("click", () => {
  const questionId = pickerQuestionId;
  closeCollectionPicker();
  pickerQuestionId = questionId;
  openCollectionDialog(null, true);
});
$("collection-picker-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!pickerQuestionId) return closeCollectionPicker();
  let next = state.collections;
  for (const input of $("collection-picker-options").querySelectorAll("[data-picker-list]")) {
    next = window.ABStudyLists.setMembership(next, input.dataset.pickerList, pickerQuestionId, input.checked);
  }
  persistCollections(next);
  closeCollectionPicker();
  notify(t("collectionAdded"));
});

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.append(area);
  area.select();
  const copied = document.execCommand("copy");
  area.remove();
  if (!copied) throw new Error("copy unavailable");
}

async function copyFormula(button) {
  try {
    await copyText(button.dataset.formulaTex);
    notify(t("copiedFormula"));
  } catch {
    notify(t("copyFailed"), true);
  }
}

function exportMarkdown(q, content) {
  const clean = (text) => text.replace(/^#[ \t]+[^\r\n]*(?:\r?\n|$)/, "").trim();
  const sections = [
    `# ${q.id} · ${bookName(q.book)} · ${t("exercise", q.ex)}`,
    `## ${t("question")}\n${clean(content.question)}`,
    `## ${t("answer")}\n${clean(content.answer)}`,
  ];
  if (content.detailed.trim()) sections.push(`## ${t("detailed")}\n${clean(content.detailed)}`);
  if (content.grading.trim()) sections.push(`## ${content.gradingLabel}\n${clean(content.grading)}`);
  return `${sections.join("\n\n")}\n`;
}

async function copyQuestionMarkdown(content) {
  try {
    await copyText(exportMarkdown(content.q, content));
    notify(t("copiedMarkdown"));
  } catch {
    notify(t("markdownCopyFailed"), true);
  }
}

async function downloadQuestionZip(content, canDownload) {
  const { q } = content;
  const images = new Map();
  const addImage = (id, file) => {
    const name = `${id}-${file}`;
    images.set(name, asset(id === q.id ? q : { id }, file));
    return `./${name}`;
  };
  const rewriteSection = (text, figures = [], label) => {
    const linked = new Set();
    const rewritten = text.replace(/(!\[(?:\\.|[^\\\]\r\n])*\]\()\/q\/([\w-]+)\/([\w.-]+)(\))/g,
      (_, start, id, file, end) => {
        const name = addImage(id, file);
        linked.add(name);
        return start + name + end;
      });
    const captions = figures.map((file, i) => {
      const name = addImage(q.id, file);
      return linked.has(name) ? "" : `![${label(i)}](${name})`;
    }).filter(Boolean);
    return [rewritten, ...captions].join("\n\n");
  };
  const detail = content.detailed.replace(diagramMarker, (marker, name) => {
    if (!Object.hasOwn(q.diags ?? {}, name)) return marker;
    const caption = (q.diags[name] || name).replace(/[\\[\]]/g, "\\$&");
    return `![${caption}](/q/${q.id}/${name}.svg)`;
  });
  const markdown = exportMarkdown(q, {
    question: rewriteSection(content.question, q.figs, (i) => t("fig", i + 1)),
    answer: rewriteSection(content.answer, q.refs, () => t("refFig")),
    detailed: rewriteSection(detail),
    grading: rewriteSection(content.grading),
    gradingLabel: content.gradingLabel,
  });
  const [{ createZip }, imageEntries] = await Promise.all([
    import("/zip.js"),
    Promise.all([...images].map(async ([name, url]) => {
      const response = await fetch(url);
      if (!response.ok || !response.headers.get("content-type")?.startsWith("image/")) {
        throw new Error(`Could not load an image from ${url}`);
      }
      return { name, bytes: new Uint8Array(await response.arrayBuffer()) };
    })),
  ]);
  if (!canDownload()) return false;
  const zip = createZip([{ name: `${q.id}.md`, bytes: new TextEncoder().encode(markdown) }, ...imageEntries]);
  const url = URL.createObjectURL(zip);
  try {
    downloadFile(url, `${q.id}.zip`);
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 30_000);
  }
  return true;
}

function downloadFile(url, filename) {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
}

function printQuestion(card) {
  if (solutionHidden(card)) return;
  const printable = [];
  for (const content of card.querySelectorAll(".solution-content")) {
    ensureSolution(card, content.dataset.solutionContent);
    const markdown = content.querySelector(".md");
    if (!markdown?.textContent.trim()) continue;
    printable.push({ content, hidden: content.hidden });
    content.hidden = false;
  }
  const folds = [...card.querySelectorAll(".q-steps details.step")].map((fold) => ({ fold, open: fold.open }));
  folds.forEach(({ fold }) => { fold.open = true; });
  const restore = () => {
    printable.forEach(({ content, hidden }) => { content.hidden = hidden; });
    folds.forEach(({ fold, open }) => { fold.open = open; });
    window.removeEventListener("afterprint", restore);
  };
  window.addEventListener("afterprint", restore);
  window.print();
  // Some embedded browsers do not dispatch afterprint for a cancelled dialog.
  setTimeout(restore, 1000);
}

// `swipe` is the finger's offset and how to release the card it was holding.
function go(index, swipe) {
  if (!state.cards.length) return;
  if (!state.focus) return scrollToCard(index);
  const from = state.index, direction = Math.sign(index - from);
  state.index = Math.max(0, Math.min(state.cards.length - 1, index));
  // The next few questions load ahead, so a neighbour is normally ready.
  turnCard(state.index === from ? 0 : direction, () => {
    swipe?.release();
    const loaded = renderItem({ direction });
    window.scrollTo({ top: 0 });
    return loaded;
  }, swipe?.dx);
}

enableCardSwipe($("item"), {
  canTurn: (direction) => state.ready && state.focus && state.cards.length > 1 &&
    state.index + direction >= 0 && state.index + direction < state.cards.length,
  turn: (direction, dx, release) => go(state.index + direction, { dx, release }),
});

function jumpRandom() {
  if (!state.cards.length) return;
  // Choose from all positions except the current one when possible.
  let at = Math.floor(Math.random() * Math.max(1, state.cards.length - 1));
  if (state.cards.length > 1 && at >= state.index) at++;
  if (!state.focus) render(at);
  else go(at);
}

// ---------- position and chapters ----------

function adjacentChapter(dir) {
  const select = $("chapter-select");
  for (let index = select.selectedIndex + dir; index > 0 && index < select.options.length; index += dir) {
    const option = select.options[index];
    if (!option.disabled) return option.value;
  }
  return "";
}

// The toolbar's "n / total": a box to type a number into, the total, and the
// current question's chapter. Chapters step only within one book, in order.
function updatePosition() {
  const total = state.cards.length;
  const box = $("goto");
  if (document.activeElement !== box) box.value = total ? String(state.index + 1) : "0";
  box.style.width = `${Math.max(2, String(total).length) + 1.5}ch`;
  const label = t(state.search ? "searchPositionLabel" : "listPositionLabel");
  $("position-label").textContent = label;
  $("total").textContent = `/ ${num(total)}`;
  const q = state.cards[state.index];
  const byChapter = state.scope !== "random";
  for (const id of ["prev-ch", "next-ch"]) {
    $(id).disabled = !byChapter || (state.chapter ? !adjacentChapter(id === "prev-ch" ? -1 : 1) : !total);
    $(id).title = byChapter ? t(id === "prev-ch" ? "prevCh" : "nextCh") : t("chapterNeedsBook");
  }
}

// To the first question of the next chapter (dir 1), or of this chapter's
// start and then the previous chapter's (dir -1), as a book's « » do.
function jumpChapter(dir) {
  if (state.scope === "random") return;
  if (state.chapter) {
    const next = adjacentChapter(dir);
    if (next) selectChapter(next);
    return;
  }
  if (!state.cards.length) return;
  const cards = state.cards;
  const here = chapterOf(cards[state.index]);
  let at = state.index;
  if (dir > 0) {
    while (at < cards.length && chapterOf(cards[at]) === here) at++;
    if (at >= cards.length) return;
  } else {
    while (at > 0 && chapterOf(cards[at - 1]) === here) at--;
    if (at === state.index) {
      if (at === 0) return;
      const prev = chapterOf(cards[at - 1]);
      at--;
      while (at > 0 && chapterOf(cards[at - 1]) === prev) at--;
    }
  }
  go(at);
}

$("goto").addEventListener("keydown", (event) => {
  if (event.key !== "Enter" || event.isComposing) return;
  event.preventDefault();
  const value = event.target.value.trim();
  event.target.blur();
  if (!value || !state.ready) return;
  if (/^\d+$/.test(value)) {
    if (Number(value) >= 1) go(Number(value) - 1);
    return;
  }
  openNavigation(true);
  setSearch(value);
});
$("goto").addEventListener("focus", (event) => event.target.select());
$("goto").addEventListener("blur", () => updatePosition());

// ---------- wiring ----------

function resizePanes(handle, percent, save = true) {
  const value = Math.max(25, Math.min(70, Math.round(percent)));
  handle.closest(".cols").style.setProperty("--question-width", `${value}%`);
  handle.setAttribute("aria-valuenow", String(value));
  if (save) store.set('ab.questionWidth', String(value));
}
function restorePaneWidth(card) {
  const handle = card.querySelector('.pane-resizer');
  if (!handle) return;
  const width = Number(store.get('ab.questionWidth'));
  if (Number.isFinite(width) && width >= 25 && width <= 70) resizePanes(handle, width, false);
}

document.addEventListener("pointerdown", (event) => {
  const handle = event.target.closest(".pane-resizer");
  if (!handle || event.button !== 0) return;
  event.preventDefault();
  handle.focus({ preventScroll: true });
  handle.setPointerCapture(event.pointerId);
  const move = (e) => {
    const rect = handle.closest(".cols").getBoundingClientRect();
    resizePanes(handle, 100 * (e.clientX - rect.left) / rect.width);
  };
  const end = () => {
    handle.removeEventListener("pointermove", move);
    handle.removeEventListener("lostpointercapture", end);
  };
  handle.addEventListener("pointermove", move);
  handle.addEventListener("lostpointercapture", end);
});

document.addEventListener("click", async (event) => {
  if (!state.ready) return;
  const target = event.target.closest("button, a");
  if (!target) {
    if (event.pointerType === "touch") {
      event.target.closest(".formula-inline")?.querySelector(".formula-copy-button")?.focus({ preventScroll: true });
    }
    return;
  }
  if (target.dataset.toggleFavorite) {
    const id = target.dataset.toggleFavorite;
    const wasFavorite = state.collections.favorites.includes(id);
    persistCollections(window.ABStudyLists.toggleFavorite(state.collections, id), id);
    notify(t(wasFavorite ? "favoriteRemoved" : "favoriteAdded"));
    return;
  }
  if (target.dataset.openCollectionPicker) {
    openCollectionPicker(target.dataset.openCollectionPicker);
    return;
  }
  if (target.dataset.collectionEdit) {
    openCollectionDialog(target.dataset.collectionEdit);
    return;
  }
  if (target.id === "new-collection") {
    openCollectionDialog();
    return;
  }
  if (target.closest("[data-solution-hidden] :is(.solution-tabs, .solution-content, .export-menu)")) {
    event.preventDefault();
    return;
  }
  // Pass only an opaque, per-tab lookup key to the lab. A copied link
  // without the matching session still opens the same question and filters.
  if (target.matches("[data-simulation]") && state.search) {
    try {
      const url = new URL(target.href);
      const token = crypto.randomUUID();
      sessionStorage.setItem("ab.labSearch", JSON.stringify({ token, id: url.searchParams.get("q"), query: state.search }));
      url.searchParams.set("returnKey", token);
      target.href = url.href;
    } catch { /* storage unavailable: filters still travel in the link */ }
  }
  if (target.matches(".revision-history") && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    const id = target.closest("[data-qid]").dataset.qid;
    const q = state.all.find(question => question.id === id);
    if (q?.history) {
      event.preventDefault();
      await openHistory(target, q);
    }
    return;
  }
  if (target.dataset.proxy) {
    // Phone menu: the same action as the toolbar button it stands in for.
    closeNavigation();
    $(target.dataset.proxy).click();
    return;
  }
  if (target.id === "study-mode") {
    toggleStudyMode();
  } else if (target.matches("[data-reveal-solution], [data-hide-solution]")) {
    const card = target.closest("[data-qid]");
    if (!state.studyMode) return;
    const reveal = target.hasAttribute("data-reveal-solution");
    if (reveal) state.revealedSolutions.add(card.dataset.qid);
    else state.revealedSolutions.delete(card.dataset.qid);
    updateSolutionVisibility(card);
    const control = card.querySelector(reveal ? "[data-hide-solution]" : "[data-reveal-solution]");
    control.focus();
    scheduleSolutionNavigation();
  } else if (target.matches("button[data-formula-tex]")) {
    event.preventDefault();
    await copyFormula(target);
  } else if (target.hasAttribute("data-current-step-toggle")) {
    toggleCurrentStep(target);
  } else if (target.dataset.stepsOpen !== undefined) {
    const content = target.closest('[data-solution-content="detailed"]');
    const navigation = solutionNavigation.get(target.closest(".solution-panel"));
    if (navigation) navigation.pinned = null;
    const menu = target.closest(".step-menu");
    menu.open = false;
    menu.querySelector("summary").focus({ preventScroll: true });
    for (const step of content.querySelectorAll("[data-step-number]")) step.open = target.dataset.stepsOpen === "true";
    scheduleSolutionNavigation();
  } else if (target.dataset.solutionTab) {
    selectSolutionTab(target, true);
  } else if (target.dataset.export === "print") {
    target.closest(".export-menu")?.removeAttribute("open");
    printQuestion(target.closest("[data-qid]"));
  } else if (target.dataset.export === "markdown") {
    target.closest(".export-menu")?.removeAttribute("open");
    await copyQuestionMarkdown(target.closest("[data-qid]").exportContent);
  } else if (target.dataset.export === "zip") {
    const card = target.closest("[data-qid]");
    const content = card.exportContent;
    const menu = target.closest(".export-menu");
    menu.open = false;
    menu.querySelector("summary").focus({ preventScroll: true });
    target.disabled = true;
    notify(t("exportZipPending"));
    try {
      const downloaded = await downloadQuestionZip(content, () =>
        !state.studyMode || (card.isConnected && !solutionHidden(card) && card.exportContent === content));
      if (downloaded) notify(t("exportZipReady"), false, 6500);
    } catch {
      notify(t("exportZipFailed"), true);
    } finally {
      target.disabled = false;
    }
  } else if (target.id === "clear-search-filters" || target.id === "search-all") {
    Object.assign(state, { scope: "all", chapter: "", level: "all", reviewedOnly: false, labsOnly: false });
    refilter();
    render(state.index);
    $("search").focus();
  } else if (target.id === "clear-reviewed") {
    setFilter("reviewedOnly", false);
  } else if (target.id === "clear-labs") {
    setFilter("labsOnly", false);
  } else if (target.classList.contains("row")) {
    const keep = state.cards[state.index]?.id;
    if (target.dataset.kind === "collection") {
      state.collection = target.dataset.key;
      refilter(keep);
      render(0);
      return;
    }
    if (target.dataset.kind === "scope" && target.dataset.key !== state.scope) state.chapter = "";
    state[target.dataset.kind] = target.dataset.key;
    refilter(keep);
    // A new filter starts the list from its top.
    render(0);
  } else if (target.id === "reading-view" || target.dataset.focusId) {
        if (target.dataset.focusId) {
      const at = state.cards.findIndex((q) => q.id === target.dataset.focusId);
      if (at < 0) return;
      state.index = at;
      state.focus = true;
    } else state.focus = !state.focus;
    render(state.index);
  } else if (target.id === "prev-ch" || target.id === "next-ch") {
    closeNavigation();
    jumpChapter(target.id === "prev-ch" ? -1 : 1);
  } else if (target.id === "prev") {
    go(state.index - 1);
    if (event.detail) target.blur();
  } else if (target.id === "next") {
    go(state.index + 1);
    // After a mouse click, a later arrow key must not draw a focus ring here.
    if (event.detail) target.blur();
  } else if (target.id === "mobile-random") {
    jumpRandom();
    closeNavigation();
  } else if (target.dataset.zoom) {
    event.preventDefault();
    openZoom(target.dataset.zoom, target);
  }
});

$("zoom").addEventListener("click", () => { $("zoom").hidden = true; });

document.addEventListener("keydown", (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  if (event.isComposing || event.keyCode === 229) return;
  // Dialog controls work while loading, and own Escape before reader shortcuts.
  const activeDialog = document.querySelector("dialog[open]");
  if (activeDialog) {
    if (event.key === "Tab") keepDialogFocus(event, activeDialog);
    else if (event.key === "Escape") {
      event.preventDefault();
      if (!$("zoom").hidden) { $("zoom").hidden = true; return; }
      if (activeDialog === navigationDialog) closeNavigation();
      else activeDialog.close();
    }
    return;
  }
  if (event.key === "Escape" && event.target === $("search") && (event.target.value || state.search)) {
    event.preventDefault();
    event.target.value = "";
    setSearch("");
    return;
  }
  if (!state.ready) return;
  if (event.key === "?" && !event.target.closest("input, textarea")) {
    event.preventDefault();
    openShortcuts();
    return;
  }
  if (event.target.matches(".pane-resizer") && ["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
    event.preventDefault();
    resizePanes(event.target, event.key === "Home" ? 25 : event.key === "End" ? 70 : Number(event.target.getAttribute("aria-valuenow")) + (event.key === "ArrowRight" ? 2 : -2));
    return;
  }
  const tab = event.target.closest('[role="tab"]');
  if (tab && ["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
    event.preventDefault();
    const tabs = [...tab.parentElement.querySelectorAll('[role="tab"]')].filter((b) => !b.hidden);
    const at = tabs.indexOf(tab);
    const next = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : (at + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    tabs[next].focus({ preventScroll: true });
    selectSolutionTab(tabs[next], true);
    return;
  }
  // Let native Enter/Space activate tabs.
  if (tab) return;
  const stepMenu = event.target.closest(".step-menu[open]");
  if (stepMenu && event.key === "Escape") {
    event.preventDefault();
    stepMenu.open = false;
    stepMenu.querySelector("summary").focus({ preventScroll: true });
    return;
  }
  if (event.target.closest(".solution-tools, .export-menu, .formula-copy-button, #chapter-select-control") && ["Enter", " "].includes(event.key)) return;
  if (event.target.closest(".image-view") && ["Enter", " "].includes(event.key)) return;
  if (event.target.closest("#search-results") && ["Enter", " "].includes(event.key)) return;
  if (event.key === "Escape") {
    $("zoom").hidden = true;
    if (event.target.blur) event.target.blur();
    return;
  }
  const overflow = event.target.closest('[data-reader-overflow]');
  if (overflow && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
    event.preventDefault();
    overflow.scrollLeft = event.key === 'Home' ? 0 : event.key === 'End' ? overflow.scrollWidth : overflow.scrollLeft + (event.key === 'ArrowRight' ? 48 : -48);
    return;
  }
  if (event.target.closest("input, textarea, select, [data-reader-overflow]")) return;
  if (event.target.isContentEditable) return;
  if (event.key === "ArrowLeft" && event.shiftKey) jumpChapter(-1);
  else if (event.key === "ArrowRight" && event.shiftKey) jumpChapter(1);
  else if (event.key === "ArrowLeft") go(state.index - 1);
  else if (event.key === "ArrowRight") go(state.index + 1);
  else if (event.key === "r" || event.key === "R") jumpRandom();
  else if (event.key === "/") { event.preventDefault(); openNavigation(true); }
  else return;
  event.preventDefault();
});

let searchTimer;
let composingSearch = false;
let pendingSearchId;

// A cold index temporarily produces an empty list. Retain the selected
// question until we can decide if it belongs to the new results.
function applySearch(value, keepId) {
  state.search = value.trim().slice(0, SEARCH_MAX);
  searchLimit = SEARCH_PAGE_SIZE;
  pendingSearchId = undefined;
  if (state.search && !searchReference(state.search)) {
    const chinese = hasHan(state.search);
    if (!(chinese ? searchTextZh : searchText || state.all[0]?.t !== undefined)) {
      pendingSearchId = keepId;
      loadSearch(chinese);
    }
  }
  refilter(keepId);
}

function setSearch(value) {
  clearTimeout(searchTimer);
  value = value.slice(0, SEARCH_MAX);
  $("search").value = value;
  if (!state.ready) return;
  applySearch(value, state.cards[state.index]?.id ?? pendingSearchId);
  render(state.index);
}

$("search").addEventListener("compositionstart", () => {
  composingSearch = true;
  clearTimeout(searchTimer);
});
$("search").addEventListener("input", (event) => {
  clearTimeout(searchTimer);
  if (!event.isComposing && !composingSearch && event.target.value.trim() !== state.search) {
    searchTimer = setTimeout(() => setSearch(event.target.value), 150);
  }
});
$("search").addEventListener("compositionend", (event) => {
  composingSearch = false;
  setSearch(event.target.value);
});

function setFilter(key, enabled) {
  state[key] = enabled;
  refilter(state.cards[state.index]?.id);
  render(state.index);
}

$("reviewed-only").addEventListener("change", (event) => setFilter("reviewedOnly", event.target.checked));
$("labs-only").addEventListener("change", (event) => setFilter("labsOnly", event.target.checked));

function selectChapter(chapter) {
  if (chapter && chapter !== state.chapter && !chapterChoices().get(chapter)?.count) return;
  const current = state.cards[state.index]?.id;
  state.chapter = chapter;
  refilter(current);
  render(state.index);
}

$("chapter-select").addEventListener("change", (event) => selectChapter(event.target.value));
const chapterTrigger = $("chapter-select-trigger");
const chapterMenu = $("chapter-select-menu");
const chapterControl = $("chapter-select-control");

function setChapterMenu(open) {
  chapterMenu.hidden = !open;
  chapterTrigger.setAttribute("aria-expanded", String(open));
}

chapterTrigger.addEventListener("click", (event) => {
  setChapterMenu(chapterMenu.hidden);
  if (!chapterMenu.hidden) {
    const selected = chapterMenu.querySelector(".is-selected");
    if (event.detail === 0) selected?.focus();
    else selected?.scrollIntoView({ block: "nearest" });
  }
});
chapterControl.addEventListener("keydown", (event) => {
  const { key } = event;
  if (key === "Escape" && !chapterMenu.hidden) {
    event.preventDefault();
    event.stopPropagation();
    setChapterMenu(false);
    chapterTrigger.focus();
    return;
  }
  if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(key)) return;
  if (chapterMenu.hidden && (key === "Home" || key === "End")) return;
  event.preventDefault();
  setChapterMenu(true);
  const options = [...chapterMenu.querySelectorAll("button:not(:disabled)")];
  const at = options.indexOf(document.activeElement);
  if (key === "Home") options[0]?.focus();
  else if (key === "End") options.at(-1)?.focus();
  else if (at < 0) chapterMenu.querySelector(".is-selected")?.focus();
  else options[at + (key === "ArrowDown" ? 1 : -1)]?.focus();
});
chapterMenu.addEventListener("click", (event) => {
  const option = event.target.closest("[data-chapter-value]");
  if (!option || option.disabled) return;
  const select = $("chapter-select");
  const restoreFocus = document.activeElement === option;
  setChapterMenu(false);
  if (restoreFocus) chapterTrigger.focus();
  select.value = option.dataset.chapterValue;
  select.dispatchEvent(new Event("change", { bubbles: true }));
});
chapterControl.addEventListener("focusout", (event) => {
  if (!chapterControl.contains(event.relatedTarget)) setChapterMenu(false);
});
document.addEventListener("click", (event) => {
  if (!chapterControl.contains(event.target)) setChapterMenu(false);
});
$("chapter-question").addEventListener("change", (event) => {
  const id = event.target.value;
  const at = state.cards.findIndex((q) => q.id === id);
  if (at < 0) return;
  if (navigationDialog.open) closeNavigation();
  if (!state.focus) render(at);
  else go(at);
});
$("search-matches").addEventListener("click", (event) => {
  const id = event.target.closest("[data-search-id]")?.dataset.searchId;
  const at = state.cards.findIndex((q) => q.id === id);
  if (at < 0) return;
  if (navigationDialog.open) closeNavigation();
  go(at);
  const card = !state.focus ? $(`card-${id}`) : $("item");
  card?.querySelector(".question-panel")?.focus({ preventScroll: true });
});
$("search-more").addEventListener("click", () => {
  const firstNew = searchLimit;
  searchLimit += SEARCH_PAGE_SIZE;
  renderSearchResults();
  $("search-matches").querySelectorAll("button")[firstNew]?.focus();
});
$("search-retry").addEventListener("click", () => {
  loadSearch(hasHan(state.search));
  $("search").focus();
  renderSearchResults();
});

// ---------- reading context and session bookmarks ----------
// Bookmarks belong to this tab, content version and language, and are bounded.
let activeReader = null;
let readerFrame = null;
const readerText = (en, zh) => lang === 'zh' ? zh : en;
const readerBounded = panel => ['auto', 'scroll'].includes(getComputedStyle(panel).overflowY);
function readerContentTop(panel) {
  return headerBottom() + (panel.closest('.reader') ? panel.querySelector('.solution-tabs').getBoundingClientRect().height : 0);
}
function readerBookmarks() {
  try {
    const value = JSON.parse(sessionStorage.getItem('ab.reader.positions') || '{}');
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  } catch { return {}; }
}
function saveReaderPosition() {
  const r = activeReader;
  if (!r || !r.panel.isConnected || !r.ready || r.dialog.open) return;
  const bounded = readerBounded(r.panel);
  const value = {
    tab: r.panel.querySelector('[aria-selected=true]').dataset.solutionTab,
    left: r.question.scrollTop, right: r.panel.scrollTop, page: scrollY, bounded,
    folds: solutionFolds(r.card),
  };
  const all = readerBookmarks();
  delete all[r.key];
  all[r.key] = value;
  try { sessionStorage.setItem('ab.reader.positions', JSON.stringify(Object.fromEntries(Object.entries(all).slice(-50)))); } catch {}
}
function refreshReaderExperience() {
  if (readerFrame !== null) return;
  readerFrame = requestAnimationFrame(() => {
    readerFrame = null;
    const r = activeReader;
    if (!r?.panel.isConnected) return;
    r.card.style.setProperty('--reader-top', `${Math.max(0, headerBottom())}px`);
    if (readerBounded(r.panel) && r.dialog.open) r.dialog.close();
    r.context.hidden = readerBounded(r.panel) || r.panel.getBoundingClientRect().top > headerBottom() + 80;
    for (const box of r.card.querySelectorAll('.md .katex-display, .md table')) {
      if (!box.clientWidth) continue;
      const wide = box.scrollWidth > box.clientWidth + 2;
      box.toggleAttribute('data-reader-overflow', wide);
      box.toggleAttribute('data-scroll-end', !wide || box.scrollLeft + box.clientWidth >= box.scrollWidth - 2);
      if (wide) {
        box.tabIndex = 0;
        box.setAttribute('aria-label', readerText('Scroll horizontally to read the full formula or table', '左右滚动查看完整公式或表格'));
      } else {
        box.removeAttribute('tabindex');
        box.removeAttribute('aria-label');
      }
    }
  });
}
document.addEventListener('scroll', (event) => {
  const box = event.target;
  if (box instanceof Element && box.hasAttribute('data-reader-overflow')) {
    box.toggleAttribute('data-scroll-end', box.scrollLeft + box.clientWidth >= box.scrollWidth - 2);
  }
}, { capture: true, passive: true });
const readerKey = q => `${q.id}:${q.v || ''}:${lang}:`;
function prepareReaderExperience(card, q, saved) {
  if (!card.classList.contains('reader')) return;
  card.querySelectorAll('.reader-context, .question-peek').forEach(el => el.remove());
  const panel = card.querySelector('.solution-panel');
  const question = card.querySelector('.question-panel');
  const context = document.createElement('div');
  context.className = 'reader-context';
  context.hidden = true;
  const excerpt = readingText(question.querySelector('.q-question'));
  context.innerHTML = `<span><strong>${esc(q.id)}</strong> <span class="question-excerpt">${esc(excerpt)}</span></span><button type="button" class="btn" aria-haspopup="dialog">${readerText('Question & figures', '回看题目与题图')}</button>`;
  const dialog = document.createElement('dialog');
  dialog.className = 'question-peek';
  dialog.setAttribute('aria-label', `${q.id} ${t('question')}`);
  dialog.innerHTML = `<div class="dialog-head"><h2>${q.id} ${t('question')}</h2><button type="button" class="btn">${t('backToReading')}</button></div><div class="question-peek-content"></div>`;
  panel.prepend(context);
  card.append(dialog);
  const marker = document.createComment('question position');
  let peekTop = 0;
  context.querySelector('button').onclick = () => {
    peekTop = scrollY;
    question.before(marker);
    dialog.querySelector('.question-peek-content').append(question);
    dialog.append($("zoom"));
    dialog.showModal();
    document.body.classList.add('overlay-open');
    dialog.querySelector('button').focus({ preventScroll: true });
  };
  // Put the question back the moment the peek closes. The dialog's own "close"
  // event arrives a task later, and until then the reader would have no question
  // panel: close() restores at once, the event covers a close the browser makes.
  const restoreQuestion = () => {
    if (!marker.isConnected) return;
    $("zoom").hidden = true;
    document.body.append($("zoom"));
    marker.replaceWith(question);
    updateOverlayState();
    window.scrollTo(0, peekTop);
    context.querySelector('button').focus({ preventScroll: true });
    refreshReaderExperience();
  };
  const closeDialog = dialog.close.bind(dialog);
  dialog.close = (value) => { closeDialog(value); restoreQuestion(); };
  dialog.querySelector('button').onclick = () => dialog.close();
  dialog.addEventListener('close', restoreQuestion);
  restorePaneWidth(card);
  const key = readerKey(q);
  const r = activeReader = { card, panel, question, context, dialog, key, ready: false };
  restoreReaderPosition(r, saved);
}

function prepareStepJump(panel, navigation) {
  const menu = navigation.tools.querySelector('.step-menu-items');
  const label = document.createElement('label');
  label.className = 'step-jump-label';
  label.textContent = readerText('Jump to step', '跳转步骤');
  const select = document.createElement('select');
  select.className = 'step-jump';
  select.setAttribute('aria-label', label.textContent);
  select.append(new Option(readerText('Choose a section', '选择步骤或结论'), ''));
  navigation.sections.forEach((section, i) => select.append(new Option(readingText(section.querySelector('summary')), String(i))));
  label.append(select);
  menu.querySelector('.step-jump-label')?.remove();
  menu.append(label);
  select.onchange = () => {
    if (select.value === '') return;
    const section = navigation.sections[Number(select.value)];
    section.open = true;
    select.closest('details').open = false;
    const bounded = readerBounded(panel);
    const top = (bounded ? panel.getBoundingClientRect().top + navigation.tabs.offsetHeight : readerContentTop(panel)) + navigation.tools.offsetHeight + 8;
    const scroller = bounded ? panel : document.scrollingElement;
    scroller.scrollTop += section.getBoundingClientRect().top - top;
    navigation.pinned = section;
    navigation.pinnedScroll = scroller.scrollTop;
    navigation.tools.querySelector('[data-current-step-toggle]').focus({ preventScroll: true });
    select.value = '';
    scheduleSolutionNavigation();
  };
}

function restoreReaderPosition(r, saved) {
  const { card, question, panel } = r;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    if (activeReader !== r || !card.isConnected) return;
    if (saved && saved.bounded === readerBounded(panel)) {
      const position = n => Number.isFinite(n) && n >= 0 ? n : 0;
      question.scrollTop = position(saved.left);
      if (!solutionHidden(card)) {
        panel.scrollTop = position(saved.right);
        if (!saved.bounded) window.scrollTo(0, position(saved.page));
      } else if (!saved.bounded) {
        const solutionTop = panel.getBoundingClientRect().top + scrollY - headerBottom();
        window.scrollTo(0, Math.min(position(saved.page), solutionTop));
      }
    }
    r.ready = true;
    refreshReaderExperience();
    scheduleSolutionNavigation();
  }));
}
document.addEventListener('scroll', refreshReaderExperience, { capture: true, passive: true });
document.addEventListener('load', refreshReaderExperience, true);
document.addEventListener('toggle', refreshReaderExperience, true);
document.addEventListener('click', refreshReaderExperience);
window.addEventListener('resize', refreshReaderExperience, { passive: true });
window.addEventListener('pagehide', saveReaderPosition);

// ---------- start ----------

const feedbackDialog = $("feedback-dialog");
const feedbackNote = $("feedback-note");
const feedbackDrafts = new Map();
let feedbackContext;

function feedbackDraftKey() {
  return feedbackContext ? feedbackContext.key : "";
}

function selectedFeedbackCategory() {
  return document.querySelector('input[name="feedback-category"]:checked')?.value || "";
}

function updateFeedbackSubmit() {
  $("feedback-continue").disabled = !selectedFeedbackCategory() || !feedbackNote.value.trim();
}

function feedbackLocation() {
  const { card, question } = feedbackContext;
  const area = FEEDBACK_AREAS.find(item => item.key === $("feedback-area").value) || FEEDBACK_AREAS[0];
  const contentLang = card.querySelector(area.selector)?.lang || lang;
  const label = [bookName(question.book), question.ex, question.id, t(area.label), contentLang].join(" · ");
  return { area, contentLang, label };
}

function renderFeedbackChoices() {
  $("feedback-area").innerHTML = FEEDBACK_AREAS.map((area) => `<option value="${area.key}">${esc(t(area.label))}</option>`).join("");
  $("feedback-types").innerHTML = FEEDBACK_CATEGORIES.map((category, index) => `
    <label class="feedback-choice">
      <input type="radio" name="feedback-category" value="${category.key}"${index === 0 ? " required" : ""}>
      <span>${esc(t(category.label))}</span>
    </label>`).join("");
}

$("item").addEventListener("click", event => {
  const button = event.target.closest(".feedback-open");
  if (!button) return;
  const card = button.closest("[data-qid]");
  const q = state.all.find(question => question.id === card.dataset.qid);
  const panel = card.querySelector(".solution-content:not([hidden])");
  const tab = panel.dataset.solutionContent;
  const contentLang = panel.querySelector(".md").lang;
  const version = card.dataset.contentVersion;
  feedbackContext = { card, question: q, version, key: [q.id, version, tab, contentLang].join("/") };
  renderFeedbackChoices();
  const draft = feedbackDrafts.get(feedbackDraftKey()) || {};
  $("feedback-area").value = draft.area || tab;
  $("feedback-context").textContent = feedbackLocation().label;
  const category = [...document.querySelectorAll('input[name="feedback-category"]')].find((input) => input.value === draft.category);
  if (category) category.checked = true;
  feedbackNote.value = draft.note || "";
  updateFeedbackSubmit();
  feedbackDialog.showModal();
  feedbackNote.focus();
});
$("feedback-close").onclick = () => feedbackDialog.close();
$("feedback-continue").addEventListener("click", () => {
  if (!$("feedback-continue").disabled) {
    feedbackDialog.close();
    updateOverlayState();
  }
});
feedbackNote.addEventListener("input", () => {
  updateFeedbackSubmit();
  if (feedbackContext) feedbackDrafts.set(feedbackDraftKey(), { area: $("feedback-area").value, category: selectedFeedbackCategory(), note: feedbackNote.value });
});
$("feedback-area").addEventListener("change", () => {
  if (!feedbackContext) return;
  $("feedback-context").textContent = feedbackLocation().label;
  feedbackDrafts.set(feedbackDraftKey(), { area: $("feedback-area").value, category: selectedFeedbackCategory(), note: feedbackNote.value });
});
$("feedback-types").addEventListener("change", () => {
  updateFeedbackSubmit();
  if (feedbackContext) feedbackDrafts.set(feedbackDraftKey(), { area: $("feedback-area").value, category: selectedFeedbackCategory(), note: feedbackNote.value });
});
$("feedback-form").addEventListener("submit", () => {
  if (feedbackContext) feedbackDrafts.delete(feedbackDraftKey());
  feedbackDialog.close();
  updateOverlayState();
});
$("feedback-form").addEventListener("formdata", event => {
  if (feedbackContext) feedbackDrafts.delete(feedbackDraftKey());
  feedbackDialog.close();
  updateOverlayState();
  const category = selectedFeedbackCategory();
  const { question: q, version } = feedbackContext;
  const { area, contentLang, label } = feedbackLocation();
  const categoryLabel = FEEDBACK_CATEGORIES.find((item) => item.key === category) || FEEDBACK_CATEGORIES.at(-1);
  const link = new URL("https://analog-bibles.tokenzhang.com/browse");
  link.search = new URLSearchParams({ scope: q.book, id: q.id, lang: contentLang });
  const releaseCommit = version && indexReleaseCommit;
  const metadata = [
    "qid=" + q.id,
    "section=" + area.key,
    "lang=" + contentLang,
    "category=" + category,
    "reviewStatus=" + (version && q.reviewStatus || "UNREVIEWED"),
  ];
  if (version) metadata.push("version=" + version);
  const details = [`[${label}](${link.href})` + (version ? ` · ${version}` : "")];
  if (releaseCommit) {
    const snapshot = `https://github.com/cascode-ai/analog-bibles/tree/${releaseCommit}/${encodeURIComponent(q.book)}/${encodeURIComponent(q.id)}`;
    details.push(`[${t("feedbackSnapshot")} · ${releaseCommit.slice(0, 12)}](${snapshot})`);
    metadata.push("releaseCommit=" + releaseCommit);
  }
  details.push(
    `**${t("feedbackArea")}:** ${t(area.label)}`,
    `**${t("feedbackType")}:** ${t(categoryLabel.label)}`,
    `**${t("feedbackPrompt")}:**`,
    feedbackNote.value.trim(),
  );
  event.formData.set("title", `[${q.id}] ${bookName(q.book)} ${q.ex} · ${t("feedback")}`);
  event.formData.set("body", `${details.join("\n\n")}\n\n<!-- analog-bibles-feedback\n${metadata.join("\n")}\n-->`);
});

function renderMissingQuestion() {
  activeReader = null;
  const label = t("questionNotFound");
  const id = state.missingQuestionId.slice(0, 80);
  document.title = `${label} · Analog Bibles`;
  document.body.classList.add("missing-question");
  $("item").innerHTML = `<div class="empty">
    <p role="status">${esc(label)}${id ? ` (${esc(id)})` : ""}</p>
    <a href="/browse?lang=${lang}">${t("browse")}</a>
  </div>`;
}

function restoreSearch() {
  let query = window.history?.state?.readerSearch;
  if (params.has("returnKey")) {
    try {
      const saved = JSON.parse(sessionStorage.getItem("ab.labSearch"));
      if (saved?.token === params.get("returnKey") && saved.id === params.get("id")) {
        query = saved.query;
        sessionStorage.removeItem("ab.labSearch");
      }
    } catch { /* storage unavailable */ }
  }
  if (typeof query === "string" && query.length <= SEARCH_MAX) $("search").value = query;
}

let indexReleaseCommit;
(async () => {
  applyLanguage();
  restoreSearch();
  try {
    // Only the hashed index loaded by the page is tied to its release commit.
    const index = window.AB?.indexP?.then((questions) => {
      indexReleaseCommit = window.AB.releaseCommit;
      return questions;
    });
    state.all = await (index ?? Promise.reject()).catch(() => getJSON("/index.json"));
  } catch {
    $("item").innerHTML = `<p class="empty">${t("indexFailed")}</p>`;
    return;
  }
  if (state.collection !== "favorites" && state.collection && !state.collections.lists.some((list) => list.id === state.collection)) state.collection = "";
  const wanted = params.get("id");
  const linkedQuestion = state.all.find(q => q.id === wanted);
  if (wanted !== null && !linkedQuestion) {
    state.missingQuestionId = wanted;
    renderMissingQuestion();
    trackVisit();
    return;
  }
  state.shuffled = shuffle(state.all);
  if (state.chapter && !chapterChoices().has(state.chapter)) state.chapter = "";
  refilter(wanted);
  // A bookmarked question can lose approval. Keep the reviewed scope in that case.
  const excludedByReview = state.reviewedOnly && linkedQuestion?.reviewStatus !== "APPROVED";
  const excludedByLabs = state.labsOnly && !linkedQuestion?.sim;
  const excludedByCollection = Boolean(state.collection && linkedQuestion && !matches(linkedQuestion));
  if (wanted && !excludedByReview && !excludedByLabs && !excludedByCollection && state.cards[state.index]?.id !== wanted) {
    // The linked question is outside the filters in the link: show it among all.
    state.level = "all";
    if (linkedQuestion && state.scope !== "all" && state.scope !== "random") state.scope = linkedQuestion.book;
    if (!linkedQuestion || chapterOf(linkedQuestion) !== state.chapter) state.chapter = "";
    refilter(wanted);
  }
  state.ready = true;
  if (!composingSearch && $("search").value) {
    clearTimeout(searchTimer);
    applySearch($("search").value, wanted);
  }
  if (!state.focus) renderFeed(wanted ? state.index : 0);
  else renderItem();
  // After the questions are up, so counting never delays the first paint.
  trackVisit();
})();

// The top bar changes height over 200 ms; what sticks below it follows each frame.
document.documentElement?.addEventListener?.("barchange", () => {
  cancelAnimationFrame(barFollower);
  const until = performance.now() + 300;
  (function follow() {
    refreshReaderExperience();
    scheduleSolutionNavigation();
    if (performance.now() < until) barFollower = requestAnimationFrame(follow);
  })();
});
