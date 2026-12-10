import { runNgspice } from "./ngspice.js";
import { readWaveforms } from "./experiment.js";

let cachedWasm = null;
let cachedSpinit = null;

async function fetchAsset(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error("ngspice asset: " + response.status);
  return response;
}

async function ensureAssets(wasmUrl, spinitUrl) {
  if (!cachedWasm || !cachedSpinit) {
    const [wasm, startup] = await Promise.all([
      cachedWasm ? Promise.resolve(cachedWasm) : fetchAsset(wasmUrl).then(async (response) => {
        if (typeof WebAssembly.compileStreaming === "function") {
          try { return await WebAssembly.compileStreaming(response.clone()); } catch {}
        }
        return WebAssembly.compile(await response.arrayBuffer());
      }),
      cachedSpinit ? Promise.resolve(cachedSpinit) : fetchAsset(spinitUrl).then((response) => response.text()),
    ]);
    cachedWasm = wasm;
    cachedSpinit = startup;
  }
  return { wasmModule: cachedWasm, spinit: cachedSpinit };
}

self.onmessage = async ({ data: { id, deck, plots, wasmModule, spinit, wasmUrl, spinitUrl } }) => {
  try {
    const start = performance.now();
    if (wasmModule) cachedWasm = wasmModule;
    if (spinit) cachedSpinit = spinit;
    const assets = await ensureAssets(
      wasmUrl ?? new URL("./vendor/ngspice.wasm", import.meta.url),
      spinitUrl ?? new URL("./vendor/spinit", import.meta.url),
    );
    const output = await runNgspice(deck, plots.length, assets.wasmModule, assets.spinit);
    self.postMessage({ id, waveforms: readWaveforms(output, plots), duration: performance.now() - start });
  } catch (error) {
    self.postMessage({ id, error: error.message });
  }
};
