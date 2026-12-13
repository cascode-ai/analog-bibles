import {
  alignForDisplay,
  composeDeck,
  composeTestbench,
  formatSiTick,
  formatSiUnit,
  maxRawBytes,
  readCanvasRaw,
} from "./experiment.js";

const $ = (id) => document.getElementById(id);
const query = new URLSearchParams(location.search);
const getStored = (key) => {
  try { return localStorage.getItem(key); } catch { return null; }
};
const setStored = (key, value) => {
  try { localStorage.setItem(key, value); } catch {}
};
const queryLang = query.get("lang");
const storedLang = getStored("ab.lang") || getStored("analog-bibles-lang");
let zh = queryLang === "zh" || (queryLang !== "en" && storedLang === "zh");
const label = (english, chinese) => zh ? chinese : english;
const words = {
  "teaching-title": ["Model and coverage", "模型与覆盖范围"],
  back: ["Back to problem", "返回题目"],
  "all-labs": ["All labs", "全部实验"],
  "circuit-title": ["Circuit", "原理图"],
  run: ["Run", "运行"],
  reset: ["Reset", "重置"],
  cancel: ["Cancel", "取消"],
  "results-title": ["Waveforms", "波形"],
  "import-raw": ["Import Canvas RAW", "导入 Canvas 波形"],
  "show-default": ["Reveal reference", "显示参考波形"],
  "files-title": ["SPICE files", "SPICE 文件"],
  "deck-title": ["Executable deck", "可执行网表"],
  "netlist-download": ["Download netlist", "下载网表"],
  "bench-download": ["Download testbench", "下载 Testbench"],
  "deck-download": ["Download executable deck", "下载可执行网表"],
  "project-download": ["Download Canvas project", "下载 Canvas 工程"],
  copy: ["Copy deck", "复制网表"],
};

const timeoutMs = 20_000;
const plots = [];
let uPlot;
let baseline = null;
let current = null;
let imported = null;
let active = null;
let downloadURLs = [];
let runSeq = 0;
let simWorker = null;
let workerSeeded = false;
let runtimeAssetsPromise = null;
let loadStatus = () => label("Loading simulation…", "正在加载实验…");
let runStatus = () => "";
let rawError = () => "";
let refreshLoadedLanguage = null;

function setRunStatus(render) {
  runStatus = render;
  $("run-state").textContent = render();
}

function setRawError(render) {
  rawError = render;
  const text = render();
  $("raw-status").textContent = text;
  $("raw-status").hidden = !text;
}

function applyLanguage() {
  for (const [id, text] of Object.entries(words)) $(id).textContent = label(...text);
  document.documentElement.lang = zh ? "zh-CN" : "en";
  const switchText = zh ? "Switch to English" : "切换到中文";
  const switchButton = $("lang-switch");
  if (switchButton) {
    switchButton.title = switchText;
    switchButton.setAttribute("aria-label", switchText);
    const switchLabel = $("lang-switch-label");
    if (switchLabel) switchLabel.textContent = switchText;
  }
  const brand = $("brand");
  if (brand) brand.href = zh ? "/zh/" : "/?lang=en";
  $("load-state").textContent = loadStatus();
  $("run-state").textContent = runStatus();
  const rawText = rawError();
  $("raw-status").textContent = rawText;
  $("raw-status").hidden = !rawText;
  if (refreshLoadedLanguage) refreshLoadedLanguage();
  else {
    const next = zh ? "zh" : "en";
    $("back").textContent = label("Browse problems", "浏览题目");
    const browse = new URLSearchParams({ lang: next });
    if (query.get("study") === "1") browse.set("study", "1");
    $("back").href = "/browse?" + browse;
    document.title = label("Simulation Lab", "仿真实验馆") + " · Analog Bibles";
    for (const element of $("directory").querySelectorAll("[data-en]")) {
      element.textContent = zh ? element.dataset.zh : element.dataset.en;
    }
    for (const link of $("directory").querySelectorAll("a")) {
      const url = new URL(link.href);
      url.searchParams.set("lang", next);
      if (query.get("study") === "1") url.searchParams.set("study", "1");
      link.href = url.pathname + url.search;
    }
  }
}

