// Pages open as sheets that grow out of whatever was clicked, and going back
// plays the same timeline in reverse. Every page is also a normal page with its
// own address, so links, refreshes and browsers without JavaScript all work.
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';

gsap.registerPlugin(Flip);
window.appReady = true;

const still = matchMedia('(prefers-reduced-motion: reduce)');
const root = document.documentElement;
const base = document.getElementById('base');

/* Each view: reveal on scroll, charts, filters */

const seen = new IntersectionObserver((items) => {
  for (const { isIntersecting, target } of items) {
    if (!isIntersecting) continue;
    seen.unobserve(target);
    target.classList.add('in');
    if (target.matches('[data-chart]')) countUp(target);
  }
}, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });

function countUp(chart) {
  setTimeout(() => chart.classList.add('done'), 2000);
  if (still.matches) return;
  chart.querySelectorAll('[data-count]').forEach((el, i) => {
    const final = el.textContent;
    const [, digits, rest] = final.match(/^([\d.,]+)(.*)$/) ?? [];
    if (!digits) return;
    const target = Number(digits.replaceAll(',', ''));
    const places = digits.split('.')[1]?.length ?? 0;
    const state = { v: 0 };
    gsap.to(state, {
      v: target, duration: 1.1, delay: (i % 4) * 0.09, ease: 'expo.out',
      onUpdate: () => { el.textContent = state.v.toLocaleString('en-US', { minimumFractionDigits: places, maximumFractionDigits: places }) + rest; },
      onComplete: () => { el.textContent = final; },
    });
  });
}

function setUp(view) {
  view.querySelectorAll('[data-chart], .reveal').forEach((el) => seen.observe(el));

  // Hovering over a year in the list marks its point on the line.
  view.querySelectorAll('.row[data-year]').forEach((row) => {
    const point = row.closest('.chart').querySelector(`.point[data-year="${row.dataset.year}"]`);
    row.addEventListener('pointerenter', () => point?.classList.add('on'));
    row.addEventListener('pointerleave', () => point?.classList.remove('on'));
  });

  const title = view.querySelector('.title');
  if (title) setUpTitle(title);
  const skyline = view.querySelector('.skyline');
  if (skyline) setUpSkyline(skyline, view.querySelector('[data-readout]'));
  const filters = view.querySelector('[data-filters]');
  if (filters) setUpFilters(filters, view);
  const find = view.querySelector('[data-find]');
  if (find) setUpFind(find, view);
}

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

/** Letters widen near the pointer, using the typeface's width axis. */
function setUpTitle(title) {
  if (still.matches) return;
  const letters = [...title.querySelectorAll('.ch')];
  gsap.from(letters, { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.022 });
  gsap.fromTo(letters, { '--wd': 75 }, { '--wd': 92, duration: 1.4, ease: 'expo.inOut', stagger: 0.022 });
  if (!matchMedia('(hover: hover)').matches) return;
  title.addEventListener('pointermove', (e) => {
    // Read every position before writing any width, so the page is laid out once.
    const spots = letters.map((l) => l.getBoundingClientRect());
    letters.forEach((l, i) => {
      const { left, width, top, height } = spots[i];
      const away = Math.hypot(e.clientX - left - width / 2, (e.clientY - top - height / 2) * 0.8);
      const near = Math.max(0, 1 - away / (innerWidth * 0.2));
      gsap.to(l, { '--wd': 84 + near * 34, duration: 0.6, ease: 'power3.out', overwrite: 'auto' });
    });
  });
  title.addEventListener('pointerleave', () => gsap.to(letters, { '--wd': 92, duration: 1, ease: 'elastic.out(1, .6)', overwrite: 'auto' }));
}

