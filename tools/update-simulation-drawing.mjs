import { mkdir, readFile, readdir, realpath, rename, rm, rmdir, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { isDeepStrictEqual } from "node:util";
import { createCanvasDownload } from "../site/simulation-assets.mjs";

const root = fileURLToPath(new URL("../simulations/", import.meta.url));
const usage = "Usage: node tools/update-simulation-drawing.mjs [exercise-id] <project.icproj.json> [--apply]\n" +
  "Install the experiment's Canvas CLI version or set ANALOG_CANVAS_HEADLESS. Omit --apply to check only.";

async function loadCanvas(version) {
  const cliHome = process.env.ANALOG_CANVAS_HOME ?? join(homedir(), ".analog-canvas");
  const file = process.env.ANALOG_CANVAS_HEADLESS ??
    join(cliHome, "mcp", version, "analog-canvas-headless.mjs");
  try {
    return await import(pathToFileURL(resolve(file)));
  } catch (error) {
    if (error.code !== "ERR_MODULE_NOT_FOUND") throw error;
    throw new Error("Could not load Canvas CLI " + version + " from " + file +
      ". Run canvas-local.mjs setup --version " + version + " or set ANALOG_CANVAS_HEADLESS.",
    { cause: error });
  }
}

function assetPath(directory, name, extension) {
  if (typeof name !== "string" || basename(name) !== name || !name.endsWith(extension)) {
    throw new Error("The experiment must declare a local " + extension + " asset.");
  }
  return join(directory, name);
}

async function identifyExperiment(candidate) {
  const entries = await readdir(root, { withFileTypes: true });
  const ids = await Promise.all(entries.filter((entry) => entry.isDirectory()).map(async ({ name }) => {
    const directory = join(root, name);
    const manifest = JSON.parse(await readFile(join(directory, "experiment.json"), "utf8"));
    if (!manifest.project || manifest.project.startsWith("/")) return null;
    const projectFile = assetPath(directory, manifest.project, ".icproj.json");
    const original = JSON.parse(await readFile(projectFile, "utf8"));
    return original.id === candidate.id ? name : null;
  }));
  const matches = ids.filter(Boolean).sort();
  if (matches.length === 1) return matches[0];
  if (matches.length === 0) {
    throw new Error("No Bibles experiment matches this Canvas Project ID. Start from the download on its Simulation Lab page.");
  }

  // Exercises can share a drawing. The download includes the originating
  // exercise's Testbench, whose content is checked before any update is written.
  const folders = new Set(candidate.simulationFolders?.map((folder) => folder?.id));
  const linked = matches.filter((id) => folders.has("bibles-" + id));
  if (linked.length === 1) return linked[0];
  throw new Error("This Canvas Project is shared by " + matches.join(", ") +
    ". Use the project's download from the intended experiment, including its Testbench.");
}

function deckLines(text) {
  return text.split(/\r?\n/).map((line) => line.trim()).filter((line) => line && !line.startsWith("*"));
}

async function checkNetlist(canvas, before, after) {
  const netlist = (project, label) => {
    const result = canvas.workspaceNetlist(project, "spice");
    if (result.status !== "ready") {
      throw new Error(label + " netlist could not be exported:\n" + result.messages.join("\n"));
    }
    return result.text;
  };
  const expected = netlist(before, "Existing");
  const actual = netlist(after, "Edited");
  const previousLines = deckLines(expected);
  const editedLines = deckLines(actual);
  if (isDeepStrictEqual(previousLines, editedLines)) return;

  // The Canvas circuit comparator checks connections and instance parameters.
  // Compare directives too, including the full values in model declarations.
  const declarations = (lines) => lines.filter((line) => /^[.+]/.test(line));
  const previousDeclarations = declarations(previousLines);
  const editedDeclarations = declarations(editedLines);
  const report = await canvas.compareNetlists(actual, expected);
  const details = report.differences?.map(({ kind, cell, object, expected: was, actual: now }) =>
    kind + " " + cell + "/" + object + "  " + JSON.stringify(was) + " → " + JSON.stringify(now)) ?? [];
  if (!isDeepStrictEqual(previousDeclarations, editedDeclarations)) {
    const removed = previousDeclarations.filter((line) => !editedDeclarations.includes(line));
    const added = editedDeclarations.filter((line) => !previousDeclarations.includes(line));
    details.push("SPICE declarations changed.", ...removed.map((line) => "- " + line), ...added.map((line) => "+ " + line));
  }
  if (report.status !== "match" || details.length) {
    throw new Error("Electrical changes or an inconclusive comparison. Review the circuit and Testbench together.\n" +
      [...details, ...(report.reasons ?? [])].join("\n"));
  }
}

async function replaceDrawing(directory, projectFile, svgFile, previousProject, previousSvg, project, svg) {
  // Stage both files before replacing either. A second update that read the
  // same source files must check them again after acquiring the lock.
  const lock = join(directory, ".drawing-update");
  try {
    await mkdir(lock);
  } catch (error) {
    if (error.code === "EEXIST") throw new Error("Another drawing update is in progress or needs recovery: " + lock);
    throw error;
  }

  let keepRecovery = false;
  try {
    if (await readFile(projectFile, "utf8") !== previousProject || await readFile(svgFile, "utf8") !== previousSvg) {
      throw new Error("The experiment changed during the comparison. Run the check again.");
    }
    const stagedProject = join(lock, "project.new");
    const stagedSvg = join(lock, "schematic.new");
    const backup = join(lock, "project.previous");
    await writeFile(stagedProject, JSON.stringify(project, null, 2) + "\n");
    await writeFile(stagedSvg, svg.endsWith("\n") ? svg : svg + "\n");
    await writeFile(backup, previousProject);
    await rename(stagedProject, projectFile);
    try {
      await rename(stagedSvg, svgFile);
    } catch (error) {
      try {
        await rename(backup, projectFile);
      } catch (restoreError) {
        keepRecovery = true;
        throw new AggregateError([error, restoreError], "Could not restore the previous project. Backup: " + backup);
      }
      throw error;
    }
  } finally {
    if (!keepRecovery) {
      for (const file of ["project.new", "schematic.new", "project.previous"]) {
        await rm(join(lock, file), { force: true });
      }
      await rmdir(lock);
    }
  }
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length === 1 && args[0] === "--help") {
    console.log(usage);
    return;
  }
  const apply = args.at(-1) === "--apply";
  if (apply) args.pop();
  const candidate = args.pop();
  const [explicitId] = args;
  if (!candidate || candidate.startsWith("--") || args.length > 1 ||
      (explicitId !== undefined && !/^[a-zA-Z0-9-]+$/.test(explicitId))) {
    throw new Error(usage);
  }
  const candidateText = (await readFile(resolve(candidate), "utf8")).replace(/^\uFEFF/, "");
  const saved = JSON.parse(candidateText);
  if (typeof saved?.id !== "string" || !saved.id || !Array.isArray(saved.documents) ||
      (saved.simulationFolders !== undefined && !Array.isArray(saved.simulationFolders))) {
    throw new Error("The upload must be a Canvas .icproj.json Project export.");
  }
  const id = explicitId ?? await identifyExperiment(saved);
  const directory = await realpath(join(root, id));
  if (dirname(directory) !== await realpath(root)) throw new Error("Experiment directory must be directly under simulations.");
  const manifest = JSON.parse(await readFile(join(directory, "experiment.json"), "utf8"));
  if (manifest.id !== id) throw new Error("Experiment ID does not match its manifest.");
  if (!/^\d+\.\d+\.\d+$/.test(manifest.canvasVersion)) throw new Error("The experiment must declare a Canvas CLI version.");
  const projectFile = assetPath(directory, manifest.project, ".icproj.json");
  const svgFile = assetPath(directory, manifest.schematic, ".svg");
  const [previousProject, previousSvg] = await Promise.all([
    readFile(projectFile, "utf8"), readFile(svgFile, "utf8"),
  ]);
  const canvas = await loadCanvas(manifest.canvasVersion);
  const before = canvas.parseProject(previousProject);
  const after = canvas.parseProject(candidateText);
  if (after.id !== before.id || after.topDocumentId !== before.topDocumentId) {
    throw new Error("Project or top Cell ID differs. Start from the Canvas project for " + id + ".");
  }
  if (!isDeepStrictEqual(after.simulationFolders, before.simulationFolders)) {
    const download = canvas.parseProject(JSON.stringify(createCanvasDownload(directory, manifest)));
    if (!isDeepStrictEqual(after.simulationFolders, download.simulationFolders)) {
      throw new Error("Canvas Testbench or simulation configuration changed. Review the changes with the experiment files.");
    }
  }
  if (!isDeepStrictEqual(after.modelSources ?? [], before.modelSources ?? [])) {
    throw new Error("Canvas model sources changed. Review the changes with the circuit and Testbench.");
  }

  await checkNetlist(canvas, before, after);
  const svg = await canvas.workspaceSvg(after);
  const priorRender = await canvas.workspaceSvg(before);
  if (svg === priorRender || svg.trim() === previousSvg.trim()) {
    console.log(id + "  The rendered drawing is unchanged.");
    return;
  }
  if (apply) {
    saved.simulationFolders = JSON.parse(previousProject).simulationFolders ?? [];
    await replaceDrawing(directory, projectFile, svgFile, previousProject, previousSvg, saved, svg);
    console.log(id + "  Updated " + basename(projectFile) + " and " + basename(svgFile) + ".");
    console.log("Preview: /sim/?q=" + encodeURIComponent(id));
  } else {
    console.log(id + "  Electrical check passed. The drawing can be updated with --apply.");
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
