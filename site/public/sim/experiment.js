const numericRow = (line) => line.trim().split(/\s+/).map(Number);

export function composeTestbench(template, parameters, values) {
  let source = template;
  for (const parameter of parameters) {
    const value = Number(values[parameter.id]);
    if (values[parameter.id] === "" || !Number.isFinite(value) || value < parameter.min || value > parameter.max) {
      throw new Error(parameter.id);
    }
    const replacement = new RegExp("^\\.param " + parameter.id + "\\s*=.*$", "m");
    if (!replacement.test(source)) throw new Error("Missing .param " + parameter.id);
    source = source.replace(replacement, ".param " + parameter.id + " = " + value * parameter.scale);
  }
  return source;
}

export function composeDeck(testbench, circuit) {
  const reference = /^\.include "circuit\.cir"\s*$/m;
  if (!reference.test(testbench)) throw new Error('Testbench must include circuit.cir');
  return testbench.replace(reference, () => circuit.trimEnd());
}

export function readWaveforms(output, plots) {
  return plots.map((plot, index) => {
    const lines = output[index].trim().split(/\r?\n/);
    const columns = lines[0].trim().split(/\s+/);
    if (columns.length !== 1 + plot.columns.length || (plot.table ? lines.length !== 2 : lines.length < 3 || lines.length > 50_001)) {
      throw new Error("Unexpected result dimensions");
    }
    const series = Array.from({ length: columns.length }, () => []);
    for (const line of lines.slice(1)) {
      const row = numericRow(line);
      if (row.length !== columns.length || row.some((value) => !Number.isFinite(value))) {
        throw new Error("Unexpected result sample");
      }
      row.forEach((value, i) => series[i].push(value));
    }
    return projectWaveform(plot, series);
  });
}

function projectWaveform(plot, series) {
  if (plot.table) return { values: series.slice(1).map(([value]) => value) };
  const [axis, ...vectors] = series;
  if (axis.some((value, i) => (i > 0 && value <= axis[i - 1]) || (plot.log && value <= 0))) {
    throw new Error("Expected ascending samples");
  }
  if (!plot.complex) return { axis, traces: vectors };
  const [real, imag] = vectors;
  if (vectors.length !== 2) throw new Error("Expected real and imaginary vectors");
  let offset = 0;
  let previous;
  const phase = real.map((value, i) => {
    const current = Math.atan2(imag[i], value);
    if (previous !== undefined) {
      if (current - previous > Math.PI) offset -= 2 * Math.PI;
      if (current - previous < -Math.PI) offset += 2 * Math.PI;
    }
    previous = current;
    return (current + offset) * 180 / Math.PI + (plot.phaseOffset ?? 0);
  });
  const magnitude = real.map((value, i) => 20 * Math.log10(Math.max(Math.hypot(value, imag[i]), 1e-30)));
  return { axis, traces: [magnitude, phase], real, imag };
}

const rawPlots = {
  OP: "Operating Point",
  DC: "DC transfer characteristic",
  TRAN: "Transient Analysis",
  AC: "AC Analysis",
};

export const maxRawBytes = 4_000_000;

export function readCanvasRaw(text, config) {
  const plot = config.plots[0];
  if (config.plots.length !== 1 || !plot.raw || text.length > maxRawBytes) {
    throw new Error("Unsupported RAW result");
  }
  const fail = () => { throw new Error("Unexpected RAW format or signals"); };
  const header = /^Variables:\s*\r?\n([\s\S]*?)^Values:[ \t]*\r?\n/m.exec(text);
  if (!header) fail();

  const metadata = (key) => new RegExp("^" + key + ":[ \\t]*(.*)$", "m")
    .exec(text.slice(0, header.index))?.[1].trim();
  const complex = Boolean(plot.complex);
  const count = Number(metadata("No\\. Points"));
  const width = Number(metadata("No\\. Variables"));
  if (metadata("Plotname") !== rawPlots[config.analysis] || metadata("Flags") !== (complex ? "complex" : "real")
    || !Number.isInteger(count) || (plot.table ? count !== 1 : count < 2 || count > 50_000)
    || !Number.isInteger(width) || width < 2 || width > 256) fail();

  const names = header[1].trim().split(/\r?\n/).map((line, index) => {
    const [number, name] = line.trim().split(/\s+/);
    if (Number(number) !== index || !name) fail();
    return name.toLowerCase();
  });
  const axisNames = plot.raw.axis;
  const selected = plot.raw.vectors.map((name) => names.indexOf(name));
  if (names.length !== width || (!plot.table && !axisNames.includes(names[0])) || selected.some((index) => index < (plot.table ? 0 : 1))) fail();

  const rows = text.slice(header.index + header[0].length).trim().split(/\s+/);
  if (rows.length !== count * (width + 1)) fail();
  const number = (token) => {
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(token ?? "")) fail();
    const value = Number(token);
    if (!Number.isFinite(value)) fail();
    return value;
  };
  const real = (token) => number(complex ? token.split(",")[0] : token);
  const axis = [];
  const values = Array.from({ length: complex ? 2 : selected.length }, () => []);
  for (let i = 0; i < count; i++) {
    const offset = i * (width + 1);
    if (rows[offset] !== String(i)) fail();
    axis.push(real(rows[offset + 1]));
    if (complex) {
      const parts = rows[offset + 1 + selected[0]].split(",");
      if (parts.length !== 2) fail();
      values[0].push(number(parts[0]));
      values[1].push(number(parts[1]));
    } else {
      selected.forEach((column, index) => values[index].push(number(rows[offset + 1 + column])));
    }
  }
  return [projectWaveform(plot, [axis, ...values])];
}

// Preserve actual samples when two runs use different axes. Nulls only mark
// positions where this run has no sample. uPlot bridges those display gaps.
export function alignForDisplay(baseline, current, trace) {
  if (!baseline) return [current.axis, current.traces[trace]];
  if (!current) return [baseline.axis, baseline.traces[trace]];
  const axis = Array.from(new Set([...baseline.axis, ...current.axis])).sort((a, b) => a - b);
  const values = (run) => {
    let i = 0;
    return axis.map((x) => x === run.axis[i] ? run.traces[trace][i++] : null);
  };
  return [axis, values(baseline), values(current)];
}

const siPrefixes = [
  [1e12, "T"],
  [1e9, "G"],
  [1e6, "M"],
  [1e3, "k"],
  [1, ""],
  [1e-3, "m"],
  [1e-6, "µ"],
  [1e-9, "n"],
  [1e-12, "p"],
];

export function formatSiTick(value, precision = 3) {
  if (value == null || !Number.isFinite(value)) return "";
  if (value === 0) return "0";
  const abs = Math.abs(value);
  if (abs >= 0.01 && abs < 1) return Number(value.toPrecision(precision)).toString();
  for (const [scale, prefix] of siPrefixes) {
    if (abs >= scale * (1 - 1e-12)) {
      return Number((value / scale).toPrecision(precision)).toString() + prefix;
    }
  }
  return value.toExponential(1);
}

export function formatSiUnit(value, unit, precision = 5) {
  if (value == null || !Number.isFinite(value)) return "";
  if (value === 0) return "0 " + unit;
  const abs = Math.abs(value);
  if (abs >= 0.01 && abs < 1) return Number(value.toPrecision(precision)).toString() + " " + unit;
  for (const [scale, prefix] of siPrefixes) {
    if (abs >= scale * (1 - 1e-12)) {
      return Number((value / scale).toPrecision(precision)).toString() + " " + prefix + unit;
    }
  }
  return value.toExponential(Math.max(1, precision - 1)) + " " + unit;
}
