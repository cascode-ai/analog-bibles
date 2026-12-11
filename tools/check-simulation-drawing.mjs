import fs from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { isDeepStrictEqual } from "node:util";
import { defaultDeck, drawingEvidence, localAsset, readJson, readText, validateTeaching } from "../site/simulation-validation.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function statements(text) {
  return text.replace(/\r/g, "").replace(/\n\s*\+/g, " ").split("\n")
    .map((line) => line.trim().toLowerCase()).filter((line) => line && !line.startsWith("*"));
}

const suffixes = { t: 1e12, g: 1e9, meg: 1e6, k: 1e3, m: 1e-3, u: 1e-6, n: 1e-9, p: 1e-12, f: 1e-15 };
function canonicalValue(value, scale = 1) {
  if (value === undefined) throw new Error("Missing device value");
  const match = /^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)(meg|[tgkmunpf])?$/.exec(value);
  return match ? Number((Number(match[1]) * (suffixes[match[2]] ?? 1) * scale).toPrecision(12)) : value;
}

function parameters(fields) {
  return Object.fromEntries(fields.map((part) => {
    const [key, value] = part.split("=");
    if (!key || value === undefined) throw new Error("Unsupported device parameter " + part);
    return [key, canonicalValue(value)];
  }));
}

function parseModels(lines) {
  return Object.fromEntries(lines.filter((line) => line.startsWith(".model ")).map((line) => {
    const [, name, type, ...fields] = line.replace(/[()]/g, " ").trim().split(/\s+/);
    return [name, { type, values: parameters(fields) }];
  }));
}

function sources(tokens) {
  const fields = tokens.join(" ").replace(/[(),]/g, " ").trim().split(/\s+/);
  const values = fields.map((value) => canonicalValue(value));
  if (values[0] === "dc") values.shift();
  if (values[0] === 0 && typeof values[1] === "string") values.shift();
  const ac = values.indexOf("ac");
  if (ac !== -1 && values[ac + 2] === 0) values.splice(ac + 2, 1);
  return values;
}

function devices(lines, mapping, drawing) {
  const all = {};
  for (const line of lines.filter((text) => !text.startsWith("."))) {
    let [name, ...fields] = line.split(/\s+/);
    const alias = drawing ? mapping.symbols?.[name] : undefined;
    const canvasSymbol = alias && fields.find((token) => token === alias.symbol);
    if (alias && !canvasSymbol) throw new Error(name + ": expected Canvas symbol model " + alias.symbol);
    if (alias) name = name.slice(1);
    const kind = name[0];
    if (!Object.hasOwn({ m: 4, q: 3, r: 2, c: 2, v: 2, i: 2, e: 4, g: 4 }, kind)) {
      throw new Error("Unsupported element " + name);
    }
    const count = { m: 4, q: 3, r: 2, c: 2, v: 2, i: 2, e: 4, g: 4 }[kind];
    const nodes = fields.splice(0, count).map((node) => drawing
      ? (mapping.nodes?.[node] ?? (node === "vss" ? "0" : node)) : node);
    if (drawing && alias?.substrate) {
      if (fields.shift() !== alias.substrate) throw new Error(name + ": unexpected substrate connection");
    }
    let component;
    if (kind === "m" || kind === "q") {
      const model = fields.shift();
      const values = { m: 1, ...(kind === "m" ? { nf: 1 } : {}), ...parameters(fields) };
      if (alias?.micrometers) {
        for (const dim of ["w", "l"]) {
          if (typeof values[dim] !== "number") throw new Error(name + ": missing geometry");
          values[dim] = Number((values[dim] * 1e-6).toPrecision(12));
        }
      }
      component = { nodes, model: alias?.model ?? model, values };
    } else {
      component = { nodes, values: kind === "v" || kind === "i" ? sources(fields) : fields.map((value) => canonicalValue(value)) };
    }
    if (Object.hasOwn(all, name)) throw new Error("Duplicate element " + name);
    all[name] = component;
  }
  return all;
}

function replaceDefaults(text, parameters) {
  const values = Object.fromEntries(parameters.map(({ id, scale, value }) => [id.toLowerCase(), scale * value]));
  return text.replace(/\{(\w+)\}/gi, (expression, key) => Object.hasOwn(values, key.toLowerCase()) ? values[key.toLowerCase()] : expression);
}

