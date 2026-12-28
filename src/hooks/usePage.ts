import { createContext, use, type RefObject } from 'react';

/** The element that holds the whole page. Pointer movement is measured over it. */
export const PageContext = createContext<RefObject<HTMLDivElement | null> | null>(null);

export function usePage(): RefObject<HTMLDivElement | null> {
  const page = use(PageContext);
  if (!page) throw new Error('usePage needs a PageContext');
  return page;
}
