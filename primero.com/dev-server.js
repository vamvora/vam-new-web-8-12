const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const root = __dirname;
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".mp4": "video/mp4", ".ico": "image/x-icon" };
http.createServer((req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname); }
  catch { res.writeHead(400).end("Bad request"); return; }
  if (/^\/product\/(cloud-solutions|domain-hosting|domain-management|business-email|it-support)(?:\/)?$/i.test(pathname)) pathname = pathname.replace(/\/$/, "") + ".html";
  if (/^\/services\/(google-workspace|microsoft-365|zoho-solutions|domain-web-hosting|it-cloud-management)(?:\/)?$/i.test(pathname)) pathname = pathname.replace(/\/?$/, "/index.html");
  let file = path.resolve(root, "." + pathname);
  if (file !== root && !file.startsWith(root + path.sep)) { res.writeHead(403).end("Forbidden"); return; }
  try { if (fs.statSync(file).isDirectory()) file = path.join(file, "index.html"); }
  catch { res.writeHead(404).end("Not found"); return; }
  const stream = fs.createReadStream(file);
  stream.on("open", () => { res.writeHead(200, { "Content-Type": types[path.extname(file).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-cache" }); stream.pipe(res); });
  stream.on("error", () => { if (!res.headersSent) res.writeHead(404); res.end("Not found"); });
}).listen(8000, "0.0.0.0", () => console.log("VAMVORA site at http://localhost:8000"));
