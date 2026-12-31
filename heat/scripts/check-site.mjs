#!/usr/bin/env node
// Launch check for a site you own. Needs Node 20 or newer and nothing else.
//   node check-site.mjs https://example.com/ [--max 60] [--test-copy]
// It only reads pages. --test-copy: the site is a test copy, so it SHOULD be hidden from search.
const args = process.argv.slice(2);
const start = args.find(a => /^https?:/.test(a));
if (!start) { console.error('Usage: node check-site.mjs https://your-site/ [--max 60] [--test-copy]'); process.exit(2); }
const max = Number(args[args.indexOf('--max') + 1]) || 60;
const testCopy = args.includes('--test-copy');
const root = new URL(start), base = root.origin + root.pathname.replace(/[^/]*$/, '');
const local = /^(localhost|127\.|\[::1\])/.test(root.hostname);
const found = { problem: new Map(), look: new Map() };
const add = (kind, what, where) => { const m = found[kind]; m.has(what) || m.set(what, new Set()); m.get(what).add(where); };

const cache = new Map();
const get = (url, opt = {}) => {
  const key = (opt.redirect || '') + url;
  if (!cache.has(key)) cache.set(key, (async () => {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(15000), headers: { 'user-agent': 'check-site' }, ...opt });
      const type = r.headers.get('content-type') || '';
      const text = /html|xml|text|json/.test(type) ? await r.text() : (await r.body?.cancel(), '');
      return { status: r.status, url: r.url, redirected: r.redirected, headers: r.headers, type, text };
    } catch (e) { return { status: 0, url, headers: new Headers(), type: '', text: '', error: e.name }; }
  })());
  return cache.get(key);
};
const each = async (list, n, fn) => { const q = [...list]; await Promise.all(Array.from({ length: n }, async () => { while (q.length) await fn(q.shift()); })); };

