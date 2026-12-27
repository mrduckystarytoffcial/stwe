import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import createHandler from './api/paymento/create.js';
import webhookHandler from './api/paymento/webhook.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;

function wrapRes(res) {
  res.status = (code) => {
    res.statusCode = code;
    return res;
  };
  res.json = (obj) => {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(obj));
  };
  return res;
}

const server = http.createServer(async (req, res) => {
  const url = req.url.split('?')[0];

  if (url === '/api/paymento/create' || url === '/api/paymento/webhook') {
    let raw = '';
    for await (const chunk of req) raw += chunk;
    try {
      req.body = raw ? JSON.parse(raw) : {};
    } catch {
      req.body = raw;
    }
    const wrapped = wrapRes(res);
    return url.endsWith('/create')
      ? createHandler(req, wrapped)
      : webhookHandler(req, wrapped);
  }

  const filePath = path.join(__dirname, url === '/' ? 'index.html' : url);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath).toLowerCase();
    const mime = {
      '.html': 'text/html; charset=utf-8',
      '.js': 'application/javascript; charset=utf-8',
      '.json': 'application/json; charset=utf-8',
      '.css': 'text/css; charset=utf-8'
    }[ext] || 'application/octet-stream';
    res.setHeader('Content-Type', mime);
    return fs.createReadStream(filePath).pipe(res);
  }

  res.statusCode = 404;
  res.end('Not found');
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`STENO HOSTS running on http://127.0.0.1:${PORT}`);
});
