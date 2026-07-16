/* Navkalp Physiotherapy — zero-dependency static server (no npm install needed).
   Run:  node server.js   ->  http://localhost:4173
   Serves the /public folder with basic security headers + caching. */
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, 'public');
const PORT = process.env.PORT || 4173;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png',
  '.webp': 'image/webp', '.ico': 'image/x-icon', '.json': 'application/json',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.mp4': 'video/mp4'
};

// security headers applied to every response
const SECURITY = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'geolocation=(), microphone=(), camera=()',
  'Cross-Origin-Opener-Policy': 'same-origin'
};

http.createServer((req, res) => {
  // only GET/HEAD are allowed on a static site
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, Object.assign({ 'Allow': 'GET, HEAD' }, SECURITY));
    return res.end('Method Not Allowed');
  }
  let url = decodeURIComponent((req.url || '/').split('?')[0]);
  if (url === '/') url = '/index.html';
  const file = path.normalize(path.join(ROOT, url));
  // prevent path traversal outside the public root
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) {
    res.writeHead(403, SECURITY); return res.end('Forbidden');
  }
  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404, Object.assign({ 'Content-Type': 'text/html; charset=utf-8' }, SECURITY));
      return res.end('<h1>404 — Not found</h1><p><a href="/">Return home</a></p>');
    }
    const ext = path.extname(file).toLowerCase();
    const headers = Object.assign({
      'Content-Type': TYPES[ext] || 'application/octet-stream',
      // cache static assets hard, keep HTML fresh
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=31536000, immutable'
    }, SECURITY);
    res.writeHead(200, headers);
    res.end(req.method === 'HEAD' ? undefined : data);
  });
}).listen(PORT, () => console.log('Navkalp Physiotherapy -> http://localhost:' + PORT));
