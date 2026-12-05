
import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  root: ".",

  server: {
    port: 5173,
    open: true,
  },

  preview: {
    port: 4173,
  },

  build: {
    outDir: "dist",
    sourcemap: true,

    rollupOptions: {
      input: {
        home: fileURLToPath(new URL("./index.html", import.meta.url)),
        courses: fileURLToPath(new URL("./courses.html", import.meta.url)),
        details: fileURLToPath(
          new URL("./course-details.html", import.meta.url)
        ),
        enrollment: fileURLToPath(
          new URL("./enrollment.html", import.meta.url)
        ),
      },
    },
  },
});