/** The chart of every number. Bars near the pointer widen, but their heights never change. */
function setUpSkyline(skyline, readout) {
  const pins = [...skyline.querySelectorAll('.pin')];
  const live = readout.querySelector('.readout-live');
  if (!still.matches) gsap.from(pins, { scaleY: 0, duration: 1.2, ease: 'expo.out', stagger: { amount: 0.9 }, delay: 0.35, clearProps: 'transform' });

  let on = null;
  const show = (pin) => {
    if (pin === on) return;
    on?.classList.remove('on');
    on = pin;
    readout.classList.toggle('reading', !!pin);
    if (!pin) return;
    pin.classList.add('on');
    const { measure, group, value, unit } = pin.dataset;
    const strong = document.createElement('b');
    strong.textContent = `${value} ${unit}`.trim();
    live.replaceChildren(strong, ` ${group}. ${measure}.`, document.createElement('br'), pin.closest('.tower').dataset.title);
  };
  // A bar widens by growing its share of the row, and so must the chart and the entry around it.
  const near = pins.map(() => 0);
  const parents = [...skyline.querySelectorAll('.tower, .block')].map((el) => ({
    el, rest: Number(el.style.flexGrow), inside: pins.flatMap((p, i) => (el.contains(p) ? i : [])),
  }));
  const widen = () => {
    pins.forEach((p, i) => { p.style.flexGrow = 1 + near[i] * 3; });
    for (const { el, rest, inside } of parents) el.style.flexGrow = rest + inside.reduce((sum, i) => sum + near[i] * 3, 0);
  };
  const spread = (x) => {
    const to = centres.map((c) => (x === null ? 0 : Math.max(0, 1 - Math.abs(c - x) / (skyline.clientWidth * 0.06)) ** 2));
    gsap.to(near, { ...to, duration: 0.35, ease: 'power2.out', overwrite: true, onUpdate: widen });
  };
  // Resting positions, measured before anything widens, so the lens doesn't chase itself.
  let centres = [];
  const measure = () => { centres = pins.map((p) => { const r = p.getBoundingClientRect(); return r.left + r.width / 2; }); };

  skyline.addEventListener('pointerenter', measure);
  skyline.addEventListener('pointermove', (e) => {
    if (!centres.length) measure();
    const inTower = [...(e.target.closest('.tower')?.querySelectorAll('.pin') ?? [])].map((pin) => {
      const { left, width } = pin.getBoundingClientRect();
      return { pin, away: Math.abs(left + width / 2 - e.clientX) };
    });
    if (inTower.length) show(inTower.reduce((a, b) => (b.away < a.away ? b : a)).pin);
    if (!still.matches && e.pointerType === 'mouse') spread(e.clientX);
  });
  skyline.addEventListener('pointerleave', () => { show(null); if (!still.matches) spread(null); });
  skyline.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) show(e.target.querySelector('.pin')); });
  skyline.addEventListener('focusout', () => show(null));
}

function setUpFilters(form, view) {
  const bands = [...view.querySelectorAll('[data-bands] > .band')];
  const status = view.querySelector('[data-status]');
  const apply = () => {
    const { kind = '', field, evidence, q } = Object.fromEntries(new FormData(form));
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const keep = bands.map((b) => (!kind || b.dataset.kind === kind) && (!field || b.dataset.field === field)
      && (!evidence || b.dataset.evidence === evidence) && words.every((w) => b.dataset.search.includes(w)));
    const change = () => bands.forEach((b, i) => { b.hidden = !keep[i]; });
    if (still.matches) change();
    else {
      Flip.killFlipsOf(bands, true);
      const before = Flip.getState(bands);
      change();
      Flip.from(before, {
        duration: 0.7, ease: 'expo.out',
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, yPercent: 30 }, { opacity: 1, yPercent: 0, duration: 0.6, ease: 'expo.out', stagger: 0.03, clearProps: 'all' }),
      });
    }
    const count = keep.filter(Boolean).length;
    status.textContent = count === bands.length ? '' : count ? `${plural(count, 'case')} shown.` : 'No cases match. Try a shorter search or fewer filters.';
  };
  form.addEventListener('input', apply);
  form.addEventListener('submit', (e) => e.preventDefault());
  // A browser can restore old choices on reload without firing an event.
  if (form.elements.q.value || form.elements.field.value || form.elements.evidence.value || form.querySelector('[name=kind]:checked')?.value) apply();
}

function setUpFind(input, view) {
  const status = view.querySelector('[data-status]');
  const groups = [...view.querySelectorAll('[data-group]')].map((el) => ({
    el, title: el.querySelector('h2').textContent.toLowerCase(),
    items: [...el.querySelectorAll('[data-find-item]')].map((item) => ({ item, text: item.textContent.toLowerCase() })),
  }));
  input.addEventListener('input', () => {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const { el, title, items } of groups) {
      let any = false;
      for (const { item, text } of items) {
        const match = words.every((w) => text.includes(w) || title.includes(w));
        item.hidden = !match;
        if (match) { any = true; shown++; }
      }
      el.hidden = !any;
    }
    status.textContent = !words.length ? '' : shown ? `${plural(shown, 'result')}.` : 'Nothing matches. Try a shorter search.';
  });
}

/* Opening and closing pages */

const clean = (url) => new URL(url, location.href).pathname;
const pages = new Map();

/** Fetch a page once and return a fresh copy of its view each time. */
async function load(path) {
  if (!pages.has(path)) {
    pages.set(path, fetch(path).then(async (r) => {
      if (!r.ok) throw new Error(`${path}: ${r.status}`);
      return new DOMParser().parseFromString(await r.text(), 'text/html');
    }));
    pages.get(path).catch(() => pages.delete(path));
  }
  const page = await pages.get(path);
  return { view: document.importNode(page.querySelector('.view'), true), title: page.title };
}

