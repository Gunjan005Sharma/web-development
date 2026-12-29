const CLANG_CDN = "https://cdn.jsdelivr.net/npm/@live-codes/clang-wasm@0.3.0";
let compilerPromise;

self.onmessage = async event => {
  const { source, input, standard } = event.data;

  try {
    if (!compilerPromise) {
      self.postMessage({ type: "status", message: "Loading C++ compiler…" });
      importScripts(`${CLANG_CDN}/dist/clang-wasm.global.js`);
      compilerPromise = self.clangWasm.createCompiler("cpp", {
        baseUrl: `${CLANG_CDN}/assets/`,
        std: standard,
        onProgress: progress => {
          self.postMessage({
            type: "status",
            message: `Downloading compiler · ${Math.round(progress * 100)}%`
          });
        }
      });
    }

    const compiler = await compilerPromise;
    self.postMessage({ type: "executing", message: "Compiling and running…" });
    const result = await compiler.run(source, input, { std: standard });
    self.postMessage({
      type: "result",
      stdout: result.stdout,
      stderr: result.stderr,
      output: result.output,
      errors: result.errors,
      exitCode: result.exitCode,
      compileMs: result.compileMs,
      runMs: result.runMs
    });
  } catch (error) {
    compilerPromise = null;
    self.postMessage({
      type: "failure",
      message: error instanceof Error ? error.message : String(error)
    });
  }
};
