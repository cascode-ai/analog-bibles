import fs from "node:fs";
import path from "node:path";
import { assessSimulation, isPublishable, readJson, sharedSimulationHashes } from "./simulation-validation.mjs";

export function createCanvasDownload(source, manifest) {
  const read = (file) => fs.readFileSync(path.join(source, file), "utf8");
  const project = JSON.parse(read(manifest.project));
  const id = "bibles-" + manifest.id;
  const documentId = project.topDocumentId ?? project.documents[0]?.id;
  if (!project.documents.some((document) => document.id === documentId)) {
    throw new Error("Missing Canvas cell for " + manifest.id);
  }

  // Use the verified textbook model and node names. The separate binding makes
  // the folder available from the cell's Testbench panel and exposes its netlist.
  // A nested sweep can have full-length intermediate vectors and shorter plot
  // vectors in the same ngspice plot. Write only the ones the reader needs.
  const capture = manifest.plots[0]?.raw?.capture ?? [];
  if (!Array.isArray(capture) || capture.some((name) => typeof name !== "string" || !/^[a-z][a-z0-9_]*$/i.test(name))) {
    throw new Error("Invalid Canvas result vectors for " + manifest.id);
  }
  const writeRaw = ["write out.raw", ...capture].join(" ");
  const testbench = read("testbench.cir")
    .replace(/^\.control$/m, ".control\nset filetype=ascii")
    .replace(/^wrdata plot-0\.dat(?: .*)?$/m, writeRaw);
  if (!testbench.split(/\r?\n/).includes(writeRaw)) {
    throw new Error("Canvas testbench is missing a result capture for " + manifest.id);
  }
  const folder = {
    id,
    name: manifest.id + " " + manifest.analysis + " Testbench",
    version: 4,
    input: {
      kind: "source",
      entry: "testbench.cir",
      configPath: "experiment.json",
      files: [
        { path: "testbench.cir", text: testbench },
        { path: "circuit.cir", text: read("circuit.cir") },
        {
          path: "experiment.json",
          text: JSON.stringify({ version: 2, environment: { profileId: "sky130-core-continuous-ngspice46-v1" } }, null, 2) + "\n",
        },
      ],
      circuitBindings: [{ id: id + "-drawing", path: "drawing.spice", documentId, emission: "subcircuit" }],
      dependencies: [],
    },
  };
  project.simulationFolders = [...(project.simulationFolders ?? []).filter((entry) => entry.id !== id), folder];
  return project;
}

export function simulationRows(root, exercises, difficulty, sources = [path.join(root, "simulations")]) {
  const shared = sharedSimulationHashes(root);
  const rows = new Map();
  for (const folder of sources) {
    for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const id = entry.name;
      const source = path.join(folder, id);
      let manifest, notes, state;
      try {
        manifest = readJson(path.join(source, "experiment.json"));
        if (!/^[a-zA-Z0-9-]+$/.test(id) || manifest.version !== 1 || manifest.id !== id || !exercises[id]
            || !Object.values(difficulty[manifest.book] ?? {}).some((ids) => ids.includes(id))) {
          throw new Error("Invalid experiment manifest or exercise index");
        }
        notes = readJson(path.join(source, "teaching.json"));
        state = assessSimulation(root, source, manifest, notes, shared);
      } catch (error) {
        state = { automated: "incomplete", review: "pending", reasons: [error.code === "ENOENT" ? "Missing " + path.basename(error.path) : error.message] };
      }
      if (rows.has(id)) throw new Error("Duplicate simulation in review sources: " + id);
      rows.set(id, { id, source, manifest, notes, state, question: exercises[id] });
    }
  }
  return [...rows.values()];
}

export function readerSimulationManifest(manifest, notes, state) {
  const { review, ...reader } = manifest;
  return {
    ...reader,
    verification: isPublishable(state) ? "reviewed" : undefined,
    teaching: notes && { model: notes.model, parameterSource: notes.parameterSource, coverage: notes.coverage, canvasInstructions: notes.canvasInstructions },
  };
}

export function copySimulations(root, dist, exercises, difficulty) {
  const destination = path.join(dist, "sim");
  const catalog = {};
  for (const row of simulationRows(root, exercises, difficulty)) {
    const { id, source, manifest, notes, state, question } = row;
    if (!isPublishable(state)) {
      console.warn("Simulation " + id + " withheld: " + (state.reasons.join("; ") || state.review));
      continue;
    }
    const project = createCanvasDownload(source, manifest);
    const files = {
      "experiment.json": JSON.stringify(readerSimulationManifest(manifest, notes, state)),
      "circuit.cir": fs.readFileSync(path.join(source, "circuit.cir")),
      "testbench.cir": fs.readFileSync(path.join(source, "testbench.cir")),
      "result.json": fs.readFileSync(path.join(source, "result.json")),
      [manifest.schematic]: fs.readFileSync(path.join(source, manifest.schematic)),
      [manifest.project]: JSON.stringify(project, null, 2) + "\n",
    };
    catalog[id] = {
      book: manifest.book,
      ex: question.ex,
      title: manifest.title,
      zh: manifest.zh,
      analysis: manifest.analysis,
      schematic: manifest.schematic,
      parameters: manifest.parameters.map(({ id, label, zh }) => ({ id, label, zh })),
    };
    const target = path.join(destination, "data", id);
    fs.mkdirSync(target, { recursive: true });
    for (const [file, content] of Object.entries(files)) fs.writeFileSync(path.join(target, file), content);
  }
  fs.writeFileSync(path.join(destination, "experiments.json"), JSON.stringify(catalog));
  return catalog;
}