// The bottom layer is the document itself. Every page opened over it is a sheet.
if (!history.state) history.replaceState({ i: 0 }, '');
const layers = [{ path: clean(location.href), title: document.title, el: base, i: history.state.i }];
const top = () => layers.at(-1);
let turn = 0; // Goes up with each navigation, so a slow page can't open after a newer choice.

function lock(on) {
  const bar = innerWidth - root.clientWidth;
  if (on) base.style.paddingRight = bar ? `${bar}px` : '';
  root.style.overflow = on ? 'hidden' : '';
  if (!on) base.style.paddingRight = '';
}

function makeSheet(view) {
  const el = document.createElement('div');
  el.className = 'sheet';
  const scroll = document.createElement('div');
  scroll.className = 'sheet-scroll';
  scroll.append(view);
  const plate = document.createElement('div');
  plate.className = 'sheet-plate';
  plate.setAttribute('aria-hidden', 'true');
  if (view.dataset.field) plate.dataset.field = view.dataset.field;
  if ('harm' in view.dataset) plate.dataset.harm = '';
  el.append(scroll, plate);
  scroll.addEventListener('scroll', () => progress(view, scroll), { passive: true });
  return { el, scroll, plate };
}

function progress(view, scroller) {
  const room = scroller.scrollHeight - scroller.clientHeight;
  view.querySelector('.topbar')?.style.setProperty('--read', room > 0 ? Math.min(1, scroller.scrollTop / room) : 0);
}
addEventListener('scroll', () => progress(base.firstElementChild, root), { passive: true });

/** Where on screen the sheet should grow from, or shrink back to. */
function measure(origin) {
  const r = origin?.isConnected && origin.getClientRects().length ? origin.getBoundingClientRect() : null;
  if (!r || r.bottom < 0 || r.top > innerHeight) return { top: innerHeight, left: 0, width: innerWidth, height: 0, gone: true };
  return r;
}

/** Build the opening. Closing is this timeline played backwards. */
function opening(layer, below) {
  const { el, plate, scroll } = layer;
  const r = measure(layer.origin);
  const radius = layer.origin?.matches('.band') ? parseFloat(getComputedStyle(layer.origin).borderTopLeftRadius) || 0 : 6;
  plate.replaceChildren();
  let ghost = null;
  if (!r.gone && layer.origin.matches('.band')) {
    ghost = layer.origin.cloneNode(true);
    ghost.removeAttribute('href');
    ghost.querySelectorAll('[data-chart]').forEach((c) => c.classList.add('in'));
    Object.assign(ghost.style, { top: `${r.top}px`, left: `${r.left}px`, width: `${r.width}px`, height: `${r.height}px` });
    plate.append(ghost);
  }
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.inOut' } });
  tl.fromTo(el,
    { clipPath: `inset(${r.top}px ${innerWidth - r.left - r.width}px ${innerHeight - r.top - r.height}px ${r.left}px round ${radius}px)` },
    { clipPath: 'inset(0px 0px 0px 0px round 0px)', duration: 0.85 }, 0);
  if (ghost) {
    tl.to(ghost, { y: -Math.min(r.top, innerHeight * 0.5) * 0.6, duration: 0.6 }, 0);
    tl.to(ghost, { opacity: 0, duration: 0.25, ease: 'none' }, 0.22);
  }
  tl.to(plate, { opacity: 0, duration: 0.3, ease: 'none' }, 0.45);
  tl.fromTo(scroll, { y: Math.min(140, innerHeight * 0.16) }, { y: 0, duration: 0.75, ease: 'expo.out' }, 0.35);
  const back = below.scroll ?? below.el;
  const middle = below.scroll ? '50% 50%' : `50% ${scrollY + innerHeight / 2}px`;
  tl.fromTo(back, { scale: 1, transformOrigin: middle }, { scale: 0.93, transformOrigin: middle, duration: 0.85 }, 0);
  tl.set(plate, { visibility: 'hidden' });
  return tl;
}

function settle(layer) {
  document.title = layer.title;
  for (const l of layers) l.el.inert = l !== layer;
}

function open(page, path, origin, instant) {
  const below = top();
  if (below.scroll == null) lock(true);
  const layer = { path, title: page.title, origin, i: history.state.i, ...makeSheet(page.view) };
  document.body.append(layer.el);
  layer.tl = opening(layer, below);
  layers.push(layer);
  settle(layer);
  setUp(page.view);
  if (instant || still.matches) layer.tl.progress(1);
  else layer.tl.play();
  page.view.querySelector('h1')?.focus({ preventScroll: true });
  const { hash } = location;
  if (hash) jump(hash, page.view, true);
}

