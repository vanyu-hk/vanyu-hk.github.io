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
const expected = ['/', '/posts/', '/about/'];
const retiredIds = JSON.parse(readFileSync('src/data/retired-posts.json','utf8'));
const retiredFiles = new Set(retiredIds.map(id => `dist/posts/${id}/index.html`));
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
  // All public routes must share the three primary navigation destinations; tag archives remain directly linked.
  const nav = text.match(/<nav\b[^>]*aria-label="主导航"[^>]*>([\s\S]*?)<\/nav>/);
  assert.ok(nav, `Missing primary navigation: ${file}`);
  const hrefs = [...nav[1].matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(hrefs, expected, `Navigation mismatch: ${file}`);
  assert.match(text, /href="\/tags\/"/, `Missing tag archive access: ${file}`);
  assert.match(text, /aria-label="专栏导航"/, `Missing shared column navigation: ${file}`);
  assert.match(text, /action="\/search\/"[^>]*method="get"/, `Missing global search: ${file}`);
  assert.match(text, /class="[^"]*portal-right[^"]*"/, `Missing right rail: ${file}`);

  // Analytics is private to the owner, never active on search, converter, or 404 pages.
  const analytics = text.match(/<script[^>]*id="blog-analytics"[^>]*>([\s\S]*?)<\/script>/g) || [];
  const excluded = /^dist\/(search|tools\/(subscription-converter|vps-deals|vps-calculator|looking-glass))\//.test(file) || file === 'dist/404.html';
  assert.equal(analytics.length, excluded ? 0 : 1, `Analytics placement mismatch: ${file}`);

  // Archive, tag, and column headings must share a single header component.
  if (/^dist\/(columns|tags)\//.test(file) || file === 'dist/posts/index.html') {
    assert.match(text, /<header\b[^>]*class="[^"]*section-page-header[^"]*"/, `Header mismatch: ${file}`);
  }

  // Every article page must advertise og:type=article, publication time, and a raster og:image.
  if (retiredFiles.has(file)) {
    assert.match(text, /data-retired-article/, `Missing retirement notice: ${file}`);
    assert.match(text, /name="robots"[^>]*content="noindex, follow"/, `Retired page must be noindex: ${file}`);
  } else if (/^dist\/posts\/.+\/index\.html$/.test(file)) {
    assert.match(text, /<meta\b[^>]*property="og:type"[^>]*content="article"/, `Missing article og:type: ${file}`);
    assert.match(text, /<meta\b[^>]*property="article:published_time"[^>]*content="[^"]+"/, `Missing article:published_time: ${file}`);
    const ogImg = text.match(/<meta\b[^>]*property="og:image"[^>]*content="([^"]+)"/)?.[1] || '';
    assert.ok(ogImg && !/\.svg(?:[?#]|$)/i.test(ogImg), `Article og:image must be a raster image, got ${ogImg}: ${file}`);
  }

  for (const match of text.matchAll(/<a\b[^>]*href="([^"]+)"/g)) verifyLocal(match[1].replaceAll('&amp;', '&'));
  for (const match of text.matchAll(/<img\b[^>]*src="([^"]+)"/g)) verifyLocal(match[1]);
}
// Removing the tab must not remove the home-page column section or its links.
const home = read(join(base, 'index.html'));
assert.match(home, /<section\b[^>]*class="[^"]*home-columns[^"]*"/, 'Missing home column section');
assert.match(home, /href="\/columns\/"/, 'Missing home column index link');
assert.match(home, /href="\/columns\/network\/"/, 'Missing network column link');
assert.match(home, /<h1>Vanyu 的博客<\/h1>/, 'Home should use the plain blog title');
const about = read(join(base, 'about/index.html'));
assert.match(about, /id="about-heading"[^>]*>关于我<\/h1>/, 'Missing about introduction');
assert.doesNotMatch(home + about, /记下所学|保持好奇|hello@example\.com|Hong Kong \/ Remote/, 'Template introduction or profile leaked');
assert.equal(broken.size, 0, `Broken internal links or images: ${[...broken].join(', ')}`);

// Search page must load full-body index from /search-index.json instead of inlining full text in HTML.
const search = read(join(base, 'search/index.html'));
const articles = files.filter(file => /^dist\/posts\/.+\/index\.html$/.test(file) && !retiredFiles.has(file));
assert.equal((search.match(/class="feed-card search-result"/g) || []).length, articles.length, 'Search page should list every published article');
assert.doesNotMatch(search, /\bdata-search=/, 'Search HTML must not inline full article bodies into data-search');
assert.match(search, /<meta\b[^>]*name="robots"[^>]*content="noindex,\s*follow"/, 'Search page should be noindex');
const searchIndexPath = join(base, 'search-index.json');
assert.ok(existsSync(searchIndexPath), 'Missing dist/search-index.json');
const searchIndex = JSON.parse(read(searchIndexPath));
assert.equal(searchIndex.length, articles.length, 'search-index.json count must match published articles');
assert.ok(searchIndex.every(item => typeof item.id === 'string' && typeof item.text === 'string' && item.text.length > 0), 'Invalid search-index.json entry');

// Robots.txt, 404.html, and sitemap filtering.
assert.ok(existsSync(join(base, '404.html')), 'Missing dist/404.html');
assert.match(read(join(base, '404.html')), /<meta\b[^>]*name="robots"[^>]*content="noindex,\s*follow"/, '404 page should be noindex');
assert.ok(existsSync(join(base, 'robots.txt')), 'Missing dist/robots.txt');
assert.match(read(join(base, 'robots.txt')), /Sitemap:\s*https:\/\/vanyu-hk\.github\.io\/sitemap-index\.xml/, 'robots.txt missing sitemap URL');
const sitemapXml = read(join(base, 'sitemap-0.xml'));
const rss = read(join(base, 'rss.xml'));
for (const id of retiredIds) {
  assert.ok(files.includes(`dist/posts/${id}/index.html`), `Missing legacy article URL: ${id}`);
  assert.ok(!home.includes(`/posts/${id}/`) && !search.includes(`/posts/${id}/`), `Retired article leaked into navigation: ${id}`);
  assert.ok(!searchIndex.some(item => item.id === id), `Retired article leaked into search: ${id}`);
  assert.ok(!rss.includes(`/posts/${id}/`) && !sitemapXml.includes(`/posts/${id}/`), `Retired article leaked into RSS/sitemap: ${id}`);
}
assert.doesNotMatch(sitemapXml, /<loc>[^<]*\/search\/<\/loc>/, 'Sitemap must exclude /search/');
assert.doesNotMatch(sitemapXml, /<loc>[^<]*\/tools\/subscription-converter\/<\/loc>/, 'Sitemap must exclude /tools/subscription-converter/');
assert.doesNotMatch(sitemapXml, /<loc>[^<]*\/404(?:\.html|\/)?<\/loc>/, 'Sitemap must exclude 404');

// Private analytics guard: block sensitive queries/referrers while allowing benign filter parameters.
const analyticsCode = home.match(/<script[^>]*id="blog-analytics"[^>]*>([\s\S]*?)<\/script>/)[1];
function beaconLoads({hostname = 'vanyu-hk.github.io', search = '', referrer = '', doNotTrack, globalPrivacyControl, selfExcluded = false} = {}) {
  const appended = [];
  const window = {};
  runInNewContext(analyticsCode, {
    URL, URLSearchParams, window, localStorage: {getItem: () => selfExcluded ? '1' : null},
    location: {hostname, search, pathname: '/posts/', origin: `https://${hostname}`},
    navigator: {doNotTrack, globalPrivacyControl},
    document: {referrer, title: 'Public article', createElement(){ return {setAttribute(k,v){this[k]=v;}}; },
      body: {appendChild(el){appended.push(el);}}},
  });
  return Object.assign(appended, {beforeSend: window.blogUmamiBeforeSend});
}
const beacons = beaconLoads();
assert.equal(beacons.length, 2, 'Public site should load Cloudflare and Umami');
assert.equal(beacons[0].src, 'https://static.cloudflareinsights.com/beacon.min.js');
assert.match(JSON.parse(beacons[0]['data-cf-beacon']).token, /^[a-f0-9]{32}$/);
assert.equal(beacons[1]['data-website-id'], '3b2680df-b53c-44b8-87c9-7c1fdb616d75');
assert.equal(beacons[1].src, 'https://cloud.umami.is/script.js');
for (const key of ['data-exclude-search','data-exclude-hash','data-do-not-track']) assert.equal(beacons[1][key], 'true');
assert.equal(beacons[1]['data-auto-track'], 'false');
assert.equal(beacons[1]['data-fetch-credentials'], 'omit');
assert.equal(beacons[1]['data-errors'], 'false');
assert.equal(beacons[1]['data-performance'], 'false');
assert.equal(beacons[1]['data-domains'], 'vanyu-hk.github.io');
assert.equal(beaconLoads({selfExcluded:true}).length, 1);
const external = beaconLoads({search:'?column=network',referrer:'https://example.com/private?secret=synthetic#fragment'});
const payload = external.beforeSend('event', {url:'/posts/?column=network#fragment',referrer:'https://example.com/private?secret=synthetic',language:'zh-CN',screen:'1920x1080'});
assert.equal(payload.url, '/posts/');
assert.equal(payload.referrer, 'https://example.com/');
assert.equal(external.beforeSend('event', {name:'irrelevant',data:{value:'synthetic'}}), false);
assert.equal(external.beforeSend('identify', {}), false);
assert.equal(beaconLoads({referrer:'https://vanyu-hk.github.io/posts/?column=network#fragment'}).beforeSend('event', {}).referrer, 'https://vanyu-hk.github.io/posts/');
for (const benign of [{search:'?column=network'}, {search:'?tag=VPS&utm_source=share'},
  {referrer:'https://vanyu-hk.github.io/posts/?column=network'}]) {
  assert.equal(beaconLoads(benign).length, 2, `Benign filter query should remain countable: ${JSON.stringify(benign)}`);
}
for (const scenario of [{hostname:'localhost'}, {search:'?q=test'}, {search:'?token=abc'},
  {referrer:'https://vanyu-hk.github.io/search/?q=test'}, {referrer:'https://vanyu-hk.github.io/search/'},
  {referrer:'https://vanyu-hk.github.io/tools/subscription-converter/'},
  {referrer:'https://vanyu-hk.github.io/tools/vps-calculator/'},
  {referrer:'https://vanyu-hk.github.io/posts/?secret=1'},
  {doNotTrack:'1'}, {globalPrivacyControl:true}]) {
  assert.equal(beaconLoads(scenario).length, 0, `Analytics privacy guard failed: ${JSON.stringify(scenario)}`);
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
const pinnedLink = home.match(/aria-labelledby="featured-heading"[\s\S]*?<h3><a href="([^"]+)"/)?.[1];
assert.ok(archiveRows.some(row => row[1] === pinnedLink), 'Pinned post must be published');
assert.deepEqual(latestLinks, archiveRows.map(row => row[1]).filter(href => href !== pinnedLink).slice(0,10),
  'Homepage must show the latest posts in order, skipping the pinned one');

const sitemapPaths = new Set([...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => decodeURIComponent(new URL(m[1]).pathname)));
for (const file of files.filter(f => f === 'dist/index.html' || /^dist\/(columns|tags)\//.test(f))) {
  const html = read(file);
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
  // A feed thumbnail and its headline form one recommendation.
  const links = [...main.matchAll(/<a\b[^>]*href="(\/posts\/[^"]+)"[^>]*>/g)]
    .filter(m => !m[0].includes('class="feed-image')).map(m => m[1]);
  assert.equal(new Set(links).size, links.length, `Repeated article recommendations: ${file}`);
  if (file === 'dist/index.html') continue;
  assert.match(html, /href="\/posts\/" class="nav-link active"/, `Inactive articles tab: ${file}`);
  if (!/^dist\/(columns|tags)\/[^/]+\/index\.html$/.test(file)) continue;
  const path = file.slice('dist'.length, -'index.html'.length);
  const empty = !html.includes('class="post-row"');
  assert.equal(html.includes('name="robots" content="noindex'), empty, `Archive indexability: ${file}`);
  assert.equal(sitemapPaths.has(path), !empty, `Archive sitemap mismatch: ${file}`);
}
for (const route of ['index.html','posts/index.html','columns/index.html','tags/index.html','about/index.html','search/index.html','404.html','robots.txt','search-index.json']) {
  assert.ok(existsSync(join(base,route)), `Missing main route: ${route}`);
}

// V1.2 checks: non-blocking Google Fonts (no CJK webfonts), back-to-top, breadcrumbs, lightbox, series navigation, and year/month archive.
assert.doesNotMatch(home, /Noto\+Sans\+SC|Noto\+Serif\+SC/, 'Google Fonts should not block on heavy CJK webfonts');
assert.match(home, /fonts\.googleapis\.com[^>]*media="print"/, 'Google Fonts stylesheet must load non-blocking via media="print"');
assert.match(home, /id="back-to-top"/, 'Missing back-to-top button');
assert.match(archive, /class="archive-months"/, 'Missing year/month filter bar on archive page');
assert.match(archive, /<details\b[^>]*id="archive-tags"[^>]*>/, 'Missing collapsible tags');
assert.doesNotMatch(archive, /<details\b[^>]*id="archive-tags"[^>]*\bopen(?:=|\s|>)/, 'Tag filter should start collapsed');
assert.match(archive, /id="archive-tag-summary"/, 'Missing selected tag summary');
assert.match(archive, /class="tag-list archive-row-tags"/, 'Missing compact archive row tags');
assert.ok(existsSync(join(base,'tags','index.html')), 'Tag archive must remain accessible');
assert.match(archive, /class="archive-timeline"/, 'Missing collapsible year/month directory on archive page');
const seriesFirst = read(join(base, 'posts/public-ip-detection/index.html'));
const seriesSecond = read(join(base, 'posts/hy2-vless-comparison/index.html'));
assert.match(seriesFirst, /class="article-breadcrumb"/, 'Missing article breadcrumb');
assert.match(seriesFirst, /class="tutorial-meta"/, 'Missing tutorial metadata bar');
assert.match(seriesFirst, /系列教程：网络与 VPS 实战入门/, 'Missing series navigation box');
assert.match(seriesFirst, /系列下一章 →/, 'First series chapter should link to next chapter');
assert.match(seriesFirst, /href="\/posts\/hy2-vless-comparison\/"/, 'Chapter 1 should point to Chapter 2');
assert.match(seriesSecond, /← 系列上一章/, 'Chapter 2 should link back to Chapter 1');
assert.match(seriesFirst, /id="image-lightbox"/, 'Missing native image lightbox dialog');

// V1.3 structured VPS pages: private local inputs, no external requests or font/analytics scripts.
for (const tool of ['vps-deals','vps-calculator','looking-glass']) {
  const html=read(join(base,'tools',tool,'index.html'));
  assert.match(html,/class="[^"]*section-page-header/);
  assert.match(html,/<meta name="referrer" content="no-referrer"/);
  assert.doesNotMatch(html,/blog-analytics|fonts\.googleapis\.com/);
}
const dealsHtml=read(join(base,'tools/vps-deals/index.html'));
assert.match(dealsHtml,/id="deal-compare"/);assert.match(dealsHtml,/id="deal-region"/);assert.match(dealsHtml,/id="deal-stock"/);
const data=JSON.parse(read('src/data/vps-deals.json'));
assert.match(dealsHtml,/id="deal-routes"/);assert.match(dealsHtml,/id="deal-route-mode"/);
assert.equal((dealsHtml.match(/<input\b[^>]*name="deal-route"/g)||[]).length,new Set(data.flatMap(row=>row.routeFamilies)).size,'route checkbox count');
assert.equal((dealsHtml.match(/data-id="[^"]+"/g)||[]).length,data.length,'catalog card count');
for(const status of ['曾可购','缺货','待确认']) assert.equal((dealsHtml.match(new RegExp(`data-stock="${status}"`,'g'))||[]).length,data.filter(row=>row.observedStock===status).length,`stock card count: ${status}`);
assert.match(read(join(base,'posts/vps-deals-archive/index.html')), /href="\/tools\/vps-deals\/"/);
assert.match(dealsHtml, /href="\/posts\/vps-deals-archive\/"/);
await import('./check-vps-data.mjs');
await import('./check-vps-calculator.mjs');

console.log(`PASS: ${files.length} HTML pages, consistent navigation/headings, OG metadata, search index (${searchIndex.length} posts), sitemap/robots/404, V1.2 series/archive/lightbox/fonts, V1.3 VPS tools/data/calculator, and ${linksChecked} internal links and images checked.`);
