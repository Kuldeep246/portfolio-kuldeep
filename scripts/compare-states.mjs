// Compares animated and interactive states with the reference HTML, both in the same browser.
// Animation frames are stepped by hand, so both pages are shot at exactly the same frame.
// node scripts/compare-states.mjs [name filter]
import { compare, launch, open, referenceUrl, SITE } from './visual.mjs';

/** Replaces the frame clock. window.step(n) runs n frames of 1/60 s. */
const manualFrames = () => {
  let now = 1000;
  let queue = [];
  let id = 0;
  performance.now = () => now;
  window.requestAnimationFrame = (run) => (queue.push([++id, run]), id);
  window.cancelAnimationFrame = (n) => (queue = queue.filter(([i]) => i !== n));
  window.step = (frames) => {
    for (let i = 0; i < frames; i++) {
      now += 1000 / 60;
      const current = queue;
      queue = [];
      for (const [, run] of current) run(now);
    }
    return queue.length;
  };
};

const step = (page, frames) => page.evaluate((n) => window.step(n), frames);
const flapButton = (page) => page.getByRole('button', { name: 'Make the crane flap' });

const STATES = [
  { name: 'crane-breathing', layout: 'desktop', run: (page) => step(page, 90) },
  {
    name: 'crane-follows-pointer',
    layout: 'desktop',
    run: async (page) => {
      await page.mouse.move(300, 200);
      await step(page, 60);
      await page.mouse.move(1200, 780);
      await step(page, 25);
    },
  },
  {
    name: 'crane-flapping',
    layout: 'desktop',
    run: async (page) => {
      await step(page, 10);
      await flapButton(page).click();
      await step(page, 22);
    },
  },
  {
    name: 'crane-flapping-dark',
    layout: 'desktop',
    theme: 'dark',
    run: async (page) => {
      await step(page, 10);
      await flapButton(page).click();
      await step(page, 60);
    },
  },
  {
    name: 'theme-switched',
    layout: 'desktop',
    run: async (page) => {
      await page.getByRole('button', { name: 'Switch to dark mode' }).click();
      await page.mouse.move(700, 300);
      await step(page, 40);
    },
  },
  {
    name: 'nav-focus',
    layout: 'desktop',
    run: async (page) => {
      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');
      await step(page, 5);
    },
  },
  {
    name: 'nav-hover',
    layout: 'desktop',
    run: async (page) => {
      await page.getByRole('link', { name: 'Resume' }).first().hover();
      await step(page, 5);
    },
  },
];

const filter = process.argv[2] ?? '';
const browser = await launch();
let failed = false;
for (const state of STATES.filter((s) => s.name.includes(filter))) {
  const shots = [];
  const problems = [];
  for (const url of [SITE, referenceUrl(state.layout)]) {
    const session = await open(browser, url, { ...state, reducedMotion: state.reducedMotion ?? 'no-preference', init: manualFrames });
    await session.page.waitForTimeout(200);
    await state.run(session.page);
    await session.page.waitForTimeout(state.settle ?? 500); // CSS transitions run on their own clock
    shots.push(await session.page.screenshot());
    if (url === SITE) problems.push(...session.problems);
    await session.close();
  }
  const { percent } = compare(`state-${state.name}`, shots[0], shots[1], { height: state.height });
  const ok = percent < (state.limit ?? 0.1) && problems.length === 0;
  failed ||= !ok;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${state.name}: ${percent.toFixed(3)}%`, ...problems);
}
await browser.close();
process.exit(failed ? 1 : 0);
