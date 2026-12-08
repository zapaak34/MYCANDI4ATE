import http from 'node:http';
import { execFile } from 'node:child_process';
import { verifySignature } from './auth.mjs';

const SECRET = process.env.BUILD_WEBHOOK_SECRET || '';
const PORT = Number(process.env.PORT || 8787);
const SITE_DIR = '/site';
let currentBuild = null;

function verify(raw, header) {
  return verifySignature(raw, header, SECRET);
}

function runBuild() {
  if (currentBuild) return currentBuild;
  currentBuild = new Promise((resolve) => {
    const started = Date.now();
    execFile('npm', ['run', 'build'], { cwd: SITE_DIR, timeout: 600_000, env: process.env }, (error, stdout, stderr) => {
      const log = (stdout || '') + (stderr || '');
      const ok = !error;
      console.log(`[build] ${ok ? 'ok' : 'failed'} in ${Date.now() - started}ms`);
      if (!ok) console.error(log.slice(-4000));
      resolve({ ok, log: log.slice(-2000) });
    });
  }).finally(() => {
    currentBuild = null;
  });
  return currentBuild;
}

const server = http.createServer((req, res) => {
  const send = (code, body) => {
    res.writeHead(code, { 'content-type': 'application/json' });
    res.end(JSON.stringify(body));
  };

  if (req.method === 'GET' && req.url === '/health') {
    return send(200, { ok: true, building: Boolean(currentBuild) });
  }

  if (req.method === 'POST' && (req.url === '/rebuild' || req.url === '/api/rebuild')) {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', async () => {
      const raw = Buffer.concat(chunks);
      const secret = SECRET;
      const ok = verify(raw, req.headers['x-signature']);
      if (!ok) return send(401, { ok: false, error: 'invalid_signature' });
      if (currentBuild) return send(202, { ok: true, status: 'already_building' });
      const result = await runBuild();
      return send(result.ok ? 200 : 500, { ok: result.ok, log: result.log });
    });
    return;
  }

  send(404, { ok: false, error: 'not_found' });
});

server.listen(PORT, () => console.log(`[builder] listening on ${PORT}`));
