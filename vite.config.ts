import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: "src/main.ts",
      name: "mosaic",
      fileName: "mosaic",
    },
    outDir: "dist",
    rollupOptions: {
      output: {
        format: "es",
        entryFileNames: "mosaic.js",
      },
    },
    minify: false,
    sourcemap: true,
  },
  server: {
    port: 5173,
    strictPort: true,
  },
});
