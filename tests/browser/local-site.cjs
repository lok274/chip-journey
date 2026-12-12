const { createServer } = require('node:http');
const { readFile } = require('node:fs/promises');
const path = require('node:path');
const { test: base, expect } = require('@playwright/test');

const root = path.resolve(__dirname, '../..');
const mount = '/chip-journey/';
const mime = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'text/javascript; charset=UTF-8',
  '.mjs': 'text/javascript; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.svg': 'image/svg+xml; charset=UTF-8',
  '.jpg': 'image/jpeg',
  '.mp4': 'video/mp4',
  '.vtt': 'text/vtt; charset=UTF-8'
};

const test = base.extend({
  siteUrl: [async ({}, use) => {
    const server = createServer(async (request, response) => {
      try {
        const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
        if (!pathname.startsWith(mount)) throw new Error('Outside site mount');
        const relative = pathname.slice(mount.length) + (pathname.endsWith('/') ? 'index.html' : '');
        const file = path.resolve(root, relative);
        const extension = path.extname(file);
        if (!file.startsWith(root + path.sep) || !mime[extension]) throw new Error('File unavailable');
        const content = await readFile(file);
        response.writeHead(200, { 'Content-Type': mime[extension] }).end(content);
      } catch {
        response.writeHead(404).end('Not found');
      }
    });
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    try {
      await use(new URL(mount, `http://127.0.0.1:${server.address().port}`).href);
    } finally {
      await new Promise(resolve => server.close(resolve));
    }
  }, { scope: 'worker' }]
});

module.exports = { test, expect };
