// Shared helpers for the visual checks. Dev only, never part of the built site.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import pixelmatch from 'pixelmatch';
import { chromium } from 'playwright';
import { PNG } from 'pngjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const DESIGN = resolve(root, 'kuldeep-portfolio/design');
export const OUT = resolve(root, 'test-results');
export const SITE = process.env.SITE ?? 'http://localhost:4173/';
export const referenceUrl = (layout) => pathToFileURL(resolve(DESIGN, `reference/${layout}.html`)).href;

export const VIEWPORTS = {
  desktop: { width: 1440, height: 900 },
  phone: { width: 390, height: 844 },
};

// Unhinted, grey-smoothed text, as in the reference screenshots. Without these flags even the
// reference HTML differs from its own screenshots by up to 2.4%; with them, by 0.01%.
export const launch = () => chromium.launch({ args: ['--font-render-hinting=none', '--disable-lcd-text'] });

export async function open(browser, url, { layout, theme = 'light', reducedMotion = 'reduce', init } = {}) {
  const context = await browser.newContext({
    viewport: VIEWPORTS[layout],
    colorScheme: theme,
    reducedMotion,
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  const problems = [];
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && problems.push(m.text()));
  page.on('pageerror', (e) => problems.push(String(e)));
  if (init) await page.addInitScript(init);
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  return { page, problems, close: () => context.close() };
}

/** Full-page shot the way the reference screenshots were taken: nav not sticky. */
export async function fullPage(page) {
  await page.addStyleTag({ content: 'nav[aria-label="Folds"]{position:relative!important}' });
  await page.waitForTimeout(300);
  return page.screenshot({ fullPage: true });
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

export const screenshot = (file) => readFileSync(resolve(DESIGN, 'screenshots', file));