$("lang-switch")?.addEventListener("click", () => {
  zh = !zh;
  const next = zh ? "zh" : "en";
  setStored("ab.lang", next);
  setStored("analog-bibles-lang", next);
  try {
    const url = new URL(location.href);
    url.searchParams.set("lang", next);
    history.replaceState(null, "", url);
  } catch {}
  applyLanguage();
});

applyLanguage();

function loadRuntimeAssets() {
  if (!runtimeAssetsPromise) {
    const wasmUrl = window.AB_SIM?.wasm ?? new URL("./vendor/ngspice.wasm", import.meta.url).href;
    const spinitUrl = window.AB_SIM?.spinit ?? new URL("./vendor/spinit", import.meta.url).href;
    runtimeAssetsPromise = Promise.all([
      fetch(wasmUrl).then(async (response) => {
        if (!response.ok) throw new Error("ngspice asset: " + response.status);
        if (typeof WebAssembly.compileStreaming === "function") {
          try { return await WebAssembly.compileStreaming(response.clone()); } catch {}
        }
        return WebAssembly.compile(await response.arrayBuffer());
      }),
      fetch(spinitUrl).then((response) => {
        if (!response.ok) throw new Error("ngspice asset: " + response.status);
        return response.text();
      }),
    ]).then(([wasmModule, spinit]) => ({ wasmModule, spinit }))
      .catch((error) => {
        runtimeAssetsPromise = null;
        throw error;
      });
  }
  return runtimeAssetsPromise;
}

function resetWorker() {
  if (simWorker) {
    simWorker.terminate();
    simWorker = null;
  }
  workerSeeded = false;
}

function getWorker() {
  if (!simWorker) {
    simWorker = new Worker(new URL("./worker.js", import.meta.url), { type: "module" });
    workerSeeded = false;
  }
  return simWorker;
}

function setDownload(id, source, filename) {
  const url = URL.createObjectURL(new Blob([source], { type: "text/plain" }));
  downloadURLs.push(url);
  const link = $(id);
  link.href = url;
  link.download = filename;
}

function showTable(container, spec, reference, result, resultLabel) {
  const table = document.createElement("table");
  table.className = "sim-table";
  const head = table.createTHead().insertRow();
  const headers = [label("Quantity", "测量量"), ...(reference ? [label("Reference", "参考工况")] : []),
    ...(result ? [resultLabel] : [])];
  for (const text of headers) {
    const cell = document.createElement("th");
    cell.scope = "col";
    cell.textContent = text;
    head.append(cell);
  }
  const body = table.createTBody();
  const format = new Intl.NumberFormat(zh ? "zh" : "en", { maximumSignificantDigits: 5 });
  spec.columns.forEach((column, index) => {
    const row = body.insertRow();
    const name = document.createElement("th");
    name.scope = "row";
    name.textContent = zh ? column.zh ?? column.label : column.label;
    row.append(name);
    for (const run of [reference, result].filter(Boolean)) {
      row.insertCell().textContent = format.format(run.values[index] * (column.scale ?? 1)) + " " + column.unit;
    }
  });
  container.append(table);
}

function scaleSamples(values, scale = 1) {
  return scale === 1 ? values : values.map((value) => value === null ? null : value * scale);
}

