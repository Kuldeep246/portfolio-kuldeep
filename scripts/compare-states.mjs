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


const scrollTo = async (page, y) => {
  await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
  await page.waitForTimeout(100);
  await step(page, 2);
};
const scrollToSection = async (page, id, offset = 0) =>
  scrollTo(page, await page.evaluate(([i, o]) => document.getElementById(i).getBoundingClientRect().top + scrollY + o, [id, offset]));

/** Freezes every CSS transition and animation at the same moment. */
const freezeAt = (page, ms) =>
  page.evaluate((t) => {
    for (const a of document.getAnimations()) {
      a.pause();
      a.currentTime = t;
    }
  }, ms);

const clickAll = async (page, names) => {
  for (const name of names) await page.getByRole('button', { name }).click({ position: { x: 60, y: 60 } });
};
const TURN_ALL = ['Turn over AI Prompt Guardrail', 'Turn over DocTalk', 'Turn over MedTrack'];

/** Writes a letter and folds it, stopping after some frames. */
const foldLetter = async (page, frames) => {
  await scrollToSection(page, 'write', 0);
  await page.locator('#msg').fill('Hello there');
  await page.locator('#from').fill('A visitor');
  await page.getByRole('button', { name: 'Fold and send' }).click();
  await page.mouse.move(850, 100);
  await step(page, frames);
};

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
  ...[300, 500, 570, 700, 850].map((y) => ({
    name: `kite-unfolding-${y}`,
    layout: 'desktop',
    run: (page) => scrollTo(page, y),
  })),
  ...[10, 40, 120].map((frames) => ({
    name: `corner-peeling-${frames}`,
    layout: 'desktop',
    run: async (page) => {
      await scrollToSection(page, 'projects', 110);
      await page.mouse.move(790, 800);
      await step(page, frames);
    },
  })),
  {
    name: 'corner-peeling-small',
    layout: 'desktop',
    theme: 'dark',
    run: async (page) => {
      await scrollToSection(page, 'projects', 110);
      await page.mouse.move(790, 800);
      await step(page, 60);
      await page.mouse.move(1330, 400);
      await step(page, 15);
    },
  },
  ...[150, 330, 430, 520, 800].map((ms) => ({
    name: `sheet-turning-${ms}ms`,
    layout: 'desktop',
    run: async (page) => {
      await scrollToSection(page, 'projects', 110);
      await clickAll(page, TURN_ALL.slice(0, 1));
      await step(page, 30);
      await freezeAt(page, ms);
    },
  })),
  ...['light', 'dark'].map((theme) => ({
    name: `sheets-turned-over-${theme}`,
    layout: 'desktop',
    theme,
    settle: 1300,
    run: async (page) => {
      await scrollToSection(page, 'projects', 110);
      await clickAll(page, TURN_ALL);
      await page.mouse.move(700, 60);
      await step(page, 80);
    },
  })),
  {
    name: 'sheet-turned-back',
    layout: 'desktop',
    settle: 1300,
    run: async (page) => {
      await scrollToSection(page, 'projects', 110);
      await clickAll(page, TURN_ALL);
      await page.waitForTimeout(1200);
      await clickAll(page, ['Turn DocTalk back']);
      await page.mouse.move(700, 60);
      await step(page, 80);
    },
  },
  {
    name: 'project-link-hover',
    layout: 'desktop',
    run: async (page) => {
      await scrollToSection(page, 'projects', 110);
      await page.getByRole('link', { name: 'Live site' }).hover();
      await step(page, 60);
    },
  },
  ...[1950, 2150, 2350, 2700].map((y) => ({
    name: `skills-opening-${y}`,
    settle: 1200, // the panels ease for 0.5s after the scroll
    layout: 'desktop',
    run: (page) => scrollTo(page, y),
  })),
  ...['light', 'dark'].map((theme) => ({
    name: `skill-panel-hover-${theme}`,
    layout: 'desktop',
    theme,
    settle: 900,
    run: async (page) => {
      await scrollToSection(page, 'skills', -20);
      await page.mouse.move(560, 500);
      await step(page, 2);
    },
  })),
  ...[120, 300, 550].map((ms) => ({
    name: `learning-opening-${ms}ms`,
    layout: 'desktop',
    run: async (page) => {
      await scrollToSection(page, 'learning', 0);
      await page.getByRole('button', { name: /Agents/ }).click();
      await freezeAt(page, ms);
    },
  })),
  ...['light', 'dark'].map((theme) => ({
    name: `learning-topic-open-${theme}`,
    layout: 'desktop',
    theme,
    settle: 1000,
    run: async (page) => {
      await scrollToSection(page, 'learning', 0);
      await page.getByRole('button', { name: /Agents/ }).click();
    },
  })),
  ...[1, 18, 45, 80, 110, 135, 160, 190, 215].flatMap((frames) =>
    ['light', 'dark'].map((theme) => ({
      name: `letter-folding-${frames}-${theme}`,
      layout: 'desktop',
      theme,
      run: (page) => foldLetter(page, frames),
    })),
  ),
  ...['light', 'dark'].map((theme) => ({
    name: `letter-ready-${theme}`,
    layout: 'desktop',
    theme,
    run: (page) => foldLetter(page, 240),
  })),
  {
    name: 'letter-written',
    layout: 'desktop',
    run: async (page) => {
      await foldLetter(page, 240);
      await page.getByRole('button', { name: 'Write another' }).click();
      await step(page, 2);
    },
  },
  {
    name: 'letter-empty-focuses-message',
    layout: 'desktop',
    run: async (page) => {
      await scrollToSection(page, 'write', 0);
      await page.getByRole('button', { name: 'Fold and send' }).click();
      await page.mouse.move(850, 100);
      await page.addStyleTag({ content: '*{caret-color:transparent!important}' });
    },
  },
  {
    name: 'letter-reduced-motion',
    layout: 'desktop',
    reducedMotion: 'reduce',
    run: (page) => foldLetter(page, 2),
  },
  // Phone
  { name: 'phone-crane-flapping', layout: 'phone', run: async (page) => { await step(page, 10); await flapButton(page).click(); await step(page, 40); } },
  { name: 'phone-theme-switched', layout: 'phone', run: async (page) => { await page.getByRole('button', { name: 'Switch to dark mode' }).click(); await page.mouse.move(200, 500); await step(page, 30); } },
  ...[250, 450, 1200].map((y) => ({ name: `phone-scrolled-${y}`, layout: 'phone', run: (page) => scrollTo(page, y) })),
  ...['light', 'dark'].flatMap((theme) => [
    {
      name: `phone-sheets-turned-${theme}`,
      layout: 'phone',
      theme,
      settle: 1300,
      run: async (page) => {
        await scrollToSection(page, 'projects', 0);
        for (const name of TURN_ALL) await page.getByRole('button', { name }).evaluate((b) => b.click());
        await page.mouse.move(5, 5);
        await step(page, 60);
      },
    },
    {
      name: `phone-more-sheets-turned-${theme}`,
      layout: 'phone',
      theme,
      settle: 1300,
      run: async (page) => {
        await scrollToSection(page, 'projects', 560);
        for (const name of TURN_ALL) await page.getByRole('button', { name }).evaluate((b) => b.click());
        await page.mouse.move(5, 5);
        await step(page, 60);
      },
    },
    {
      name: `phone-topic-open-${theme}`,
      layout: 'phone',
      theme,
      settle: 1000,
      run: async (page) => {
        await scrollToSection(page, 'learning', -80);
        await page.getByRole('button', { name: /^RAG/ }).click();
      },
    },
    ...[20, 60, 120, 170, 240].map((frames) => ({
      name: `phone-letter-${frames}-${theme}`,
      layout: 'phone',
      theme,
      run: async (page) => {
        await scrollToSection(page, 'write', -100);
        await page.locator('#msg').fill('Hello there');
        await page.getByRole('button', { name: 'Fold and send' }).click();
        await page.mouse.move(5, 700);
        await step(page, frames);
      },
    })),
  ]),
  ...[150, 400].map((ms) => ({
    name: `phone-topic-opening-${ms}ms`,
    layout: 'phone',
    run: async (page) => {
      await scrollToSection(page, 'learning', -80);
      await page.getByRole('button', { name: /^RAG/ }).click();
      await freezeAt(page, ms);
    },
  })),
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
