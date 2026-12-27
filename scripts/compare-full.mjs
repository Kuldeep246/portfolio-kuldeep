// Full-page comparison with design/screenshots/*-full.png.
// node scripts/compare-full.mjs [--reference] [--height=900] [--only=desktop]
//   --reference  shoot the reference HTML instead of the site, to see how much this browser differs by itself
//   --height     compare only the top part of the page
import { compare, fullPage, launch, open, referenceUrl, screenshot, SITE } from './visual.mjs';

const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}`))?.split('=')[1];
const useReference = process.argv.includes('--reference');
const height = Number(arg('height') ?? Infinity);
const layouts = arg('only') ? [arg('only')] : ['desktop', 'phone'];

const browser = await launch();
let failed = false;
for (const layout of layouts) {
  for (const theme of ['light', 'dark']) {
    const { page, problems, close } = await open(browser, useReference ? referenceUrl(layout) : SITE, { layout, theme });
    const result = compare(`${layout}-${theme}`, await fullPage(page), screenshot(`${layout}-${theme}-full.png`), { height });
    const ok = result.percent < 1 && problems.length === 0;
    failed ||= !ok;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${layout} ${theme}: ${result.percent.toFixed(3)}% differs (${result.size})`, ...problems);
    await close();
  }
}
await browser.close();
process.exit(failed ? 1 : 0);
