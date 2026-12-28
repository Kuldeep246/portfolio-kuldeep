// Shared helpers for the visual checks. Dev only, never part of the built site.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import pixelmatch from 'pixelmatch';
import { chromium } from 'playwright';
import { PNG } from 'pngjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const DESIGN = resolve(root, 'kuldeep-portfolio/design');
export const OUT = resolve(root, 'test-results');
export const SITE = process.env.SITE ?? 'http://localhost:4173/';

/**
 * The site's text is 2px smaller than in the reference, everywhere. So the reference is served with the
 * same change, and any difference that is left is a mistake.
 */
const TEXT_SMALLER_BY = 2;
const REFERENCE = 'http://reference.test/';
export const referenceUrl = (layout) => `${REFERENCE}design/reference/${layout}.html`;

const smaller = (_, before, size, after) => `${before}${size - TEXT_SMALLER_BY}${after}`;
const TYPES = { html: 'text/html', js: 'text/javascript', woff2: 'font/woff2' };

async function serveReference(route) {
  const file = resolve(DESIGN, '..', new URL(route.request().url()).pathname.slice(1));
  const type = TYPES[file.split('.').pop()];
  if (!type) return route.fulfill({ status: 404 });
  if (type === 'font/woff2') return route.fulfill({ body: readFileSync(file), contentType: type });
  const body = readFileSync(file, 'utf8')
    .replace(/(font-size: )(\d+)(px)/g, smaller)
    .replace(/(font-size=")(\d+)(")/g, smaller)
    .replace("'34px' : '22px'", `'${34 - TEXT_SMALLER_BY}px' : '${22 - TEXT_SMALLER_BY}px'`);
  return route.fulfill({ body, contentType: `${type}; charset=utf-8` });
}

export const VIEWPORTS = {
  desktop: { width: 1440, height: 900 },
  phone: { width: 390, height: 844 },
};

// Unhinted, grey-smoothed text, as in design/screenshots. Without these flags even the reference
// HTML differs from its own screenshots by up to 2.4%; with them, by 0.01%.
export const launch = () => chromium.launch({ args: ['--font-render-hinting=none', '--disable-lcd-text'] });

export async function open(browser, url, { layout, theme = 'light', reducedMotion = 'reduce', init } = {}) {
  const context = await browser.newContext({
    viewport: VIEWPORTS[layout],
    colorScheme: theme,
    reducedMotion,
    deviceScaleFactor: 1,
  });
  await context.route(`${REFERENCE}**`, serveReference);
  const page = await context.newPage();
  const problems = [];
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && problems.push(m.text()));
  page.on('pageerror', (e) => problems.push(String(e)));
  if (init) await page.addInitScript(init);
  await page.goto(url);
  // The reference has the mailto button where computers now get the Gmail one
  const gmail = 'a[href^="https://mail.google.com"]';
  await page.addStyleTag({ content: `${gmail}{display:none!important}${gmail}+a{display:inline-flex!important}` });
  await page.evaluate(() => document.fonts.ready);
  return { page, problems, close: () => context.close() };
}

/**
 * Full-page shot the way the reference screenshots were taken: nav not sticky.
 * Playwright's own fullPage option briefly resizes the window. That re-runs the scaling and the 900px
 * query in the page, and the shot can catch it halfway. So the page is shot in pieces, at a fixed size.
 */
export async function fullPage(page) {
  await page.addStyleTag({ content: 'nav[aria-label="Folds"]{position:relative!important}html{scrollbar-width:none}' });
  await page.waitForTimeout(500);
  const { width, height, view } = await page.evaluate(() => ({
    width: innerWidth,
    height: document.documentElement.scrollHeight,
    view: innerHeight,
  }));
  const out = new PNG({ width, height });
  for (let y = 0; y < height; y += view) {
    const top = Math.min(y, height - view);
    await page.evaluate((t) => window.scrollTo({ top: t, behavior: 'instant' }), top);
    await page.waitForTimeout(150);
    const piece = PNG.sync.read(await page.screenshot());
    PNG.bitblt(piece, out, 0, 0, width, view, 0, top);
  }
  return PNG.sync.write(out);
}

export const crop = (png, height) => {
  if (png.height <= height) return png;
  const out = new PNG({ width: png.width, height });
  PNG.bitblt(png, out, 0, 0, png.width, height, 0, 0);
  return out;
};

/** Compares two PNG buffers and writes ours, theirs and the diff. Returns the share of differing pixels in %. */
export function compare(name, oursBuffer, theirsBuffer, { height = Infinity, threshold = 0.1 } = {}) {
  const ours = crop(PNG.sync.read(oursBuffer), height);
  const theirs = crop(PNG.sync.read(theirsBuffer), height);
  mkdirSync(OUT, { recursive: true });
  writeFileSync(resolve(OUT, `${name}.ours.png`), PNG.sync.write(ours));
  if (ours.width !== theirs.width || ours.height !== theirs.height) {
    return { size: `${ours.width}x${ours.height} vs ${theirs.width}x${theirs.height}`, percent: 100 };
  }
  const diff = new PNG({ width: ours.width, height: ours.height });
  const pixels = pixelmatch(ours.data, theirs.data, diff.data, ours.width, ours.height, { threshold });
  writeFileSync(resolve(OUT, `${name}.diff.png`), PNG.sync.write(diff));
  return { size: `${ours.width}x${ours.height}`, pixels, percent: (pixels / (ours.width * ours.height)) * 100 };
}