/** Close the top sheet onto the one below it. */
function close(instant) {
  const layer = layers.pop();
  const below = top();
  const done = () => {
    layer.tl.kill();
    gsap.set(below.scroll ?? below.el, { clearProps: 'transform,transformOrigin' });
    layer.el.remove();
    if (layers.length === 1 && top() === below) lock(false);
  };
  settle(below);
  layer.el.inert = true;
  if (layer.origin?.isConnected) layer.origin.focus({ preventScroll: true });
  if (instant || still.matches) return done();
  // Once open, the page below may have been resized or replaced, so aim again.
  if (layer.tl.progress() === 1) {
    layer.tl.progress(0).kill();
    layer.tl = opening(layer, below).progress(1);
  }
  layer.tl.eventCallback('onReverseComplete', done).timeScale(1.15).reverse();
}

/** The link on a page that leads to an address: its band if there is one. */
const linkTo = (path, view) => view.querySelector(`.band[href="${path}"]`) ?? view.querySelector(`a[href="${path}"]`);

/** Go to an address the browser is already showing, opening or closing sheets to match. */
async function go(path, { origin, instant } = {}) {
  const mine = ++turn;
  if (path === top().path) return;
  const at = layers.findLastIndex((l) => l.path === path);
  if (at >= 0) {
    while (layers.length > at + 2) {
      const [middle] = layers.splice(-2, 1);
      middle.tl.kill();
      middle.el.remove();
      top().origin = null;
    }
    top().origin ??= linkTo(top().path, layers.at(-2).el);
    return close(instant);
  }
  let page;
  try { page = await load(path); } catch { return location.assign(path); }
  if (mine !== turn) return;
  if (path === '/' && layers.length === 1) return uncover(page, instant);
  open(page, path, origin ?? linkTo(path, top().el), instant);
}

/** Someone arrived straight on an entry and closed it: put the home page underneath, then close onto it. */
function uncover(page, instant) {
  const only = layers.pop();
  const view = base.firstElementChild;
  const at = scrollY;
  const sheet = makeSheet(view);
  document.body.append(sheet.el);
  sheet.scroll.scrollTop = at;
  base.replaceChildren(page.view);
  setUp(page.view);
  scrollTo(0, 0);
  const origin = linkTo(only.path, page.view);
  if (origin?.matches('.band')) origin.scrollIntoView({ block: 'center' });
  const home = { path: '/', title: page.title, el: base, i: history.state.i };
  const layer = { ...only, ...sheet, origin };
  layers.push(home);
  lock(true);
  layer.tl = opening(layer, home).progress(1);
  layers.push(layer);
  close(instant);
}

function jump(hash, view, instant) {
  const target = view.querySelector(`[id="${CSS.escape(decodeURIComponent(hash.slice(1)))}"]`);
  if (!target) return false;
  target.scrollIntoView({ block: 'center', behavior: instant || still.matches ? 'auto' : 'smooth' });
  target.classList.remove('lit');
  void target.offsetWidth;
  target.classList.add('lit');
  return true;
}

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download')) return;
  const url = new URL(a.href);
  if (url.origin !== location.origin) return;
  if (url.pathname === location.pathname && url.hash) {
    if (jump(url.hash, a.closest('.view'))) e.preventDefault();
    return;
  }
  if (!url.pathname.endsWith('/')) return; // A CSV or an image.
  e.preventDefault();
  if (url.pathname === location.pathname) return;
  // Links back to an open page rewind the history, so the back button never repeats a page.
  const already = layers.findLast((l) => l.path === url.pathname);
  if (already && already.i < history.state.i) return history.go(already.i - history.state.i);
  history.pushState({ i: history.state.i + 1 }, '', url.pathname + url.hash);
  go(url.pathname, { origin: a.closest('.band, .tower, [data-origin]') ?? a });
});

addEventListener('popstate', (e) => {
  if (!history.state) history.replaceState({ i: top().i }, '');
  go(clean(location.href), { instant: e.hasUAVisualTransition });
});

addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || e.defaultPrevented || e.target.matches?.('input, select')) return;
  top().el.querySelector('[data-close]')?.click();
});

// Fetch a page as soon as someone shows interest in it, so it opens at once.
for (const type of ['pointerover', 'focusin', 'touchstart']) {
  document.addEventListener(type, (e) => {
    const a = e.target.closest?.('a[href^="/"]');
    if (a && a.getAttribute('href').endsWith('/') && a.getAttribute('href') !== location.pathname) load(a.getAttribute('href')).catch(() => {});
  }, { passive: true });
}

// The rise on a page opened directly. Sheets get theirs from the opening.
if (!still.matches) gsap.from(base.querySelectorAll('.rise'), { y: 50, opacity: 0, duration: 1, ease: 'expo.out', clearProps: 'all' });
setUp(base.firstElementChild);
