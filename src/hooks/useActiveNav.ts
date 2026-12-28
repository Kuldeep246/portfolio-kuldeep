import { useCallback, useState } from 'react';
import { useOnView } from './useOnView';
import { usePage } from './usePage';

/**
 * Which section is current, and whether the page has left the top.
 * A section is current once its top passes 45% of the window height.
 */
export function useActiveNav(hrefs: readonly string[]) {
  const page = usePage();
  const [active, setActive] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useOnView(
    useCallback(() => {
      let current = 0;
      hrefs.forEach((href, i) => {
        const section = document.getElementById(href.slice(1));
        if (i && section && section.getBoundingClientRect().top < window.innerHeight * 0.45) current = i;
      });
      setActive(current);
      setScrolled((page.current?.getBoundingClientRect().top ?? 0) < -60);
    }, [hrefs, page]),
  );

  return { active, scrolled };
}
