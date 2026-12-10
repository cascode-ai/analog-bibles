import createNgspice from "./vendor/ngspice.mjs";

export async function runNgspice(deck, count, wasmSource, startup) {
  const log = [];
  const record = (line) => {
    if (log.length < 100) log.push(String(line).slice(0, 400));
  };
  let failInstantiation;
  const instantiationFailed = new Promise((_, reject) => { failInstantiation = reject; });
  const options = {
    print: record,
    printErr: record,
    noInitialRun: true,
  };
  if (wasmSource instanceof WebAssembly.Module) {
    options.instantiateWasm = (imports, receiveInstance) => {
      WebAssembly.instantiate(wasmSource, imports).then(
        (instance) => receiveInstance(instance, wasmSource),
        (error) => failInstantiation(error),
      );
      return {};
    };
  } else {
    options.wasmBinary = wasmSource;
  }
  const module = await Promise.race([createNgspice(options), instantiationFailed]);
  const { FS } = module;
  FS.writeFile("/proc/meminfo", "MemTotal: 131072 kB\nMemFree: 131072 kB\nMemAvailable: 131072 kB\n");
  FS.mkdirTree("/usr/local/share/ngspice/scripts");
  FS.writeFile("/usr/local/share/ngspice/scripts/spinit", startup);
  FS.mkdirTree("/work");
  FS.chdir("/work");
  FS.writeFile("./run.cir", deck);
  const code = module.callMain(["-n", "-b", "./run.cir"]);
  if (code !== 0) throw new Error(log.join("\n") || "ngspice exit " + code);
  return Array.from({ length: count }, (_, index) => {
    const path = "./plot-" + index + ".dat";
    if (!FS.analyzePath(path).exists || FS.stat(path).size > 4_000_000) {
      throw new Error(log.join("\n") || "Missing result or output too large");
    }
    return FS.readFile(path, { encoding: "utf8" });
  });
}
