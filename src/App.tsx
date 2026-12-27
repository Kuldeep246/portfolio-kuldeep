import { useRef } from 'react';
import styles from './App.module.css';
import { Hero } from './components/Hero/Hero';
import { Nav } from './components/Nav/Nav';
import { useFit } from './hooks/useFit';
import { PageContext } from './hooks/usePage';

export function App() {
  const page = useRef<HTMLDivElement>(null);
  useFit(page);

  return (
    <PageContext value={page}>
      <div id="top" ref={page} className={styles.page}>
        <Nav />
        <main>
          <Hero />
        </main>
      </div>
    </PageContext>
  );
}
