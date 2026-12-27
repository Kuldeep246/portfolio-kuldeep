import { useRef, type ReactNode } from 'react';
import { useFit } from '../../hooks/useFit';
import { PageContext } from '../../hooks/usePage';
import { usePhone } from '../../hooks/usePhone';
import styles from './Page.module.css';

/** The dotted background everything lies on, drawn at a fixed width and scaled to the window. */
export function Page({ children }: { children: ReactNode }) {
  const page = useRef<HTMLDivElement>(null);
  useFit(page, usePhone());

  return (
    <PageContext value={page}>
      <div id="top" ref={page} className={styles.page}>
        {children}
      </div>
    </PageContext>
  );
}
