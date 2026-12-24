// Reads the record straight from the repository's Markdown and CSV files, so
// the site never holds its own copy of a claim. A malformed entry stops the
// build with a message naming the file, which leaves the live site unchanged.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, posix, resolve } from 'node:path';
import { marked } from 'marked';

export const REPO = 'https://github.com/PeteLevineA/AIForHumans';
export const SITE_NAME = 'What AI Has Done for Us';

// `astro build` always runs from site/, one level below the repository root.
const ROOT = resolve(process.cwd(), '..');
const ENTRIES = join(ROOT, 'entries');

const FIELD_NAMES = { 'weather-and-disasters': 'Weather and disasters', 'poverty-relief': 'Poverty relief' };
export const fieldName = (f) => FIELD_NAMES[f] ?? f[0].toUpperCase() + f.slice(1).replaceAll('-', ' ');

const read = (path) => readFileSync(join(ROOT, path), 'utf8');
const escape = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/* Markdown */

/** Take a URL out of running text without its trailing punctuation. DOIs can contain brackets. */
function trimUrl(url) {
  for (;;) {
    const last = url.at(-1);
    const unbalanced = last === ')' && url.split('(').length < url.split(')').length;
    if (!/[.,;:]/.test(last) && !unbalanced) return url;
    url = url.slice(0, -1);
  }
}