function redraw(config) {
  const displayed = imported ?? current;
  const resultLabel = imported ? label("Canvas result", "Canvas 结果") : label("Last run", "上次运行");
  for (const plot of plots.splice(0)) plot.destroy();
  $("plots").replaceChildren();
  $("plot-key").replaceChildren();
  $("plot-key").hidden = !baseline && !displayed;
  $("plot-empty").hidden = Boolean(baseline || displayed);
  if (!baseline && !displayed) {
    $("plot-empty").textContent = label("Run the testbench to see your results.", "运行 Testbench 后查看结果。");
    return;
  }

  if (baseline && (!displayed || !config.plots.every((spec) => spec.group))) {
    const item = document.createElement("span");
    item.textContent = label("Reference", "参考工况");
    $("plot-key").append(item);
  }
  if (displayed) {
    const item = document.createElement("span");
    item.className = "sim-key-current";
    item.textContent = imported ? resultLabel + " · " + imported.filename
      : resultLabel + " · " + config.parameters.map((parameter) =>
        parameter.id + " " + current.values[parameter.id] + (parameter.unit ? " " + parameter.unit : "")).join(", ");
    $("plot-key").append(item);
  }

  const css = getComputedStyle(document.body);
  const muted = css.getPropertyValue("--muted").trim();
  const grid = css.getPropertyValue("--border").trim();
  const live = css.getPropertyValue("--accent").trim();
  config.plots.forEach((spec, index) => {
    const reference = baseline?.[index];
    const result = displayed?.waveforms[index];
    if (spec.table) {
      if (reference || result) showTable($("plots"), spec, reference, result, resultLabel);
      return;
    }
    if (spec.group) {
      const colors = Array.from({ length: spec.columns.length }, (_, i) =>
        css.getPropertyValue("--sim-series-" + i).trim() || live);
      const data = result ?? reference;
      const names = spec.columns.map((column) => zh ? column.zh ?? column.label : column.label);
      const figure = document.createElement("div");
      $("plots").append(figure);
      const axis = { stroke: muted, grid: { stroke: grid } };
      const chart = new uPlot({
        width: Math.max(220, figure.clientWidth),
        height: 310,
        scales: { x: { time: false } },
        axes: [{ ...axis, label: spec.x + " (" + spec.xUnit + ")" },
          { ...axis, label: (spec.y ?? "") + " (" + spec.columns[0].unit + ")", size: 50 }],
        series: [
          { label: spec.x },
          ...names.map((name, i) => ({ label: name, stroke: colors[i], width: 2,
            dash: [[6, 4], [], [2, 4], [10, 4], [10, 4, 2, 4]][i] ?? [], points: { show: false } })),
        ],
      }, [
        scaleSamples(data.axis, spec.scale),
        ...data.traces.map((values, trace) => scaleSamples(values, spec.columns[trace].scale)),
      ], figure);
      figure.className = "sim-group-plot";
      plots.push(chart);
      return;
    }
    spec.columns.forEach((column, trace) => {
      const section = document.createElement("section");
      section.className = "sim-plot";
      const heading = document.createElement("h3");
      heading.textContent = (zh ? column.zh ?? column.label : column.label) + " (" + column.unit + ")";
      const figure = document.createElement("div");
      const output = document.createElement("output");
      section.append(heading, figure, output);
      $("plots").append(section);
      const [axis, ...series] = alignForDisplay(baseline?.[index], displayed?.waveforms[index], trace);
      const line = (stroke, dash = []) => ({
        stroke, dash, width: 2, spanGaps: true, points: { show: false },
      });
      const format = (number) => Number(number.toPrecision(5)).toString();
      const plot = new uPlot({
        width: Math.max(220, figure.clientWidth),
        height: 218,
        scales: { x: { time: false, distr: spec.log ? 3 : 1 } },
        axes: [
          {
            label: spec.x + " (" + spec.xUnit + ")",
            stroke: muted,
            grid: { stroke: grid },
            ...(spec.log ? {
              space: 68,
              values: (_chart, ticks) => ticks.map((value) => formatSiTick(value)),
            } : {}),
          },
          { stroke: muted, grid: { stroke: grid }, size: 51 },
        ],
        legend: { show: false },
        series: [{}, ...(baseline ? [line(muted, [5, 4])] : []), ...(displayed ? [line(live)] : [])],
        hooks: { setCursor: [(chart) => {
          const i = chart.cursor.idx;
          output.textContent = i == null ? "" : [
            spec.x + " " + (spec.log
              ? formatSiUnit(chart.data[0][i], spec.xUnit)
              : format(chart.data[0][i]) + " " + spec.xUnit),
            ...chart.data.slice(1).flatMap((values, run) => values[i] == null ? [] : [
              (baseline && run === 0 ? label("Reference", "参考")
                : imported ? label("Canvas", "Canvas") : label("Last run", "上次运行")) +
                " " + format(values[i]) + " " + column.unit,
            ]),
          ].join(" · ");
        }] },
      }, [scaleSamples(axis, spec.scale), ...series.map((values) => scaleSamples(values, column.scale))], figure);
      plots.push(plot);
    });
  });
}

