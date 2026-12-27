import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const distIndex = path.join(root, 'dist', 'index.html');
const serverEntry = path.join(root, 'dist-ssr', 'entry-server.js');

const template = fs.readFileSync(distIndex, 'utf8');
const { render } = await import(pathToFileURL(serverEntry).href);
const appHtml = render();

if (!template.includes('<div id="root"></div>')) {
  throw new Error('Root placeholder not found in dist/index.html');
}

const html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
fs.writeFileSync(distIndex, html);
console.log('Prerendered French HTML into dist/index.html');
