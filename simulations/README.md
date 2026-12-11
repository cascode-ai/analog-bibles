# Simulation experiments

Each exercise has one directory keyed by its Bibles ID. The site gets the textbook label from the shared exercise index.

- In the manifest, parameters use display units. The parameter scale converts the input to SPICE base units. The plot scale and column scales convert solver samples to display units. The ordered result columns match the output written by the Testbench. Set table on a plot to display a single operating-point row, or group to display the current run's sweep traces together.
- The circuit file defines the topology and model. The Testbench defines defaults, solver options, analysis and output. The site expands the circuit include when it builds the executable deck. Changing a displayed parameter uses that same deck for the browser worker and the download.
- The Canvas project and SVG are editable source and its rendered view. The action files document how the projects were drawn with Analog Canvas CLI 0.17.137. Allen 3.6-1 and 3.6-2 share the same circuit drawing. The site bundles the experiment's default Testbench, SPICE circuit and models in the downloadable Canvas project. The included Testbench runs the authored circuit and writes a RAW result for Canvas. The drawing's generated netlist is available alongside it for reference.
- For a nested DC sweep, keep the solver's samples and use ngspice vectors to put each sweep on a shared ascending axis. In `raw.capture`, list the output vectors to write alongside that axis so the Canvas RAW file contains the same sweep family.
- Checks record the source question, model assumptions, measurement and tolerance. The generator also runs any listed parameter variants and checks their measurements before writing the default result and validation record. Result files come from native ngspice 46; versioned validation also checks the vendored WASM solver, including parameter variants. Human approval is recorded independently in `human-review.json`; the legacy manifest `review` field never grants publication.

Set the NGSPICE environment variable to a native ngspice 46 executable, or put ngspice 46 on PATH. On Windows use the console executable, ngspice_con.exe.

```sh
node tools/generate-simulations.mjs
node tools/generate-simulations.mjs grsim-03-04
npm test
```

Once built, the reader links to /sim/?q=grsim-03-04. The build publishes only each eligible experiment's declared reader assets. Browser tests run the actual Worker and compare its solver with the native result files.

## Publication requires both human reviews

The current published set is G045, grsim-03-04, grsim-07-01 and R713. The other source experiments remain available for development and are withheld from the built site.

An experiment is eligible only when all of the following are current:

- The question and answers have effective `APPROVED` status in `review-status.json`, with hashes covering the entire question directory.
- Version-2 `validation.json` records passing native ngspice 46 and WASM checks, tied to the current source files, models, results and verification tools.
- `drawing-validation.json` records correspondence between the Canvas project, website SVG and executed circuit.
- `human-review.json` explicitly approves the current simulation version. That version binds the manifest, teaching notes, numerical and drawing evidence, and all question-directory hashes.

`teaching.json` records bilingual model assumptions, parameter sources, subquestion coverage and Canvas instructions. The reader shows these limitations together with “Human reviewed”. A textbook solution or subquestion marked “not included” is not claimed as a simulated result.

After changing an experiment, run the numerical and drawing checks, then obtain explicit human approval of the resulting version. Never copy an old approval version forward or infer approval from automatic checks. The four initial approvals record the maintainer's explicit chat confirmation and the unchanged reviewed source versions; they do not claim a workbench approval button was used.

```sh
node tools/generate-simulations.mjs G045 grsim-03-04 grsim-07-01 R713
node tools/check-simulation-drawing.mjs G045 grsim-03-04 grsim-07-01 R713
node --test site/simulation-validation.test.mjs
```

The drawing check requires a compatible Analog Canvas headless runtime (these reviewed projects were checked with 0.17.150), configured through `ANALOG_CANVAS_HEADLESS`. Changing a source or a verification tool invalidates old evidence or approval; the build withholds the experiment until revalidation and human approval are complete. Reapproving changed question content also requires simulation re-review.

## Update a schematic layout

Download the Canvas project from the experiment page, edit the drawing in Analog Canvas, and attach the exported `.icproj.json` in the Bibles agent chat. The file is enough to identify the exercise. For a drawing shared by multiple exercises, the embedded Testbench identifies the page the project came from.

### Agent workflow

1. Run `node tools/update-simulation-drawing.mjs "<attached-project>"` in the Bibles development checkout. The command compares the old and new Canvas SPICE exports and checks the embedded Testbench. Report any detected change to the circuit or Testbench, or any ambiguous match.
2. If the check passes and reports a changed layout, rerun the command with `--apply` to update the source Canvas project and SVG together. Then revalidate drawing correspondence, obtain human approval for the new version, and run `npm run build`. Verify that the local Simulation Lab serves the revised drawing and a downloadable project with its Testbench.
3. Return the local preview link for the matched exercise. If the command reports an unchanged drawing, return the existing preview link.

The command uses the Canvas CLI version recorded in the experiment manifest. For older 0.17.137 drawings, install it with `node canvas-local.mjs setup --version 0.17.137`. It reads the CLI cache under `ANALOG_CANVAS_HOME` (defaults to `~/.analog-canvas`). Set `ANALOG_CANVAS_HEADLESS` if the release's headless module is stored elsewhere. Maintainers can also pass the exercise ID before the project path.
