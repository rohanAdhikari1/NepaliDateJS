import { defineConfig } from "tsup";

export default defineConfig([
  {
    entry: { index: "src/index.ts", locale: "src/locale.ts", numbers: "src/numbers.ts" },
    format: ["esm", "cjs"],
    dts: true,
    sourcemap: true,
    clean: true,
    target: "es2020",
    cjsInterop: true,
    splitting: false,
  },
  {
    entry: { "nepali-day-js.min": "src/global.ts" },
    format: ["iife"],
    globalName: "nepalidayjs",
    minify: true,
    sourcemap: true,
    target: "es2017",
    outExtension: () => ({ js: ".js" }),
    footer: { js: "nepalidayjs=nepalidayjs.default;" },
  },
]);
