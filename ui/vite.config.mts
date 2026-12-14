import { readFileSync } from "node:fs";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [{
    name: "editor-startup-modules",
    apply: "build",
    generateBundle(_, bundle) {
      // The controller starts immediately after the shell. Load both module
      // graphs in parallel without executing the controller before its mounts.
      const modules = new Set(["main.js"]);
      for (const chunk of Object.values(bundle)) {
        if (chunk.type === "chunk" && chunk.isDynamicEntry && chunk.name === "app") {
          modules.add(chunk.fileName);
        }
      }
      for (const file of modules) {
        const chunk = bundle[file];
        if (chunk?.type === "chunk") {
          for (const dependency of chunk.imports) modules.add(dependency);
        }
      }
      modules.delete("main.js");
      const links = [...modules].map(file => `<link rel="modulepreload" href="${file}" />`);
      const html = readFileSync(new URL("./src/index.html", import.meta.url), "utf8");
      this.emitFile({
        type: "asset", fileName: "index.html",
        source: html.replace("<!-- startup modules -->", links.join("\n    ")),
      });
    },
  }],
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: {
      entry: {
        main: "src/main.tsx",
        login: "src/login.tsx",
        i18n: "src/i18n.ts",
      },
      formats: ["es"],
      fileName: (_format, entryName) => `${entryName}.js`,
      cssFileName: "ui",
    },
    rollupOptions: {
      output: {
        chunkFileNames: "chunk-[name].js",
        assetFileNames: "[name][extname]",
      },
    },
  },
});