/** Point relative links at the matching page here, or at the file on GitHub. */
function resolveLink(href, dir) {
  if (/^(https?:|mailto:|#)/.test(href)) return href;
  const [path, hash] = href.split('#');
  const target = posix.normalize(posix.join(dir, path));
  const entry = target.match(/^entries\/([^/]+\/[^/]+)\/README\.md$/);
  if (entry) return `/entries/${entry[1]}/`;
  return `${REPO}/blob/main/${target}${hash ? `#${hash}` : ''}`;
}

export function html(markdown, { dir = '', cite } = {}) {
  const renderer = new marked.Renderer();
  renderer.link = function ({ href, tokens }) {
    const url = resolveLink(href, dir);
    const external = /^https?:/.test(url);
    return `<a href="${escape(url)}"${external ? ' target="_blank" rel="noopener"' : ''}>${this.parser.parseInline(tokens)}</a>`;
  };
  const out = marked.parse(markdown.replace(/<!--[\s\S]*?-->/g, ''), { renderer });
  if (!cite) return out;
  return out
    .replace(/\s?\[(\d+)\]/g, (_, n) => `<a class="cite" href="#${cite}-source-${n}" aria-label="Source ${n}">${n}</a>`)
    .replace(/<em>Unconfirmed/g, '<em class="unconfirmed">Unconfirmed');
}

/** Split on headings of one level: [{ heading, body }]. */
function split(markdown, level) {
  const mark = '#'.repeat(level) + ' ';
  const parts = [];
  for (const line of markdown.split('\n')) {
    if (line.startsWith(mark)) parts.push({ heading: line.slice(mark.length).trim(), body: '' });
    else if (parts.length) parts.at(-1).body += line + '\n';
  }
  return parts;
}

/** The section of a file under one heading, or null if someone has renamed it. */
export function section(path, level, heading) {
  const found = split(read(path), level).find((s) => s.heading === heading);
  return found ? html(found.body, { dir: posix.dirname(path) }) : null;
}

export function evidenceLevels() {
  const text = read('CONTRIBUTING.md');
  return Object.fromEntries(
    ['strong', 'moderate', 'early'].map((level) => [level, text.match(new RegExp(`^- \\*\\*${level}\\*\\*: (.+)$`, 'm'))?.[1] ?? '']),
  );
}

/* CSV files and charts */

function parseCsv(text) {
  const rows = [];
  let row = [], cell = '', quoted = false;
  const chars = text.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    if (quoted) {
      if (c === '"' && chars[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { rows.push([...row, cell]); row = []; cell = ''; }
    else cell += c;
  }
  if (cell || row.length) rows.push([...row, cell]);
  const [head, ...body] = rows.filter((r) => r.some((v) => v.trim()));
  return body.map((r) => Object.fromEntries(head.map((name, i) => [name, r[i] ?? ''])));
}

export function number(value) {
  if (value >= 1e6) return `${(value / 1e6).toLocaleString('en-US', { maximumSignificantDigits: 4 })} million`;
  return value.toLocaleString('en-US', { maximumFractionDigits: 10 });
}

/** Notes in the CSV files often write 71825 to avoid quoting. Show it as 71,825. */
const withCommas = (note) => note.replace(/(?<![\d.,])\d{5,}(?![\d,])/g, (n) => Number(n).toLocaleString('en-US'));

function chart(path, slug, name) {
  const raw = parseCsv(read(path));
  if (raw.length < 2) throw new Error(`${path}: a chart needs at least two rows`);
  const unit = raw[0].unit;
  const suffix = /^percent\b/.test(unit) ? '%' : '';
  const rows = raw.map((r) => {
    const value = Number(r.value);
    if (!r.value.trim() || !Number.isFinite(value) || value < 0) throw new Error(`${path}: "${r.value}" is not a number of zero or more`);
    return { group: r.group, value, label: number(value) + suffix, note: withCommas(r.note), sources: r.source.split(/\s+/).filter(Boolean) };
  });
  const max = Math.max(...rows.map((r) => r.value)) || 1;
  rows.forEach((r) => (r.share = r.value / max));

  const overTime = rows.every((r) => /^\d{4}$/.test(r.group));
  if (overTime) rows.sort((a, b) => a.group - b.group);

  // "Sweden, with AI" and "Sweden, without AI" read better under one "Sweden".
  const pairs = new Map();
  for (const r of rows) {
    const comma = r.group.lastIndexOf(', ');
    const key = comma > 0 ? r.group.slice(0, comma) : null;
    pairs.set(key, [...(pairs.get(key) ?? []), { ...r, short: comma > 0 ? r.group.slice(comma + 2) : r.group }]);
  }
  const paired = !overTime && !pairs.has(null) && [...pairs.values()].every((p) => p.length > 1);
  const groups = paired
    ? [...pairs].map(([title, items]) => ({ title, items }))
    : [{ title: null, items: rows.map((r) => ({ ...r, short: r.group })) }];

  const hint = raw[0].measure.match(/\s*\(([^()]*(?:lower|higher)[^()]*)\)\s*$/);
  return {
    measure: hint ? raw[0].measure.slice(0, hint.index) : raw[0].measure,
    hint: hint?.[1] ?? null,
    unit: unit[0].toUpperCase() + unit.slice(1),
    unitText: suffix ? unit.replace(/^percent\s?/, '') : unit,
    overTime, rows, groups, max,
    csv: `/entries/${slug}/${name}`,
    svg: `/entries/${slug}/${name.replace(/\.csv$/, '.svg')}`,
    name,
  };
}

/* Entries */

function parseSource(line, slug) {
  const [, n, text] = line.match(/^(\d+)\.\s+(.*)$/);
  const urls = [...text.matchAll(/https?:\/\/\S+/g)].map((m) => trimUrl(m[0]));
  const before = text.split(/https?:\/\//)[0];
  const title = before.match(/"(.+?)"/)?.[1].replace(/[,.]$/, '');
  const by = (title ? before.slice(0, before.indexOf('"')) : before).replace(/\*/g, '').trim().replace(/[.,]$/, '');
  // The citation in full, with each address turned into a link.
  let rest = text, full = '';
  for (const url of urls) {
    const at = rest.indexOf(url);
    full += rest.slice(0, at) + `[${new URL(url).host.replace(/^www\./, '')}](<${url}>)`;
    rest = rest.slice(at + url.length);
  }
  full += rest;
  const tail = rest.trim();
  const type = tail.match(/^,?[^()]*\(([^()]+)\)/)?.[1] ?? null;
  return {
    n: Number(n), by, title, urls, type,
    host: urls[0] ? new URL(urls[0]).host.replace(/^www\./, '') : null,
    html: html(full, { cite: slug }).replace(/^<p>|<\/p>\s*$/g, ''),
  };
}

function parseEntry(field, name) {
  const path = `entries/${field}/${name}/README.md`;
  const slug = `${field}/${name}`;
  const dir = dirname(path);
  const text = read(path).replace(/\r\n/g, '\n');
  const front = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!front) throw new Error(`${path}: the details at the top are missing`);
  const meta = Object.fromEntries(front[1].split('\n').filter((l) => l.includes(':')).map((l) => {
    const at = l.indexOf(':');
    return [l.slice(0, at).trim(), l.slice(at + 1).trim().replace(/^(["'])(.*)\1$/, '$2')];
  }));
  for (const key of ['title', 'kind', 'effect', 'date', 'evidence', 'last_checked']) {
    if (!meta[key]) throw new Error(`${path}: ${key} is missing`);
  }
  if (!['achievement', 'detriment'].includes(meta.kind)) throw new Error(`${path}: kind must be achievement or detriment`);

  const sections = split(text.slice(front[0].length).replace(/<!--[\s\S]*?-->/g, ''), 2);
  const find = (test) => sections.find((s) => test(s.heading));
  const needed = (heading) => find((h) => h === heading) ?? (() => { throw new Error(`${path}: the "${heading}" section is missing`); })();

  const sources = needed('Sources').body.split('\n').filter((l) => /^\d+\.\s/.test(l)).map((l) => parseSource(l, name));
  if (!sources.length) throw new Error(`${path}: no numbered sources found`);
  const render = (md) => html(md, { dir, cite: name });

  const claims = split(needed('Evidence').body, 3).map(({ heading, body }, i) => {
    const sourceLine = body.split('\n').find((l) => /^Sources?:/.test(l)) ?? '';
    const csv = sourceLine.match(/\]\(([^)]+\.csv)\)/)?.[1] ?? null;
    if (csv && !existsSync(join(ROOT, dir, csv))) throw new Error(`${path}: ${csv} is linked but doesn't exist`);
    const cited = sourceLine.replace(/\s*Data:.*$/, '');
    const numbers = [...new Set([...cited.matchAll(/\[(\d+)\]/g)].map((m) => Number(m[1])))];
    const missing = numbers.find((n) => !sources.some((s) => s.n === n));
    if (missing) throw new Error(`${path}: "${heading}" cites source ${missing}, which isn't in the list`);
    return {
      id: `${name}-claim-${i + 1}`,
      heading,
      html: render(body.replace(/^!\[.*$/gm, '').replace(sourceLine, '')),
      sourceNote: render(cited),
      sources: numbers.map((n) => sources.find((s) => s.n === n)),
      single: /\bonly\b/.test(cited),
      disagree: /disagree/.test(cited),
      chart: csv ? chart(`${dir}/${csv}`, slug, csv) : null,
    };
  });

  const happened = needed('What happened');
  const who = find((h) => /^Who /.test(h));
  const charts = claims.filter((c) => c.chart).map((c) => c.chart);
  if (meta.lead_chart && !charts.some((c) => c.name === meta.lead_chart)) throw new Error(`${path}: lead_chart names ${meta.lead_chart}, which no claim links to`);
  return {
    ...meta,
    field, name, slug,
    url: `/entries/${slug}/`,
    github: `${REPO}/blob/main/${path}`,
    folder: `${REPO}/tree/main/entries/${slug}`,
    harm: meta.kind === 'detriment',
    disputed: /\bdisputed\b/i.test(meta.title) || /\*\*[^*]*\bdisputed\b[^*]*\*\*/i.test(happened.body),
    happened: render(happened.body),
    who: who && { heading: who.heading, html: render(who.body) },
    claims, charts, sources,
    caveats: render(needed('Caveats').body),
  };
}

let cache;
export function entries() {
  if (cache && !import.meta.env?.DEV) return cache;
  const found = [];
  for (const field of readdirSync(ENTRIES, { withFileTypes: true })) {
    if (!field.isDirectory() || field.name === 'TEMPLATE') continue;
    for (const entry of readdirSync(join(ENTRIES, field.name), { withFileTypes: true })) {
      if (entry.isDirectory()) found.push(parseEntry(field.name, entry.name));
    }
  }
  cache = found.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
  return cache;
}

/** The CSV and SVG files to publish beside each entry. */
export function dataFiles() {
  return entries().flatMap((e) =>
    readdirSync(join(ENTRIES, e.slug)).filter((f) => /\.(csv|svg)$/.test(f))
      .map((file) => ({ field: e.field, slug: e.name, file, body: read(`entries/${e.slug}/${file}`) })));
}

/**
 * The chart that stands for an entry in the list and in its preview image: the
 * first one, or the one the entry names as `lead_chart`. It is never swapped for
 * a shorter one, because a later chart can be about a different place or study.
 */
export const leadChart = (entry) => entry.charts.find((c) => c.name === entry.lead_chart) ?? entry.charts[0];
export const LEAD_ROWS = 5; // The most rows that fit in the list and the image.

/** The order of the home page's chart of every number: by field, then date. */
export const skylineOrder = (all) => [...all].sort((a, b) => a.field.localeCompare(b.field) || a.harm - b.harm || a.date.localeCompare(b.date));

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export function date(value) {
  const [y, m, d] = value.split('-');
  return [d && Number(d), m && MONTHS[m - 1], y].filter(Boolean).join(' ');
}

export const capital = (s) => s[0].toUpperCase() + s.slice(1);
