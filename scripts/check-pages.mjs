import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';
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
const expected = ['/', '/posts/', '/tags/', '/about/'];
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
  // All public routes must share the four primary navigation destinations.
  const nav = text.match(/<nav\b[^>]*aria-label="主导航"[^>]*>([\s\S]*?)<\/nav>/);
  assert.ok(nav, `Missing primary navigation: ${file}`);
  const hrefs = [...nav[1].matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(hrefs, expected, `Navigation mismatch: ${file}`);
  assert.match(text, /aria-label="专栏导航"/, `Missing shared column navigation: ${file}`);
  assert.match(text, /action="\/search\/"[^>]*method="get"/, `Missing global search: ${file}`);
  assert.match(text, /class="[^"]*portal-right[^"]*"/, `Missing right rail: ${file}`);

  // Analytics is private to the owner, never active on search or converter pages.
  const analytics = text.match(/<script[^>]*id="blog-analytics"[^>]*>([\s\S]*?)<\/script>/g) || [];
  const excluded = /^dist\/(search|tools\/subscription-converter)\//.test(file);
  assert.equal(analytics.length, excluded ? 0 : 1, `Analytics placement mismatch: ${file}`);

  // Archive, tag, and column headings must share a single header component.
  if (/^dist\/(columns|tags)\//.test(file) || file === 'dist/posts/index.html') {
    assert.match(text, /<header\b[^>]*class="[^"]*section-page-header[^"]*"/, `Header mismatch: ${file}`);
  }
  for (const match of text.matchAll(/<a\b[^>]*href="([^"]+)"/g)) verifyLocal(match[1].replaceAll('&amp;', '&'));
  for (const match of text.matchAll(/<img\b[^>]*src="([^"]+)"/g)) verifyLocal(match[1]);
}
// Removing the tab must not remove the home-page column section or its links.
const home = read(join(base, 'index.html'));
assert.match(home, /<section\b[^>]*class="[^"]*home-columns[^"]*"/, 'Missing home column section');
assert.match(home, /href="\/columns\/"/, 'Missing home column index link');
assert.match(home, /href="\/columns\/network\/"/, 'Missing network column link');
assert.equal(broken.size, 0, `Broken internal links or images: ${[...broken].join(', ')}`);
const search = read(join(base, 'search/index.html'));
const articles = files.filter(file => /^dist\/posts\/.+\/index\.html$/.test(file));
assert.equal((search.match(/class="feed-card search-result"/g) || []).length, articles.length, 'Search index should contain exactly the published article routes');
const analyticsCode = home.match(/<script[^>]*id="blog-analytics"[^>]*>([\s\S]*?)<\/script>/)[1];
function beaconLoads({hostname = 'vanyu-hk.github.io', search = '', referrer = '', doNotTrack, globalPrivacyControl} = {}) {
  const appended = [];
  runInNewContext(analyticsCode, {
    URL, location: {hostname, search, origin: `https://${hostname}`},
    navigator: {doNotTrack, globalPrivacyControl},
    document: {referrer, createElement(){ return {setAttribute(k,v){this[k]=v;}}; },
      body: {appendChild(el){appended.push(el);}}},
  });
  return appended;
}
const beacons = beaconLoads();
assert.equal(beacons.length, 1, 'Public site should load one beacon');
assert.equal(beacons[0].src, 'https://static.cloudflareinsights.com/beacon.min.js');
assert.match(JSON.parse(beacons[0]['data-cf-beacon']).token, /^[a-f0-9]{32}$/);
for (const scenario of [{hostname:'localhost'}, {search:'?q=test'},
  {referrer:'https://vanyu-hk.github.io/search/?q=test'}, {doNotTrack:'1'}, {globalPrivacyControl:true}]) {
  assert.equal(beaconLoads(scenario).length, 0, 'Analytics privacy guard failed');
}
assert.match(home, /最新文章/, 'Missing home feed');
assert.match(home, /置顶精选/, 'Missing pinned article');
// All articles (including same-day publications) must be chronological, not grouped by column.
const archive = read(join(base, 'posts/index.html'));
const archiveSection = archive.match(/<section\b[^>]*id="archive-post-list"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? '';
const archiveRows = [...archiveSection.matchAll(/<a\b[^>]*href="(\/posts\/[^"]+)"[^>]*class="post-row"[^>]*data-post-column="([^"]+)"[^>]*>[\s\S]*?<time\b[^>]*datetime="([^"]+)"/g)];
assert.equal(archiveRows.length, articles.length, 'Archive should list each article exactly once with its column');
const publicationTimes = archiveRows.map(row => Date.parse(row[3]));
assert.ok(publicationTimes.every(Number.isFinite), 'Archive dates must be valid');
assert.deepEqual(publicationTimes, [...publicationTimes].sort((a,b)=>b-a), 'Archive is not newest-first');
const latestSection = home.match(/<section\b[^>]*aria-labelledby="latest-heading"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? '';
const latestLinks = [...latestSection.matchAll(/<h3><a href="(\/posts\/[^"]+)"/g)].map(row => row[1]);
assert.deepEqual(latestLinks, archiveRows.slice(0,10).map(row=>row[1]), 'Homepage latest articles must match the chronological archive');
for (const route of ['index.html','posts/index.html','columns/index.html','tags/index.html','about/index.html','search/index.html']) {
  assert.ok(existsSync(join(base,route)), `Missing main route: ${route}`);
}
console.log(`PASS: ${files.length} HTML pages, consistent navigation/headings, ${linksChecked} internal links and images checked.`);
