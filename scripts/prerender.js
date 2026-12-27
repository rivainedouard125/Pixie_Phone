import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = path.resolve(import.meta.dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrEntry = path.join(rootDir, 'dist-ssr', 'entry-server.js');

function replaceJsonLd(html, id, data) {
  const script = `<script type="application/ld+json" id="${id}">${JSON.stringify(data)}</script>`;
  const pattern = new RegExp(`<script type="application/ld\\+json" id="${id}">[\\s\\S]*?<\\/script>`);
  if (!pattern.test(html)) {
    throw new Error(`JSON-LD block #${id} introuvable dans dist/index.html`);
  }
  return html.replace(pattern, script);
}

const template = await readFile(path.join(distDir, 'index.html'), 'utf8');
const { render, localBusinessJsonLd, faqPageJsonLd } = await import(pathToFileURL(ssrEntry).href);
const appHtml = render();

if (
  !appHtml.includes('Réparation express') ||
  !appHtml.includes('QualiRépar') ||
  !appHtml.includes('06 15 32 16 82') ||
  !appHtml.includes('Les Pennes-Mirabeau')
) {
  throw new Error('Le HTML pré-rendu ne contient pas le contenu Pixie Phone attendu.');
}

let html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
html = replaceJsonLd(html, 'pixie-business-jsonld', localBusinessJsonLd);
html = replaceJsonLd(html, 'pixie-faq-jsonld', faqPageJsonLd);

await mkdir(distDir, { recursive: true });
await writeFile(path.join(distDir, 'index.html'), html);

console.log('Prerendered dist/index.html with Pixie Phone content and JSON-LD.');
