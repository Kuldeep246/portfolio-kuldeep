import { Hero } from './components/Hero/Hero';
import { Learning } from './components/Learning/Learning';
import { Nav } from './components/Nav/Nav';
import { Page } from './components/Page/Page';
import { Projects } from './components/Projects/Projects';
import { Skills } from './components/Skills/Skills';
import { Work } from './components/Work/Work';
import { Write } from './components/Write/Write';
import { content } from './content';
import { usePhone } from './hooks/usePhone';

export function App() {
  const { firstName, lastName, role } = content.profile;
  const nav = <Nav key="nav" />;
  const hero = (
    <Hero key="hero" lines={[firstName, lastName]} tools>
      {role}
    </Hero>
  );

  return (
    <Page>
      {/* On the phone the nav sits under the first screen and sticks from there */}
      {usePhone() ? [hero, nav] : [nav, hero]}
      <main>
        <Work />
        <Projects />
        <Skills />
        <Learning />
        <Write />
      </main>
    </Page>
  );
}
