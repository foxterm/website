// serve.js：本地预览构建产物（默认 public/，多语言目录 + 静态资源）
// 用法：node scripts/serve.js [port]   （默认 8080）
const fs = require("fs");
const path = require("path");
const http = require("http");
const { ROOT, readConfig } = require("./lib");

const PORT = Number(process.argv[2]) || 8080;
const OUT = path.join(ROOT, readConfig().site.outputDir || "out");

// 本地预览同步 edgeone.json 的重定向规则，便于验证旧地址 301。
let REDIRECTS = [];
try {
  REDIRECTS =
    JSON.parse(fs.readFileSync(path.join(ROOT, "edgeone.json"), "utf8"))
      .redirects || [];
} catch {}

function matchRedirect(pathname) {
  for (const r of REDIRECTS) {
    const names = [];
    const pattern = String(r.source)
      .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
      .replace(/:([A-Za-z0-9_]+)/g, (_, name) => {
        names.push(name);
        return "([^/]+)";
      });
    const m = new RegExp("^" + pattern + "$").exec(pathname);
    if (!m) continue;
    let destination = String(r.destination);
    names.forEach((name, i) => {
      destination = destination.replaceAll(":" + name, m[i + 1]);
    });
    return { destination, statusCode: r.statusCode || 301 };
  }
  return null;
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".mmdb": "application/octet-stream",
  ".xml.gz": "application/gzip",
};

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  const redirect = matchRedirect(p);
  if (redirect) {
    const query = req.url.includes("?")
      ? req.url.slice(req.url.indexOf("?"))
      : "";
    res.writeHead(redirect.statusCode, {
      Location: redirect.destination + query,
    });
    res.end();
    return;
  }
  if (p === "/") p = "/index.html";
  let file = path.join(OUT, p);
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    // 目录请求 → 该目录的 index.html；无扩展名路径 → 补 .html（clean URL 如 /zh-hans/about）
    const dir = fs.existsSync(file) && fs.statSync(file).isDirectory();
    if (dir) file = path.join(file, "index.html");
    else if (!path.extname(p) && fs.existsSync(file + ".html"))
      file = file + ".html";
    if (!fs.existsSync(file)) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("404 Not Found");
      return;
    }
  }
  const ext = path.extname(file).toLowerCase();
  res.writeHead(200, {
    "Content-Type": MIME[ext] || "application/octet-stream",
  });
  fs.createReadStream(file).pipe(res);
});

server.listen(PORT, () => {
  console.log(
    `预览: http://localhost:${PORT}/ （${OUT.split(path.sep).pop()}/ 目录）`,
  );
  console.log(
    `  英文: http://localhost:${PORT}/  | 中文: http://localhost:${PORT}/zh-hans/`,
  );
});