new ResizeObserver(() => {
  for (const plot of plots) {
    const width = Math.max(220, plot.root.parentElement.clientWidth);
    if (width !== plot.width) plot.setSize({ width, height: plot.height });
  }
}).observe($("plots"));

async function read(url, json = false) {
  const response = await fetch(url);
  if (!response.ok) {
    const error = new Error(label("Simulation files are unavailable.", "暂时无法读取实验文件。"));
    error.render = () => label("Simulation files are unavailable.", "暂时无法读取实验文件。");
    throw error;
  }
  return json ? response.json() : response.text();
}

function showTeaching(teaching) {
  const canvasNote = $("canvas-instructions");
  if (canvasNote) {
    canvasNote.hidden = !teaching?.canvasInstructions;
    canvasNote.textContent = teaching?.canvasInstructions ? label(teaching.canvasInstructions.en, teaching.canvasInstructions.zh) : "";
  }
  $("teaching-notes").replaceChildren();
  $("teaching-coverage").replaceChildren();
  if (!teaching) return;
  for (const [title, content] of [
    [label("Model", "模型假设"), teaching.model],
    [label("Parameter sources", "参数来源"), teaching.parameterSource],
  ]) {
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = title;
    description.textContent = zh ? content.zh : content.en;
    $("teaching-notes").append(term, description);
  }
  const states = {
    covered: label("Covered", "已覆盖"), partial: label("Partly covered", "部分覆盖"),
    uncovered: label("Not included in this experiment", "本实验未覆盖"), theory: label("Worked solution", "见解答"),
  };
  for (const part of teaching.coverage) {
    const item = document.createElement("li");
    item.textContent = (zh ? part.zh : part.en) + " · " + states[part.status];
    $("teaching-coverage").append(item);
  }
  $("teaching").hidden = false;
}

