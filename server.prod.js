import { createServer } from "node:http";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { readFileSync, existsSync } from "node:fs";
import { NodeRequest, sendNodeResponse } from "srvx/node";

const __dirname = fileURLToPath(new URL(".", import.meta.url));

const serverEntry = await import("./dist/server/server.js");
const serverBuild = serverEntry.default;

const clientDir = join(__dirname, "dist", "client");

const mimeTypes = {
  ".html": "text/html",
  ".js": "application/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".webmanifest": "application/manifest+json",
};

function getMimeType(filePath) {
  const ext = filePath.slice(filePath.lastIndexOf("."));
  return mimeTypes[ext] || "application/octet-stream";
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host}`);

  // Try serving static files from dist/client
  const staticPath = join(clientDir, url.pathname);
  if (url.pathname !== "/" && existsSync(staticPath)) {
    try {
      const content = readFileSync(staticPath);
      const mimeType = getMimeType(staticPath);
      res.writeHead(200, {
        "Content-Type": mimeType,
        "Cache-Control":
          url.pathname.includes("/assets/")
            ? "public, max-age=31536000, immutable"
            : "public, max-age=3600",
      });
      res.end(content);
      return;
    } catch {
      // Fall through to SSR
    }
  }

  // SSR handler
  try {
    const webReq = new NodeRequest({ req, res });
    const webRes = await serverBuild.fetch(webReq);
    res.setHeaders(webRes.headers);
    res.writeHead(webRes.status, webRes.statusText);
    sendNodeResponse(res, webRes);
  } catch (error) {
    console.error("SSR error:", error);
    res.writeHead(500);
    res.end("Internal Server Error");
  }
});

const port = parseInt(process.env.PORT || "3000", 10);
server.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
