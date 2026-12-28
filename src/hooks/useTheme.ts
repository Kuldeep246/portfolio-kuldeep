import { useCallback, useState } from 'react';

const KEY = 'one-sheet-theme';

/** The inline script in index.html sets the first theme, before anything is painted. */
export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark');

  const toggle = useCallback(() => {
    const next = document.documentElement.dataset.theme !== 'dark';
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? '#181817' : '#e4e4e2');
    try {
      localStorage.setItem(KEY, next ? 'dark' : 'light');
    } catch {
      // Storage can be blocked. The switch still works for this visit.
    }
    setDark(next);
  }, []);

  return { dark, toggle };
}
