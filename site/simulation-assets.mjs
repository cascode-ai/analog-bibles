import fs from "node:fs";
import path from "node:path";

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

export function copySimulations(root, dist, exercises, difficulty) {
  const folder = path.join(root, "simulations");
  const destination = path.join(dist, "sim");
  const catalog = {};
  for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const id = entry.name;
    const source = path.join(folder, id);
    const manifest = JSON.parse(fs.readFileSync(path.join(source, "experiment.json"), "utf8"));
    const question = exercises[id];
    if (manifest.version !== 1 || manifest.id !== id || !question
      || !Object.values(difficulty[manifest.book] ?? {}).some((ids) => ids.includes(id))) {
      throw new Error("Invalid simulation manifest for " + id);
    }
    catalog[id] = { book: manifest.book, ex: question.ex };
    for (const file of ["experiment.json", "circuit.cir", "testbench.cir", "result.json", manifest.schematic, manifest.project]) {
      if (!file || file.startsWith("/")) continue;
      if (path.basename(file) !== file) throw new Error("Invalid simulation asset path for " + id);
      const target = path.join(destination, "data", id, file);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      if (file === manifest.project) {
        fs.writeFileSync(target, JSON.stringify(createCanvasDownload(source, manifest), null, 2) + "\n");
      } else fs.copyFileSync(path.join(source, file), target);
    }
  }
  fs.writeFileSync(path.join(destination, "experiments.json"), JSON.stringify(catalog));
  return catalog;
}
