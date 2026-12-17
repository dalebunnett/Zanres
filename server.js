// Serves the ZANRES website from ./public. No dependencies: run `npm start`.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const ROOT = path.join(__dirname, 'public');
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.gif': 'image/gif', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf',
};
const APP_ID = '6acba96888586617518dab03';

function send(res, status, body, type, cache) {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': cache || 'no-cache',
    'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin' });
  res.end(body);
}

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  let p = decodeURIComponent(url.pathname);

  // The app asks for its public settings on start-up; answer like the live site does.
  if (p === `/api/apps/public/prod/public-settings/by-id/${APP_ID}`) {
    return send(res, 200, JSON.stringify({ id: APP_ID, public_settings: 'public_without_login' }), 'application/json');
  }
  if (p.startsWith('/api/')) return send(res, 204, '', 'text/plain');

  const file = path.normalize(path.join(ROOT, p));
  if (!file.startsWith(ROOT)) return send(res, 403, 'Forbidden', 'text/plain');
  fs.stat(file, (err, st) => {
    if (!err && st.isFile()) {
      const ext = path.extname(file).toLowerCase();
      const cache = p.startsWith('/assets/') || p.startsWith('/images/') || p.startsWith('/fonts/')
        ? 'public, max-age=31536000, immutable' : 'no-cache';
      res.writeHead(200, { 'Content-Type': TYPES[ext] || 'application/octet-stream', 'Cache-Control': cache });
      return fs.createReadStream(file).pipe(res);
    }
    if (path.extname(p)) return send(res, 404, 'Not found', 'text/plain');
    // Any page route (/peterhead, /mintlaw, /cafe, /order ...) is handled by the app itself.
    fs.readFile(path.join(ROOT, 'index.html'), (e, html) =>
      e ? send(res, 500, 'Server error', 'text/plain') : send(res, 200, html, TYPES['.html']));
  });
}).listen(PORT, () => console.log(`ZANRES site running at http://localhost:${PORT}`));
