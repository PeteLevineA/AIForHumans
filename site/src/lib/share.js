// Draws the preview images that X, Bluesky and others show for a link. They are
// PNG files because those apps can't be relied on to show SVG, and they are
// drawn from the entries at build time, so a new entry gets its own.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { capital, entries, fieldName, LEAD_ROWS, leadChart, skylineOrder, SITE_NAME } from './record.js';

export const SIZE = { width: 1200, height: 630 };
const INK = '#15120f';
const PAPER = '#ffffff';

// The colors are read from the stylesheet, so the images always match the site.
const css = readFileSync(join(process.cwd(), 'src/styles/global.css'), 'utf8');
const HARM = css.match(/--harm: (#\w+)/)[1];
const FALLBACK = css.match(/--ground: (#\w+)/)[1];
const color = (entry) => (entry.harm ? HARM : css.match(new RegExp(`\\[data-field='${entry.field}'\\] \\{ --ground: (#\\w+)`))?.[1] ?? FALLBACK);

const fonts = [600, 800].map((weight) => ({
  name: 'Mona Sans', weight, style: 'normal',
  data: readFileSync(join(process.cwd(), `node_modules/@fontsource/mona-sans/files/mona-sans-latin-${weight}-normal.woff`)),
}));

/** A box in the form Satori expects. Everything is a flexbox. */
const box = (style, ...children) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children: children.flat().filter((c) => c != null && c !== false) } });

async function png(tree) {
  const svg = await satori(tree, { ...SIZE, fonts });
  return sharp(Buffer.from(svg)).png({ palette: true, colors: 128 }).toBuffer();
}

const page = (background, ...children) =>
  box({ boxSizing: 'border-box', width: '100%', height: '100%', flexDirection: 'column', justifyContent: 'space-between', background, color: INK, padding: '52px 60px', fontFamily: 'Mona Sans', fontWeight: 600 }, ...children);

const pill = (text, background, solid) =>
  box({ border: `3px solid ${INK}`, borderRadius: 99, padding: '6px 16px', fontSize: 23, whiteSpace: 'nowrap', ...(solid && { background: INK, color: background }) }, text);

export function entryImage(entry) {
  const ground = color(entry);
  const chart = leadChart(entry);
  const full = chart?.rows.length >= LEAD_ROWS; // Tighter spacing keeps the longest charts clear of the labels.
  const length = entry.title.length;
  const size = length > 95 ? 50 : length > 75 ? 56 : 62;
  return png(page(ground,
    box({ gap: 48, justifyContent: 'space-between' },
      // One box per word, so a line never breaks inside "X-ray".
      box({ width: chart ? 620 : 1000, flexWrap: 'wrap', alignContent: 'flex-start', columnGap: '0.23em', fontSize: size, lineHeight: 1.06, fontWeight: 800, letterSpacing: '-0.025em' },
        entry.title.split(/\s+/).map((word) => box({ whiteSpace: 'nowrap' }, word))),
      chart && box({ width: 410, flexDirection: 'column', gap: full ? 8 : 13, paddingTop: full ? 0 : 8 },
        box({ fontSize: 24, lineHeight: 1.2, fontWeight: 800 }, chart.measure),
        chart.rows.slice(0, LEAD_ROWS).map((r) => box({ flexDirection: 'column', gap: 4 },
          box({ fontSize: 20, lineHeight: 1.2 }, r.group),
          box({ alignItems: 'center', gap: 12 },
            box({ width: Math.max(r.share * 270, 3), height: full ? 20 : 26, background: INK, borderRadius: '0 5px 5px 0' }),
            box({ fontSize: 26, fontWeight: 800 }, r.label)))),
        box({ fontSize: 20 }, [chart.unit, chart.hint, chart.rows.length > LEAD_ROWS && `first ${LEAD_ROWS} of ${chart.rows.length} shown`].filter(Boolean).join(', ')))),
    box({ justifyContent: 'space-between', alignItems: 'center' },
      box({ gap: 10 }, pill(entry.harm ? 'Harmed' : 'Helped', ground, true), pill(fieldName(entry.field)), pill(`${capital(entry.evidence)} evidence`), entry.disputed && pill('Disputed')),
      box({ fontSize: 23, fontWeight: 800, whiteSpace: 'nowrap' }, SITE_NAME))));
}

export function siteImage() {
  const pins = (entry, height) => box({ height, gap: 2, alignItems: entry.harm ? 'flex-start' : 'flex-end' },
    entry.charts.flatMap((c) => c.rows).map((r) => box({ width: 4.2, height: Math.max(r.share, 0.02) * height, background: color(entry) })));
  const up = 150, down = 74;
  return png(page(PAPER,
    box({ flexDirection: 'column', fontSize: 142, lineHeight: 0.95, fontWeight: 800, letterSpacing: '-0.045em' }, box({}, 'What AI Has'), box({}, 'Done for Us')),
    box({ position: 'relative', height: up + down, justifyContent: 'space-between' },
      skylineOrder(entries()).map((e) => box({ marginTop: e.harm ? up : 0 }, pins(e, e.harm ? down : up))),
      box({ position: 'absolute', left: 0, right: 0, top: up - 1, height: 3, background: INK }))));
}

/** The square icon that phones use for a saved page. */
export const icon = () => sharp(readFileSync(join(process.cwd(), 'public/favicon.svg')), { density: 600 }).resize(180, 180).flatten({ background: INK }).png().toBuffer();
