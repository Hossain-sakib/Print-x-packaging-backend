// Load the ESM server asynchronously from hosting runners that require a CommonJS entry.
import("./src/server.mjs").catch((error) => {
  console.error("Print X startup failed:", error.code || error.name);
  process.exitCode = 1;
});
