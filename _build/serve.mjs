// Local preview:  node _build/serve.mjs   then open http://localhost:8080
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); const port = +process.argv[2] || 8080;
const type = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.xml': 'application/xml', '.txt': 'text/plain' };
http.createServer((q, r) => {
  const f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/\/$/, '/index.html'));
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end('Not found'); }
  const e = path.extname(f), zip = /html|css|js|svg|xml/.test(e) && /gzip/.test(q.headers['accept-encoding'] || '');
  r.writeHead(200, { 'Content-Type': type[e] || 'application/octet-stream', 'Cache-Control': e === '.html' ? 'no-cache' : 'max-age=600', ...(zip && { 'Content-Encoding': 'gzip' }) });
  zip ? fs.createReadStream(f).pipe(zlib.createGzip()).pipe(r) : fs.createReadStream(f).pipe(r);
}).listen(port, () => console.log(`McLean Beach preview: http://localhost:${port}`));
