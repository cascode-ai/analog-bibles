import { spawnSync } from "node:child_process";
import { mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { isDeepStrictEqual } from "node:util";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { readWaveforms } from "../site/public/sim/experiment.js";
import { runNgspice } from "../site/public/sim/ngspice.js";
import { compareSimulationResults } from "../site/simulation-results.mjs";
import { defaultDeck, numericEvidence, readJson, readText, sha256, sharedSimulationHashes } from "../site/simulation-validation.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const shared = sharedSimulationHashes(root);
const args = process.argv.slice(2);
const simulations = args[0] === "--source" ? resolve(args.splice(0, 2)[1]) : join(root, "simulations");
const staleOnly = args.includes("--stale");
if (staleOnly) args.splice(args.indexOf("--stale"), 1);
const candidates = args.length ? args : (await readdir(simulations, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
const ids = staleOnly ? candidates.filter((id) => {
  if (!/^[a-zA-Z0-9-]+$/.test(id)) throw new Error("Invalid exercise ID");
  const folder = join(simulations, id);
  try {
    const record = readJson(join(folder, "validation.json"));
    const manifest = readJson(join(folder, "experiment.json"));
    const checks = readJson(join(folder, "checks.json"));
    return record.version !== 2 || record.automated !== "passed" || record.wasm !== "passed"
      || !isDeepStrictEqual(record.evidence, numericEvidence(root, folder, manifest, checks, shared));
  } catch {
    return true;
  }
}) : candidates;
if (!ids.length) {
  console.log("No experiments require numerical verification.");
  process.exit(0);
}
const executable = process.env.NGSPICE || "ngspice";
const native = process.env.NGSPICE ? resolve(executable) : executable;
const version = spawnSync(native, ["--version"], { encoding: "utf8", timeout: 10_000 });
if (version.error || version.status || !/ngspice-46\b/i.test(version.stdout + version.stderr)) {
  throw new Error("Set NGSPICE to the path of the native ngspice 46 executable");
}

const wasm = await readFile(join(root, "site/public/sim/vendor/ngspice.wasm"));
const spinit = readText(join(root, "site/public/sim/vendor/spinit"));
const read = (path) => readFile(path, "utf8");
const at = (axis, values, x) => {
  // Repeated SPICE sweep steps can leave the last sample a few ulps from
  // its requested endpoint (for example 4.999999999999998 V for 5 V).
  const first = axis[0];
  const last = axis.at(-1);
  const rounding = Math.max(16, axis.length) * Number.EPSILON * Math.max(Math.abs(first), Math.abs(last), Math.abs(x));
  if (x < first && first - x <= rounding) return values[0];
  if (x > last && x - last <= rounding) return values.at(-1);
  const i = axis.findIndex((sample) => sample >= x);
  if (i < 0 || axis[0] > x) throw new Error("Sample outside axis");
  if (i === 0 || axis[i] === x) return values[i];
  return values[i - 1] + (values[i] - values[i - 1]) * (x - axis[i - 1]) / (axis[i] - axis[i - 1]);
};

function measure(check, result) {
  const { axis, traces, values: scalars } = result[check.plot ?? 0];
  if (check.measure === "scalar") return scalars[check.trace];
  const values = traces[check.trace];
  if (check.measure === "at") return at(axis, values, check.x);
  if (check.measure === "slope") {
    return (at(axis, values, check.to) - at(axis, values, check.from)) / (check.to - check.from);
  }
  if (check.measure === "minimum") return Math.min(...values);
  if (check.measure === "minimumAt") return axis[values.indexOf(Math.min(...values))];
  if (check.measure === "fallCrossing") {
    const i = values.findIndex((value) => value <= check.level);
    if (i < 1) throw new Error("Expected descending crossing");
    return axis[i - 1] + (axis[i] - axis[i - 1]) * (check.level - values[i - 1]) / (values[i] - values[i - 1]);
  }
  if (check.measure === "riseDelay") return at(values, axis, check.level) - at(traces[0], axis, check.level);
  if (check.measure === "dbDrop") {
    const threshold = values[0] - check.drop;
    const i = values.findIndex((sample) => sample <= threshold);
    if (i < 1) throw new Error("Expected gain crossing");
    const weight = (threshold - values[i - 1]) / (values[i] - values[i - 1]);
    return axis[i - 1] * (axis[i] / axis[i - 1]) ** weight;
  }
  throw new Error("Unknown measurement " + check.measure);
}

for (const id of ids) {
  if (!/^[a-zA-Z0-9-]+$/.test(id)) throw new Error("Invalid exercise ID");
  const folder = join(simulations, id);
  const experiment = JSON.parse(await read(join(folder, "experiment.json")));
  const circuit = readText(join(folder, "circuit.cir"));
  const template = readText(join(folder, "testbench.cir"));
  const spec = JSON.parse(await read(join(folder, "checks.json")));
  const values = Object.fromEntries(experiment.parameters.map(({ id, value }) => [id, value]));
  const work = await mkdtemp(join(tmpdir(), "bibles-ngspice-"));
  try {
    function validate(deck, result, rules, label) {
      const checks = rules.map((check) => ({ ...check, actual: measure(check, result) }));
      for (const check of checks) {
        if (!Number.isFinite(check.actual) || Math.abs(check.actual - check.expected) > check.tolerance) {
          throw new Error(id + " " + label + " " + check.label + ": " + check.actual + " expected " + check.expected);
        }
      }
      return { deckSha256: sha256(deck), checks };
    }
    async function simulate(parameters, rules, label) {
      const deck = defaultDeck(experiment, circuit, template, parameters);
      await writeFile(join(work, "run.cir"), deck);
      const run = spawnSync(native, ["-n", "-b", "run.cir"], {
        cwd: work, encoding: "utf8", timeout: 20_000, windowsHide: true,
      });
      if (run.error || run.status !== 0 || /^\\s*(?:warning:.*(?:no such|can't|unable)|error:)/im.test(run.stderr)) {
        throw new Error(id + " " + label + ": " + (run.error || run.stdout + run.stderr));
      }
      const columns = await Promise.all(experiment.plots.map((_, i) => read(join(work, "plot-" + i + ".dat"))));
      const result = readWaveforms(columns, experiment.plots);
      for (let i = 0; i < columns.length; i++) await rm(join(work, "plot-" + i + ".dat"));
      const browser = readWaveforms(await runNgspice(deck, experiment.plots.length, wasm, spinit), experiment.plots);
      compareSimulationResults(id, experiment.analysis, result, browser);
      validate(deck, browser, rules, label + " (WASM)");
      return { result, ...validate(deck, result, rules, label) };
    }

    const { result, deckSha256, checks } = await simulate(values, spec.checks, "default");
    const variants = [];
    for (const variant of spec.variants ?? []) {
      const compared = await simulate({ ...values, ...variant.parameters }, variant.checks, variant.label);
      variants.push({ label: variant.label, parameters: variant.parameters, deckSha256: compared.deckSha256, checks: compared.checks });
    }
    await writeFile(join(folder, "result.json"), JSON.stringify(result) + "\n");
    const evidence = numericEvidence(root, folder, experiment, spec, shared);
    if (evidence.deckSha256 !== deckSha256) throw new Error("Default deck changed while verifying " + id);
    await writeFile(join(folder, "validation.json"), JSON.stringify({
      version: 2, engine: "ngspice-46", automated: "passed", wasm: "passed",
      evidence, checks, ...(variants.length ? { variants } : {}),
    }, null, 2) + "\n");
    console.log(id, result.map(({ axis, values }) => axis?.length ?? values.length), Object.fromEntries(checks.map(({ label, actual }) => [label, actual])));
  } catch (error) {
    await writeFile(join(folder, "validation.json"), JSON.stringify({
      version: 2, engine: "ngspice-46", automated: "failed", message: error.message,
    }, null, 2) + "\n");
    console.error(id + ": " + error.message);
    process.exitCode = 1;
  } finally {
    await rm(work, { recursive: true, force: true });
  }
}
