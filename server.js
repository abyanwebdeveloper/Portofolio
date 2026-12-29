// Server statis untuk hasil build Vite (folder dist), tanpa dependensi.
// Jalankan: npm run build  lalu  npm start, buka http://localhost:3000
// Port bisa diubah lewat variabel lingkungan PORT.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const ROOT = path.join(__dirname, 'dist');
const INDEX = path.join(ROOT, 'index.html');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json'
};

function kirimTeks(req, res, kode, pesan, header = {}) {
  const isi = Buffer.from(pesan, 'utf8');
  res.writeHead(kode, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Length': isi.length,
    'X-Content-Type-Options': 'nosniff',
    ...header
  });
  res.end(req.method === 'HEAD' ? undefined : isi);
}

function kirimBerkas(req, res, berkas, info) {
  const ext = path.extname(berkas).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Content-Length': info.size,
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    // HTML selalu divalidasi ulang; aset (termasuk nama ber-hash dari Vite) boleh di-cache
    'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600'
  });
  if (req.method === 'HEAD') return res.end();

  const aliran = fs.createReadStream(berkas);
  aliran.on('error', () => res.destroy());
  aliran.pipe(res);
}

// Kirim cangkang SPA (dist/index.html) dengan status tertentu.
// Untuk rute yang tidak ada, React merender halaman 404-nya sendiri.
function kirimIndex(req, res, kode) {
  fs.readFile(INDEX, (err, isi) => {
    if (err) {
      return kirimTeks(
        req,
        res,
        503,
        'Belum ada hasil build. Jalankan "npm run build" terlebih dahulu.'
      );
    }
    res.writeHead(kode, {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Length': isi.length,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'no-cache'
    });
    res.end(req.method === 'HEAD' ? undefined : isi);
  });
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return kirimTeks(req, res, 405, '405 - Metode tidak diizinkan');
  }

  let jalur;
  try {
    jalur = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    return kirimTeks(req, res, 400, '400 - Permintaan tidak valid');
  }
  if (jalur === '/') jalur = '/index.html';

  // path.join + normalize merapikan '..' sehingga tidak bisa keluar dari folder dist
  const berkas = path.join(ROOT, path.normalize(jalur));
  if (berkas !== ROOT && !berkas.startsWith(ROOT + path.sep)) {
    return kirimTeks(req, res, 404, '404 - Halaman tidak ditemukan');
  }

  fs.stat(berkas, (err, info) => {
    if (!err && info.isFile()) return kirimBerkas(req, res, berkas, info);

    // Aset (punya ekstensi selain .html) yang tidak ada -> 404 biasa.
    if (path.extname(jalur) && path.extname(jalur).toLowerCase() !== '.html') {
      return kirimTeks(req, res, 404, '404 - Berkas tidak ditemukan');
    }

    // Rute lain ditangani React (halaman 404) dengan status HTTP 404.
    kirimIndex(req, res, 404);
  });
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} sudah dipakai. Coba: set PORT=3001 && node server.js`);
  } else {
    console.error(err.message);
  }
  process.exit(1);
});

if (!fs.existsSync(INDEX)) {
  console.warn('Folder dist belum ada. Jalankan "npm run build" terlebih dahulu.');
}

server.listen(PORT, () => console.log(`Server berjalan di http://localhost:${PORT}`));
