import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { composeDeck, composeTestbench, readWaveforms } from "../site/public/sim/experiment.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const executable = process.env.NGSPICE || "ngspice";
const native = process.env.NGSPICE ? resolve(executable) : executable;
const version = spawnSync(native, ["--version"], { encoding: "utf8", timeout: 10_000 });
if (version.error || version.status || !/ngspice-46\b/i.test(version.stdout + version.stderr)) {
  throw new Error("Set NGSPICE to the path of the native ngspice 46 executable");
}

const digest = (data) => createHash("sha256").update(data).digest("hex");
const read = (path) => readFile(path, "utf8");
const simulations = join(root, "simulations");
const ids = process.argv.length > 2 ? process.argv.slice(2) : (await readdir(simulations, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
const at = (axis, values, x) => {
  // Repeated SPICE sweep steps can leave the last sample a few ulps from
  // its requested endpoint (for example 4.999999999999998 V for 5 V).
  const first = axis[0];
  const last = axis.at(-1);
  const rounding = 16 * Number.EPSILON * Math.max(Math.abs(first), Math.abs(last), Math.abs(x));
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
  const circuit = await read(join(folder, "circuit.cir"));
  const template = await read(join(folder, "testbench.cir"));
  const spec = JSON.parse(await read(join(folder, "checks.json")));
  const inputHashes = Object.fromEntries(await Promise.all(spec.references.map(async (path) =>
    [path, digest(await readFile(join(root, path)))])));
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
      return { deckSha256: digest(deck), checks };
    }
    async function simulate(parameters, rules, label) {
      const deck = composeDeck(composeTestbench(template, experiment.parameters, parameters), circuit);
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
      return { result, ...validate(deck, result, rules, label) };
    }

    const { result, deckSha256, checks } = await simulate(values, spec.checks, "default");
    const variants = [];
    for (const variant of spec.variants ?? []) {
      const compared = await simulate({ ...values, ...variant.parameters }, variant.checks, variant.label);
      variants.push({ label: variant.label, parameters: variant.parameters, deckSha256: compared.deckSha256, checks: compared.checks });
    }
    await writeFile(join(folder, "result.json"), JSON.stringify(result) + "\n");
    await writeFile(join(folder, "validation.json"), JSON.stringify({
      engine: "ngspice-46", automated: "passed", review: experiment.review,
      assumptions: spec.assumptions, inputHashes, deckSha256, checks, ...(variants.length ? { variants } : {}),
    }, null, 2) + "\n");
    console.log(id, result.map(({ axis, values }) => axis?.length ?? values.length), Object.fromEntries(checks.map(({ label, actual }) => [label, actual])));
  } finally {
    await rm(work, { recursive: true, force: true });
  }
}
