import "./build.js";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import handler from "./api/request.js";
http
  .createServer(async (req, res) => {
    const url = new URL(req.url, "http://localhost").pathname;
    if (url === "/api/request") {
      let raw = "";
      for await (const chunk of req) raw += chunk;
      try {
        req.body = JSON.parse(raw);
      } catch {}
      res.status = (n) => {
        res.statusCode = n;
        return res;
      };
      res.json = (x) => res.end(JSON.stringify(x));
      return handler(req, res);
    }
    let file = path.resolve("dist", "." + url);
    if (
      !file.startsWith(path.resolve("dist") + "/") &&
      file !== path.resolve("dist")
    )
      return res.end();
    if (fs.statSync(file, { throwIfNoEntry: false })?.isDirectory())
      file += "/index.html";
    if (!fs.existsSync(file)) {
      res.writeHead(404);
      return res.end("Not found");
    }
    res.setHeader(
      "Content-Type",
      {
        ".css": "text/css",
        ".js": "application/javascript",
        ".webp": "image/webp",
        ".svg": "image/svg+xml",
      }[path.extname(file)] || "text/html;charset=utf-8",
    );
    res.end(fs.readFileSync(file));
  })
  .listen(4173, "127.0.0.1", () => console.log("http://127.0.0.1:4173"));
