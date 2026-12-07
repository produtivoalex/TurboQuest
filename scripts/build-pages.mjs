import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const distDir = path.join(root, 'dist');
const contentDir = path.join(root, 'content');
const outDir = path.join(root, 'pages-dist');

await fs.rm(outDir, { recursive: true, force: true });
await fs.mkdir(outDir, { recursive: true });

// Copy frontend assets from dist/ to pages-dist/ root
const distEntries = await fs.readdir(distDir, { withFileTypes: true });
for (const entry of distEntries) {
  const src = path.join(distDir, entry.name);
  const dest = path.join(outDir, entry.name);
  await fs.cp(src, dest, { recursive: true });
}

// Copy catalog.json and active product directories from content/ to pages-dist/content/
const outContentDir = path.join(outDir, 'content');
await fs.mkdir(outContentDir, { recursive: true });

const catalogRaw = await fs.readFile(path.join(contentDir, 'catalog.json'), 'utf8');
const catalog = JSON.parse(catalogRaw);
await fs.writeFile(path.join(outContentDir, 'catalog.json'), catalogRaw, 'utf8');

for (const product of catalog.products || []) {
  const slug = product.id;
  const srcProduct = path.join(contentDir, slug);
  const destProduct = path.join(outContentDir, slug);
  await fs.cp(srcProduct, destProduct, { recursive: true });
}

// SPA fallback for Cloudflare Pages (existing static files and functions/ take precedence)
await fs.writeFile(path.join(outDir, '_redirects'), '/* /index.html 200\n', 'utf8');

console.log(`Cloudflare Pages build ready in pages-dist/ (${(catalog.products || []).length} products).`);
