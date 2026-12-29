import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 8081;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

const REDIRECTS = {
  "/01-popover": "/01-boarding-pass/",
  "/01-popover/": "/01-boarding-pass/",
};

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? "/", `http://localhost:${PORT}`);
    const decodedPath = decodeURIComponent(url.pathname);

    if (REDIRECTS[decodedPath]) {
      res.writeHead(301, { Location: `${REDIRECTS[decodedPath]}${url.search}` });
      res.end();
      return;
    }

    const candidate = path.resolve(ROOT, `.${decodedPath}`);

    if (!candidate.startsWith(ROOT)) {
      res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Forbidden");
      return;
    }

    let filePath = candidate;
    let stat = await fs.stat(filePath).catch(() => null);

    if (stat?.isDirectory()) {
      if (!decodedPath.endsWith("/")) {
        res.writeHead(301, { Location: `${decodedPath}/${url.search}` });
        res.end();
        return;
      }
      filePath = path.join(filePath, "index.html");
      stat = await fs.stat(filePath).catch(() => null);
    }

    if (!stat?.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end(`Not found: ${decodedPath}`);
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] ?? "application/octet-stream";
    const body = await fs.readFile(filePath);

    res.writeHead(200, {
      "Content-Type": contentType,
      "Cache-Control": "no-store",
    });
    res.end(body);
  } catch (err) {
    res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(`Server error: ${err instanceof Error ? err.message : String(err)}`);
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`\n  Aero Dispatch · Est. 1958 — Defying Gravity Workshop`);
  console.log(`  Departure Lounge: http://localhost:${PORT}/\n`);
  console.log(`  Screens:`);
  console.log(`    01  http://localhost:${PORT}/01-boarding-pass/  (Boarding Pass · AD-58)`);
  console.log(`    02  http://localhost:${PORT}/02-select/         (Destination & Cabin Picker)`);
  console.log(`    03  http://localhost:${PORT}/03-scroll/         (Transatlantic Flight Log)`);
  console.log(`    04  http://localhost:${PORT}/04-density/        (Terminal Dispatch Board)`);
  console.log(`    07  http://localhost:${PORT}/07-design-md/This_will_be_the_design_md_later.md (Graphic Standards)`);
  console.log(`    05  http://localhost:${PORT}/05-carousel/       (Vintage Travel Posters)`);
  console.log(`    06  http://localhost:${PORT}/06-swipe/          (In-Flight Crew Dispatches)\n`);
});
