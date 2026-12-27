import { useRef } from 'react';
import styles from './App.module.css';
import { Hero } from './components/Hero/Hero';
import { Learning } from './components/Learning/Learning';
import { Nav } from './components/Nav/Nav';
import { Projects } from './components/Projects/Projects';
import { Skills } from './components/Skills/Skills';
import { Work } from './components/Work/Work';
import { Write } from './components/Write/Write';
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
          <Work />
          <Projects />
          <Skills />
          <Learning />
          <Write />
        </main>
      </div>
    </PageContext>
  );
}
