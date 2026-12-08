import { runNgspice } from "./ngspice.js";
import { readWaveforms } from "./experiment.js";

async function fetchAsset(name) {
  const response = await fetch(new URL(name, import.meta.url));
  if (!response.ok) throw new Error("ngspice asset: " + response.status);
  return response;
}

self.onmessage = async ({ data: { deck, plots } }) => {
  try {
    const start = performance.now();
    const [wasm, startup] = await Promise.all([
      fetchAsset("./vendor/ngspice.wasm").then((response) => response.arrayBuffer()),
      fetchAsset("./vendor/spinit").then((response) => response.text()),
    ]);
    const output = await runNgspice(deck, plots.length, new Uint8Array(wasm), startup);
    self.postMessage({ waveforms: readWaveforms(output, plots), duration: performance.now() - start });
  } catch (error) {
    self.postMessage({ error: error.message });
  }
};
