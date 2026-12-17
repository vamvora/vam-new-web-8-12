const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const root = __dirname;
const port = Number(process.env.PORT) || 8000;
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".mp4": "video/mp4", ".ico": "image/x-icon" };
const securityHeaders = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  "Content-Security-Policy": "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self' https://docs.google.com; script-src 'self' 'unsafe-inline' https://unpkg.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://vamvora.com https://www.gstatic.com https://ssl.gstatic.com https://static2.sharepointonline.com https://upload.wikimedia.org https://www.zohowebstatic.com https://raw.githubusercontent.com https://pub-55e25e791da94154ae6a31a8a2330b74.r2.dev; font-src 'self' data:; connect-src 'self' https://api.emailjs.com https://api.botpoison.com https://unpkg.com; frame-src 'self' https://www.google.com https://maps.google.com; media-src 'self' blob: https:; worker-src 'self' blob:; manifest-src 'self' https://vamvora.com; upgrade-insecure-requests"
};
http.createServer((req, res) => {
  for (const [name, value] of Object.entries(securityHeaders)) res.setHeader(name, value);
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" }).end("Method not allowed");
    return;
  }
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
}).listen(port, "0.0.0.0", () => console.log(`VAMVORA site at http://localhost:${port}`));
