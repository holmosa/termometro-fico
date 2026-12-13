// Servidor local de prueba (no se publica): sirve /public y /api con memoria.
import http from "node:http"; import fs from "node:fs"; import path from "node:path";
import { handle } from "./netlify/functions/lib.mjs";
const mem = new Map();
const store = { get: async k => mem.has(k) ? JSON.parse(mem.get(k)) : null, set: async (k, v) => { mem.set(k, JSON.stringify(v)); },
  del: async k => { mem.delete(k); }, list: async p => [...mem.keys()].filter(k => k.startsWith(p)) };
const types = { ".html":"text/html; charset=utf-8", ".js":"text/javascript", ".png":"image/png", ".woff2":"font/woff2" };
http.createServer(async (req, res) => {
  if (req.url.startsWith("/api")) {
    let b = ""; for await (const c of req) b += c;
    try { const out = await handle(JSON.parse(b), store); res.writeHead(200, {"content-type":"application/json"}); res.end(JSON.stringify(out)); }
    catch (e) { res.writeHead(e.code || 500, {"content-type":"application/json"}); res.end(JSON.stringify({ error: e.message })); }
    return;
  }
  let f = path.join("public", decodeURIComponent(req.url.split("?")[0])); if (f.endsWith("/")) f += "index.html";
  fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); res.end(); } else { res.writeHead(200, {"content-type": types[path.extname(f)] || "application/octet-stream"}); res.end(d); } });
}).listen(8899, () => console.log("http://localhost:8899"));