const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const attr = (tag, name) => { const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i')); return m ? decode(m[2] ?? m[3] ?? m[4] ?? '') : new RegExp(`\\s${name}(\\s|/?>)`, 'i').test(tag) ? '' : null; };
const tags = (html, name) => html.match(new RegExp(`<${name}(\\s[^>]*)?>`, 'gi')) || [];
const meta = (html, key) => { const t = tags(html, 'meta').find(t => (attr(t, 'name') || attr(t, 'property') || '').toLowerCase() === key); return t ? attr(t, 'content') : null; };
const short = u => u.startsWith(root.origin) ? u.slice(root.origin.length) || '/' : u;

const pages = new Map(), titles = new Map(), descriptions = new Map(), assets = new Map(), outside = new Set();
const queue = [root.href.split('#')[0]], seen = new Set(queue), idLinks = [];

async function page(url) {
  const r = await get(url), here = short(url);
  if (r.status !== 200) return add('problem', r.status ? `Page answers ${r.status}` : `Page did not answer (${r.error})`, here);
  if (!/html/.test(r.type)) return;
  const raw = r.text, html = raw.replace(/<!--[\s\S]*?-->/g, ''), plain = html.replace(/<(script|style|template|svg)\b[\s\S]*?<\/\1>/gi, ' ');
  const noindex = /noindex|none/i.test((meta(html, 'robots') || '') + (r.headers.get('x-robots-tag') || ''));
  const ids = new Set([...html.matchAll(/\s(?:id|name)\s*=\s*["']([^"']+)["']/gi)].map(m => decode(m[1])));
  pages.set(url, { noindex, ids });
  if (noindex && !testCopy) add('look', 'Hidden from search (noindex). On purpose?', here);
  if (!noindex && testCopy) add('problem', 'Test copy can be found by search engines', here);
  const at = attr(tags(html, 'base')[0] || '', 'href'), from = at ? new URL(at, url).href : url; // <base href> changes where every short address points
  const title = decode((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '').trim());
  if (!title) add('problem', 'No title', here); else if (!noindex) (titles.get(title) || titles.set(title, []).get(title)).push(here);
  const desc = meta(html, 'description');
  if (!noindex) { if (!desc) add('look', 'No description', here); else (descriptions.get(desc) || descriptions.set(desc, []).get(desc)).push(here); }
  const h1 = tags(plain, 'h1').length;
  if (h1 !== 1) add(h1 ? 'look' : 'problem', h1 ? 'More than one main heading (h1)' : 'No main heading (h1) in the HTML the server sends', here);
  if (!attr(tags(html, 'html')[0] || '', 'lang')) add('problem', 'Language not set (html lang)', here);
  const vp = meta(html, 'viewport');
  if (!vp) add('problem', 'No viewport tag: phones show a tiny page', here); else if (/user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0*)?\s*(,|$)/i.test(vp)) add('problem', 'Zoom is switched off', here);
  if (!tags(plain, 'main').length && !/role=["']?main/i.test(plain)) add('look', 'No main element', here);
  const canon = tags(html, 'link').find(t => /canonical/i.test(attr(t, 'rel') || ''));
  if (canon) { const c = attr(canon, 'href') || ''; if (!/^https?:/.test(c)) add('problem', 'Canonical is not a full address', here); else { if (new URL(c).origin !== root.origin && !local) add('look', 'Canonical points to another site', `${here} to ${c}`); if (new URL(c).origin === root.origin) asset(c, here); } }
  else if (!noindex) add('look', 'No canonical address', here);
  for (const k of ['og:title', 'og:image']) if (!noindex && !meta(html, k)) add('look', `No ${k}: shared links look bare`, here);
  const og = meta(html, 'og:image'); if (og) { if (!/^https?:/.test(og)) add('problem', 'og:image is not a full address', here); else asset(og, here); }
  for (const t of tags(plain, 'img')) {
    const src = attr(t, 'src') || attr(t, 'srcset')?.trim().split(/[\s,]/)[0]; const name = (src || 'no src').slice(0, 60);
    if (attr(t, 'alt') === null) add('problem', 'Picture without alt', `${here}: ${name}`);
    if (src && !src.startsWith('data:') && attr(t, 'width') === null && attr(t, 'height') === null && !/aspect-ratio|height/.test(attr(t, 'style') || '')) add('look', 'Picture without width and height in the HTML', `${here}: ${name}`);
    if (src) link(src, from, here, true);
  }
  for (const t of tags(html, 'script')) if (attr(t, 'src')) link(attr(t, 'src'), from, here, true);
  for (const t of tags(html, 'link')) if (/stylesheet|icon|preload|manifest/i.test(attr(t, 'rel') || '')) link(attr(t, 'href'), from, here, true);
  for (const t of [...tags(plain, 'source'), ...tags(plain, 'video')]) for (const k of ['src', 'poster']) if (attr(t, k)) link(attr(t, k), from, here, true);
  for (const t of tags(plain, 'a')) { const h = attr(t, 'href'); if (h === '' || h === '#') add('look', 'Link that goes nowhere', here); if (h) link(h, from, here, false); }
  for (const m of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) try { JSON.parse(m[1]); } catch { add('problem', 'Structured data cannot be read (broken JSON)', here); }
  const words = decode(plain.replace(/<[^>]+>/g, ' '));
  for (const [re, what] of [[/lorem ipsum/i, 'Filler text'], [/\bundefined\b|\[object Object\]|\bNaN\b/, 'Code words shown to visitors'], [/\bTODO\b|\bFIXME\b|\bTBC\b|\bXXX\b/, 'Unfinished note'], [/\{\{.+?\}\}/, 'Unfilled template']]) { const m = words.match(re); if (m) add('problem', what, `${here}: "${words.slice(Math.max(0, m.index - 20), m.index + 30).trim().replace(/\s+/g, ' ')}"`); }
  if (!local && /https?:\/\/(localhost|127\.0\.0\.1)/.test(html)) add('problem', 'Address of a developer computer in the page', here);
  if (Buffer.byteLength(raw) > 1e6) add('look', 'HTML larger than 1 MB', here);
}
function link(href, from, here, isAsset) {
  if (/^(data|blob|mailto|tel|sms|javascript|whatsapp|geo):/i.test(href)) return;
  let u; try { u = new URL(href, from); } catch { return add('problem', 'Address cannot be read', `${here}: ${href.slice(0, 60)}`); }
  if (root.protocol === 'https:' && u.protocol === 'http:' && isAsset) add('problem', 'File loaded without HTTPS', `${here}: ${u.href}`);
  if (u.origin !== root.origin) { outside.add(u.origin); return; }
  const clean = u.href.split('#')[0];
  if (!isAsset && u.hash.length > 1) idLinks.push([clean, decodeURIComponent(u.hash.slice(1)), here]);
  if (isAsset || !clean.startsWith(base) || /\.(pdf|zip|jpe?g|png|webp|avif|svg|mp4|webm|mp3|csv|xml|txt)$/i.test(u.pathname)) return asset(clean, here);
  if (!seen.has(clean)) { seen.add(clean); if (seen.size <= max) queue.push(clean); }
}
const asset = (u, here) => assets.has(u) || assets.set(u, here);

while (queue.length) await each(queue.splice(0), 5, page);
if (seen.size > max) add('look', `Only the first ${max} pages were read (use --max)`, `${seen.size}+ found`);
await each(assets, 6, async ([u, here]) => { const r = await get(u); if (r.status >= 400 || !r.status) add('problem', `Missing file or link (${r.status || r.error})`, `${short(u)} on ${here}`); });
for (const [u, id, here] of idLinks) { const p = pages.get(u); if (p && !p.ids.has(id) && id !== 'top') add('look', 'Link to a part of the page that is not in the HTML', `${here}: #${id}`); }
for (const [t, list] of titles) if (list.length > 1) add('problem', 'Same title on several pages', `"${t.slice(0, 50)}": ${list.slice(0, 4).join(' ')}`);
for (const [, list] of descriptions) if (list.length > 1) add('look', 'Same description on several pages', list.slice(0, 4).join(' '));

const fake = await get(base + 'no-such-page-' + Math.random().toString(36).slice(2));
if (fake.status !== 404 && fake.status !== 410) add('problem', `A made-up address answers ${fake.status}, not 404`, short(fake.url));
const robots = await get(root.origin + '/robots.txt');
let maps = [];
if (robots.status === 200 && !/html/.test(robots.type)) {
  const all = robots.text.split(/user-agent:/i).filter(b => /^\s*\*/.test(b)).some(b => /^\s*disallow:\s*\/\s*$/im.test(b));
  if (all && !testCopy) add('problem', 'robots.txt blocks the whole site', '/robots.txt');
  maps = [...robots.text.matchAll(/^\s*sitemap:\s*(\S+)/gim)].map(m => m[1]);
} else add('look', 'No robots.txt', '/robots.txt');
const map = await get(maps[0] || base + 'sitemap.xml');
if (map.status === 200 && /<(urlset|sitemapindex)/.test(map.text)) {
  const locs = [...map.text.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(m => decode(m[1]));
  if (/<urlset/.test(map.text)) { await each(locs.slice(0, max), 5, async u => { let o; try { o = new URL(u); } catch { return add('problem', 'Sitemap address cannot be read', u); } if (o.origin !== root.origin) return add('problem', 'Sitemap lists another site', u); const r = await get(u); if (r.status !== 200 || r.redirected) add('problem', 'Sitemap lists an address that is gone or moved', `${short(u)} (${r.status})`); if (pages.get(u)?.noindex) add('problem', 'Sitemap lists a page hidden from search', short(u)); });
    if (seen.size <= max) for (const [u, p] of pages) if (!p.noindex && !locs.includes(u)) add('look', 'Page not in the sitemap', short(u)); }
} else add('look', 'No sitemap found', maps[0] || short(base + 'sitemap.xml'));

const h = (await get(root.href)).headers;
if (!local) {
  const plainHttp = await get('http://' + root.host + root.pathname, { redirect: 'manual' });
  if (root.protocol === 'https:' && plainHttp.status === 200) add('problem', 'The http:// address does not move to https://', root.host);
  if (!h.get('strict-transport-security')) add('look', 'Header missing: Strict-Transport-Security', '/');
}
if (!h.get('content-security-policy')) add('look', 'Header missing: Content-Security-Policy', '/');
if (!/nosniff/i.test(h.get('x-content-type-options') || '')) add('look', 'Header missing: X-Content-Type-Options', '/');
if (!/frame-ancestors/.test(h.get('content-security-policy') || '') && !h.get('x-frame-options')) add('look', 'Other sites can show this one in a frame', '/');
if (h.get('x-powered-by')) add('look', 'Header tells what the server runs (X-Powered-By)', h.get('x-powered-by'));
for (const [f, re] of [['.env', /^[A-Z_][A-Z0-9_]*\s*=/m], ['.git/HEAD', /^ref:/], ['.git/config', /\[core\]/], ['wp-config.php.bak', /DB_/], ['backup.sql', /CREATE|INSERT/i]]) { const r = await get(base + f); if (r.status === 200 && re.test(r.text)) add('problem', 'PRIVATE FILE CAN BE READ BY ANYONE', '/' + f); }

const print = (m, head) => { if (!m.size) return; console.log(`\n${head}`); for (const [what, where] of m) { const w = [...where]; console.log(`  ${what}${w.length > 1 ? ` (${w.length})` : ''}`); for (const x of w.slice(0, 5)) console.log(`      ${x}`); if (w.length > 5) console.log(`      and ${w.length - 5} more`); } };
console.log(`${root.href}  ${pages.size} pages, ${assets.size} files`);
print(found.problem, 'PROBLEMS'); print(found.look, 'LOOK AT THESE');
if (outside.size) console.log(`\nOther sites named here (not checked): ${[...outside].slice(0, 12).join(' ')}`);
console.log(`\n${found.problem.size ? found.problem.size + ' kinds of problem.' : 'No problems found.'} This does not test forms, payments, sign-in, looks, speed or use by keyboard.`);
process.exit(found.problem.size ? 1 : 0);
