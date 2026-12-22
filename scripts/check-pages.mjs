import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const base = 'dist';
const files = [];
function scan(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) scan(path);
    else if (entry.name.endsWith('.html')) files.push(path);
  }
}
scan(base);
const expected = ['/', '/columns/', '/posts/', '/tags/', '/about/'];
const read = file => readFileSync(file, 'utf8');
let linksChecked = 0;
const broken = new Set();
function verifyLocal(url) {
  if (!url.startsWith('/') || url.startsWith('//')) return;
  let path;
  try { path = decodeURIComponent(url.split(/[?#]/)[0]); } catch { broken.add(url); return; }
  const full = join(base, path.slice(1));
  const ok = existsSync(full) && (statSync(full).isFile() || existsSync(join(full, 'index.html')));
  if (!ok) broken.add(url);
  linksChecked++;
}

for (const file of files) {
  const text = read(file);
  // All public routes must share the five primary navigation destinations.
  const nav = text.match(/<nav\b[^>]*aria-label="主导航"[^>]*>([\s\S]*?)<\/nav>/);
  assert.ok(nav, `Missing primary navigation: ${file}`);
  const hrefs = [...nav[1].matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(hrefs, expected, `Navigation mismatch: ${file}`);
  // Archive, tag, and column headings must share a single header component.
  if (/^dist\/(columns|tags)\//.test(file) || file === 'dist/posts/index.html') {
    assert.match(text, /<header\b[^>]*class="[^"]*section-page-header[^"]*"/, `Header mismatch: ${file}`);
  }
  for (const match of text.matchAll(/<a\b[^>]*href="([^"]+)"/g)) verifyLocal(match[1].replaceAll('&amp;', '&'));
  for (const match of text.matchAll(/<img\b[^>]*src="([^"]+)"/g)) verifyLocal(match[1]);
}
assert.equal(broken.size, 0, `Broken internal links or images: ${[...broken].join(', ')}`);
for (const route of ['index.html','posts/index.html','columns/index.html','tags/index.html','about/index.html']) {
  assert.ok(existsSync(join(base,route)), `Missing main route: ${route}`);
}
console.log(`PASS: ${files.length} HTML pages, consistent navigation/headings, ${linksChecked} internal links and images checked.`);
