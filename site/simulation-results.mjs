function compareSamples(reference, values, label, absoluteTolerance = 1e-11) {
  if (reference.length !== values.length) throw new Error(label + ": different sample count");
  for (let i = 0; i < reference.length; i++) {
    if (!Number.isFinite(values[i]) || !Number.isFinite(reference[i])
        || Math.abs(reference[i] - values[i]) > Math.abs(reference[i]) * 1e-7 + absoluteTolerance) {
      throw new Error(label + " sample " + i + ": " + reference[i] + " vs " + values[i]);
    }
  }
}

function compareTransient(reference, actual, index, label, tolerance) {
  const { axis, traces } = reference;
  const start = actual.axis[0];
  const end = actual.axis.at(-1);
  const endpointTolerance = Math.max(Math.abs(end), Math.abs(start)) * 1e-9;
  if (Math.abs(axis[0] - start) > endpointTolerance || Math.abs(axis.at(-1) - end) > endpointTolerance) {
    throw new Error(label + ": different transient time range");
  }
  const values = actual.traces[index];
  let j = 0;
  const aligned = axis.map((sample) => {
    if (sample <= start) return values[0];
    if (sample >= end) return values.at(-1);
    while (actual.axis[j + 1] <= sample) j++;
    const fraction = (sample - actual.axis[j]) / (actual.axis[j + 1] - actual.axis[j]);
    return values[j] + (values[j + 1] - values[j]) * fraction;
  });
  // Alignment is only for whole-curve parity. Anchor measurements run
  // independently on each solver's original samples in the generator.
  compareSamples(traces[index], aligned, label, tolerance);
}

export function compareSimulationResults(id, analysis, expected, actual) {
  if (expected.length !== actual.length) throw new Error(id + ": different plot count");
  for (let i = 0; i < expected.length; i++) {
    const native = expected[i];
    const browser = actual[i];
    if (native.values) {
      compareSamples(native.values, browser.values, id + " operating point");
      continue;
    }
    if (analysis !== "TRAN") compareSamples(native.axis, browser.axis, id + " axis");
    if (native.traces.length !== browser.traces.length) throw new Error(id + ": different trace count");
    for (const [trace, series] of native.traces.entries()) {
      // Numerical DC derivatives and convergence across a device operating
      // region are allowed a small absolute tolerance in these experiments.
      const tolerance = id === "grsim-03-04" ? [1e-7, 5e-5][trace]
        : id === "grsim-05-01" ? [1e-11, 3e-7][trace]
        : id === "G045" ? 1e-6 : id === "alsim-03-6-02" ? 5e-7 : 1e-11;
      const label = id + " trace " + trace;
      if (analysis === "TRAN") {
        compareTransient(native, browser, trace, label, tolerance);
        compareTransient(browser, native, trace, label, tolerance);
      } else compareSamples(series, browser.traces[trace], label, tolerance);
    }
    if (native.real) {
      compareSamples(native.real, browser.real, id + " real");
      compareSamples(native.imag, browser.imag, id + " imaginary");
    }
  }
}