async function checkDrawing(source, manifest, notes) {
  const cliHome = process.env.ANALOG_CANVAS_HOME ?? join(homedir(), ".analog-canvas");
  const entry = process.env.ANALOG_CANVAS_HEADLESS
    ?? join(cliHome, "mcp", manifest.canvasVersion, "analog-canvas-headless.mjs");
  const canvas = await import(pathToFileURL(resolve(entry)));
  const project = canvas.parseProject(readText(localAsset(source, manifest.project, ".icproj.json")));
  const rendered = await canvas.workspaceSvg(project);
  // Some existing SVGs use a custom title and tighter page crop. Compare the
  // circuit artwork while allowing only those presentation adjustments.
  const artwork = (svg) => svg.trim().replace(/^(<svg[^>]*?) viewBox="[^"]+"/, "$1")
    .replace(/<title id="title">[^<]*<[/]title><rect x="[^"]+" y="[^"]+" width="[^"]+" height="[^"]+" fill="#fff"[/]>/, "");
  if (artwork(rendered) !== artwork(readText(localAsset(source, manifest.schematic, ".svg")))) {
    throw new Error("Canvas project and website SVG differ; export the SVG from the checked project");
  }
  const drawing = canvas.workspaceNetlist(project, "spice");
  if (drawing.status !== "ready") throw new Error("Canvas export failed: " + drawing.messages.join(", "));
  const circuit = readText(join(source, "circuit.cir"));
  const bench = readText(join(source, "testbench.cir"));
  defaultDeck(manifest, circuit, bench);
  const mapping = notes.drawing;
  const drawn = devices(statements(drawing.text), mapping, true);
  const actualLines = statements(replaceDefaults(circuit, manifest.parameters));
  const executed = devices(actualLines, mapping, false);
  const embedded = parseModels((project.modelSources ?? []).flatMap((entry) =>
    entry.files.flatMap((file) => statements(file.text))));
  const models = parseModels(actualLines);
  const fixture = new Set(mapping.benchOnly ?? []);
  const reasons = [];
  for (const name of new Set([...Object.keys(drawn), ...Object.keys(executed)])) {
    if (fixture.has(name) && !drawn[name] && executed[name] && /^[vi]/.test(name)) continue;
    if (!isDeepStrictEqual(drawn[name], executed[name])) {
      reasons.push(name + ": Canvas " + JSON.stringify(drawn[name]) + " versus SPICE " + JSON.stringify(executed[name]));
      continue;
    }
    const model = executed[name]?.model;
    if (model && (!models[model] || (!embedded[model] && !Object.values(mapping.symbols ?? {}).some((symbol) => symbol.model === model)))) {
      reasons.push(name + ": missing Canvas or execution model " + model);
    }
  }
  for (const [name, model] of Object.entries(embedded)) {
    if (!isDeepStrictEqual(model, models[name])) reasons.push(name + ": embedded Canvas card differs from execution model defaults");
  }
  return { reasons, components: Object.keys(drawn).length, models: Object.keys(models), benchOnly: [...fixture] };
}

const args = process.argv.slice(2);
const simulations = args[0] === "--source" ? resolve(args.splice(0, 2)[1]) : join(root, "simulations");
const ids = args.length ? args : fs.readdirSync(simulations, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map(({ name }) => name);
for (const id of ids) {
  if (!/^[a-zA-Z0-9-]+$/.test(id)) throw new Error("Invalid exercise ID");
  const source = join(simulations, id);
  const manifest = readJson(join(source, "experiment.json"));
  const notes = readJson(join(source, "teaching.json"));
  validateTeaching(notes);
  const evidence = drawingEvidence(root, source, manifest, notes);
  const report = await checkDrawing(source, manifest, notes).catch((error) => ({ reasons: [error.message] }));
  const status = report.reasons.length ? "failed" : "passed";
  fs.writeFileSync(join(source, "drawing-validation.json"), JSON.stringify({ status, evidence, ...report }, null, 2) + "\n");
  console.log(id, status, report.reasons.join("\n") || report.components + " components checked");
  if (status === "failed") process.exitCode = 1;
}
