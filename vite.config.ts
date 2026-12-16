import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { createReadStream, existsSync } from "node:fs";

export default defineConfig({
  plugins: [react(), tailwindcss(), {
    name: "local-company-profile-pdf",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url?.split("?")[0] !== "/downloads/synthya-company-profile-ko.pdf") return next();
        const pdf = path.resolve(import.meta.dirname, "dist/public/downloads/synthya-company-profile-ko.pdf");
        if (!existsSync(pdf)) {
          res.statusCode = 503;
          res.end("PDF not generated yet. Run npm run build first.");
          return;
        }
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Cache-Control", "no-cache");
        res.setHeader("Content-Disposition", 'attachment; filename="synthya-company-profile-ko.pdf"');
        const stream = createReadStream(pdf);
        stream.on("error", () => { res.destroy(); });
        stream.pipe(res);
      });
    },
  }],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: path.resolve(import.meta.dirname, "client", "index.html"),
        ko: path.resolve(import.meta.dirname, "client", "ko", "index.html"),
        koOverview: path.resolve(import.meta.dirname, "client", "ko", "overview", "index.html"),
        en: path.resolve(import.meta.dirname, "client", "en", "index.html"),
        koSynCAD: path.resolve(import.meta.dirname, "client", "ko", "syncad", "index.html"),
        enSynCAD: path.resolve(import.meta.dirname, "client", "en", "syncad", "index.html"),
        koSynBIM: path.resolve(import.meta.dirname, "client", "ko", "synbim", "index.html"),
        enSynBIM: path.resolve(import.meta.dirname, "client", "en", "synbim", "index.html"),
        koCompany: path.resolve(import.meta.dirname, "client", "ko", "company", "index.html"),
        enCompany: path.resolve(import.meta.dirname, "client", "en", "company", "index.html"),
      },
    },
  },
  server: {
    host: "0.0.0.0",
    port: 5000,
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
