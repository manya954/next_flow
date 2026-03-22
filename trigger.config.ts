import { defineConfig } from "@trigger.dev/sdk/v3";

export default defineConfig({
  project: "proj_nextflow", // Replace with real trigger.dev project ID later
  runtime: "node",
  logLevel: "log",
  maxDuration: 3600, 
  dirs: ["./src/trigger"],
});