async function loadExperiment() {
  const id = query.get("q");
  if (id === null) return;
  $("load-state").hidden = false;
  const catalog = await read("/sim/experiments.json", true);
  if (!Object.hasOwn(catalog, id)) {
    const error = new Error();
    error.render = () => label("This experiment is unavailable. Choose an experiment below.", "这个实验暂不可用，请从下方选择其他实验。");
    throw error;
  }

  const base = "/sim/data/" + encodeURIComponent(id) + "/";
  const plotStyle = document.createElement("link");
  plotStyle.rel = "stylesheet";
  plotStyle.href = "/sim/vendor/uPlot.min.css";
  document.head.append(plotStyle);
  const [config, circuit, template, plotModule] = await Promise.all([
    read(base + "experiment.json", true), read(base + "circuit.cir"), read(base + "testbench.cir"),
    import("./vendor/uPlot.esm.js"),
  ]);
  uPlot = plotModule.default;
  const { book, ex } = catalog[id];
  const bookName = book === "gray" ? "Gray" : book === "razavi" ? "Razavi" : "Allen";
  const isTableOnly = config.plots.every((plot) => plot.table);
  $("analysis").textContent = config.analysis;
  const diagram = document.createElement("img");
  diagram.src = config.schematic.startsWith("/") ? config.schematic : base + config.schematic;
  $("schematic").append(diagram);
  if (config.project) {
    $("project-download").href = base + config.project;
    $("project-download").hidden = false;
  }

  const parameters = config.parameters.map((parameter) => {
    const row = document.createElement("div");
    row.className = "sim-parameter";
    const caption = document.createElement("label");
    const group = document.createElement("span");
    const input = document.createElement("input");
    input.type = "number";
    input.id = "parameter-" + parameter.id;
    caption.htmlFor = input.id;
    input.defaultValue = parameter.value;
    input.min = parameter.min;
    input.max = parameter.max;
    input.step = parameter.step;
    input.required = true;
    group.append(input, parameter.unit);
    row.append(caption, group);
    $("parameters").append(row);
    return { id: parameter.id, parameter, caption, input };
  });

  function updateDeckTitle() {
    $("deck-title").textContent = current ? label("Last run’s executable deck", "上次运行的可执行网表")
      : active ? label("Running deck", "正在执行的网表") : label("Executable deck", "可执行网表");
  }

  function applyExperimentLanguage(shouldRedraw = true) {
    showTeaching(config.teaching);
    $("problem").textContent = bookName + " · " + label("Problem ", "习题 ") + ex;
    $("title").textContent = zh ? config.zh : config.title;
    document.title = $("title").textContent + " · Analog Bibles";
    if (isTableOnly) {
      $("results-title").textContent = label("Operating point and measurements", "工作点与测量值");
      $("show-default").textContent = label("Reveal reference", "显示参考结果");
      $("import-raw").textContent = label("Import Canvas result", "导入 Canvas 结果");
    }
    diagram.alt = label("Circuit schematic", "电路原理图") + " · " + $("title").textContent;
    const lang = zh ? "zh" : "en";
    const browse = new URLSearchParams({ scope: book, id, lang });
    // Only forward known reader fields to a fixed local path.
    for (const key of ["scope", "chapter", "level", "reviewed", "labs", "view", "returnKey"]) {
      if (query.has(key)) browse.set(key, query.get(key));
    }
    const directory = new URLSearchParams({ lang });
    if (query.get("study") === "1") {
      browse.set("study", "1");
      directory.set("study", "1");
    }
    $("back").textContent = label(...words.back);
    $("back").href = "/browse?" + browse;
    $("all-labs").href = "/sim/?" + directory;
    parameters.forEach(({ parameter, caption }) => {
      caption.textContent = (zh ? parameter.zh : parameter.label) + " (" + parameter.id + ")";
    });
    updateDeckTitle();
    if (shouldRedraw) redraw(config);
  }

  refreshLoadedLanguage = () => applyExperimentLanguage(true);
  applyExperimentLanguage(false);

  function inputs() {
    const values = Object.fromEntries(parameters.map(({ id, input }) => [id, input.value]));
    const testbench = composeTestbench(template, config.parameters, values);
    return { values, testbench, deck: composeDeck(testbench, circuit) };
  }

  const defaultInputs = inputs();

  function showFiles(snapshot) {
    downloadURLs.forEach(URL.revokeObjectURL);
    downloadURLs = [];
    setDownload("netlist-download", circuit, "circuit.cir");
    setDownload("bench-download", snapshot.testbench, "testbench.cir");
    setDownload("deck-download", snapshot.deck, id + ".cir");
    $("deck").textContent = snapshot.deck;
    updateDeckTitle();
  }

  function finish(run, messageRender, { terminate = false } = {}) {
    if (active !== run) return false;
    if (terminate) resetWorker();
    clearTimeout(run.timer);
    active = null;
    rawButton.disabled = false;
    $("run").disabled = false;
    $("cancel").disabled = true;
    setRunStatus(messageRender);
    return true;
  }

  function restoreFiles() {
    if (current) showFiles(current);
    else if ($("controls").checkValidity()) showFiles(inputs());
    else showFiles(defaultInputs);
  }

  const loadReference = async () => {
    baseline = await read(base + "result.json", true);
    $("show-default").hidden = true;
    redraw(config);
  };

  const study = query.get("study") === "1" || getStored("ab.studyMode") === "1";
  if (!study || query.get("reference") === "1") await loadReference();
  else $("show-default").hidden = false;
  $("show-default").onclick = () => loadReference().catch((error) => {
    setRunStatus(error.render ?? (() => error.message));
  });

  const rawButton = $("import-raw");
  const rawInput = $("raw-file");
  rawButton.hidden = !config.plots[0]?.raw;
  rawButton.onclick = () => rawInput.click();
  rawInput.onchange = async () => {
    const file = rawInput.files[0];
    rawInput.value = "";
    if (!file || active) return;
    rawButton.disabled = true;
    $("run").disabled = true;
    $("reset").disabled = true;
    try {
      if (file.size > maxRawBytes) {
        const error = new Error("RAW too large");
        error.render = () => label("The RAW file exceeds 4 MB.", "RAW 文件超过 4 MB。");
        throw error;
      }
      let waveforms;
      try {
        waveforms = readCanvasRaw(await file.text(), config);
      } catch {
        const error = new Error("Invalid RAW");
        error.render = () => label("Choose the ASCII out.raw from this experiment’s Canvas Testbench.",
          "请选择此题 Canvas Testbench 导出的 ASCII out.raw。");
        throw error;
      }
      imported = { waveforms, filename: file.name };
      setRawError(() => "");
      redraw(config);
    } catch (error) {
      setRawError(error.render ?? (() => error.message));
    } finally {
      rawButton.disabled = false;
      $("run").disabled = false;
      $("reset").disabled = false;
    }
  };

  $("controls").onsubmit = async (event) => {
    event.preventDefault();
    if (active || rawButton.disabled) return;
    const run = { ...inputs(), id: ++runSeq, startedAt: performance.now() };
    active = run;
    rawButton.disabled = true;
    $("run").disabled = true;
    $("cancel").disabled = false;
    setRunStatus(() => label("Running ngspice…", "ngspice 正在运行…"));
    if (!current) showFiles(run);
    run.timer = setTimeout(() => {
      if (finish(run, () => label("Simulation timed out.", "仿真超时。"), { terminate: true })) restoreFiles();
    }, timeoutMs);

    let assets;
    let worker;
    try {
      assets = await loadRuntimeAssets();
      if (active !== run) return;
      worker = getWorker();
    } catch (error) {
      if (finish(run, () => error.message, { terminate: true })) restoreFiles();
      return;
    }

    worker.onmessage = ({ data }) => {
      if (data.id !== run.id) return;
      if (data.error) {
        if (finish(run, () => data.error)) restoreFiles();
        return;
      }
      const seconds = ((performance.now() - run.startedAt) / 1000).toFixed(2);
      const changed = parameters.some(({ id, input }) => input.value !== run.values[id]);
      if (!finish(run, () => label("Completed in ", "仿真完成，用时 ") + seconds + " s" +
        (changed ? label(" · Parameters changed. Run again to update.", " · 参数已修改，重新运行以更新波形。") : ""))) return;
      imported = null;
      setRawError(() => "");
      current = { ...run, waveforms: data.waveforms };
      showFiles(current);
      redraw(config);
    };
    worker.onerror = () => {
      if (finish(run, () => label("Could not start the simulator.", "无法启动仿真器。"), { terminate: true })) restoreFiles();
    };
    const payload = workerSeeded
      ? { id: run.id, deck: run.deck, plots: config.plots }
      : { id: run.id, deck: run.deck, plots: config.plots, wasmModule: assets.wasmModule, spinit: assets.spinit };
    workerSeeded = true;
    worker.postMessage(payload);
  };

  $("cancel").onclick = () => {
    if (active && finish(active, () => label("Cancelled.", "已取消。"), { terminate: true })) restoreFiles();
  };
  $("reset").onclick = () => {
    if (active) finish(active, () => "", { terminate: true });
    parameters.forEach(({ input }) => { input.value = input.defaultValue; });
    current = null;
    imported = null;
    setRawError(() => "");
    setRunStatus(() => "");
    showFiles(inputs());
    redraw(config);
  };
  $("controls").oninput = () => {
    if (active) return;
    if (!current && $("controls").checkValidity()) showFiles(inputs());
    if (current) setRunStatus(() => label("Run to update the waveforms.", "运行后更新波形。"));
  };
  $("copy").onclick = () => navigator.clipboard.writeText($("deck").textContent).then(
    () => { setRunStatus(() => label("Deck copied.", "网表已复制。")); },
    () => { setRunStatus(() => label("Could not copy. Select the source or download it.", "无法复制，可手动选择源码或下载。")); },
  );
  $("load-state").hidden = true;
  $("lab").hidden = false;
  showFiles(inputs());
  redraw(config);
}

loadExperiment().catch((error) => {
  delete document.documentElement.dataset.simDetail;
  loadStatus = error.render ?? (() => error.message);
  $("load-state").textContent = loadStatus();
});
