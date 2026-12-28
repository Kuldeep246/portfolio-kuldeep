// Full-page comparison with the reference HTML, in light and dark.
// node scripts/compare-full.mjs [desktop|phone]
import { compare, fullPage, launch, open, referenceUrl, SITE } from './visual.mjs';

const layouts = process.argv[2] ? [process.argv[2]] : ['desktop', 'phone'];

const browser = await launch();
let failed = false;
for (const layout of layouts) {
  for (const theme of ['light', 'dark']) {
    const site = await open(browser, SITE, { layout, theme });
    const reference = await open(browser, referenceUrl(layout), { layout, theme });
    const result = compare(`${layout}-${theme}`, await fullPage(site.page), await fullPage(reference.page));
    const ok = result.percent < 1 && site.problems.length === 0;
    failed ||= !ok;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${layout} ${theme}: ${result.percent.toFixed(3)}% differs (${result.size})`, ...site.problems);
    await site.close();
    await reference.close();
  }
}
await browser.close();
process.exit(failed ? 1 : 0);
