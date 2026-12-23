// Checks the built site in dist/: links, language pairs, alt text and claims we must not make.
// Run after `npm run build`. Exits non-zero if anything fails.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const draft = process.env.PUBLIC_DRAFT !== 'false';
const problems = [];

const files = readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html'));
const pages = new Map(
  files.map((f) => ['/' + f.replace(/index\.html$/, ''), readFileSync(join(dist, f), 'utf8')]),
);
const attrs = (html, re) => [...html.matchAll(re)].map((m) => m[1]);
const exists = (path) => {
  const file = join(dist, decodeURI(path));
  return existsSync(file) && (statSync(file).isFile() || existsSync(join(file, 'index.html')));
};
const alternates = (html) =>
  Object.fromEntries(
    [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], new URL(m[2]).pathname]),
  );

for (const [path, html] of pages) {
  const fail = (message) => problems.push(`${path}: ${message}`);

  for (const link of attrs(html, /\s(?:href|src)="(\/[^"#?]*)/g)) if (!exists(link)) fail(`broken link ${link}`);
  for (const tag of html.match(/<img\b[^>]*>/g) ?? []) if (!/\salt(=|\s|>)/.test(tag)) fail(`image without alt: ${tag.slice(0, 90)}`);
  if ((html.match(/<h1\b/g) ?? []).length !== 1 && path !== '/404.html') fail('needs exactly one h1');

  // Project Genesis has no US entity: no page may suggest that gifts are deductible.
  const text = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  for (const m of text.matchAll(/(.{0,90})(tax-deductible|deducibles? de impuestos)/gi)) {
    if (!/\b(not|no|is my gift|mi donación es)\b/i.test(m[1])) fail(`possible deductibility claim: "${m[0].trim()}"`);
  }

  if (path === '/404.html') continue;
  const alt = alternates(html);
  if (!alt.en || !alt.es || !alt['x-default']) fail('missing hreflang links');
  else if (!Object.values(alt).includes(path)) fail('hreflang does not include the page itself');
  else
    for (const other of [alt.en, alt.es]) {
      if (!pages.has(other)) fail(`hreflang target ${other} does not exist`);
      else if (alternates(pages.get(other)).en !== alt.en) fail(`hreflang not returned by ${other}`);
    }

  const noindex = /name="robots" content="noindex"/.test(html);
  if (draft && !noindex) fail('draft page can be indexed');
  if (!draft && noindex && !/(thank-you|gracias)\/$/.test(path)) fail('public page is marked noindex');
  if (!draft && /class="(pending|missing)/.test(html)) fail('draft note on a public page');
}

for (const line of readFileSync(join(dist, '_redirects'), 'utf8').split('\n')) {
  if (!line.startsWith('/')) continue;
  const [, to] = line.split(/\s+/);
  if (!exists(to)) problems.push(`_redirects: target ${to} does not exist`);
}

console.log(`${pages.size} pages checked (${draft ? 'draft' : 'public'} build)`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
