import { content } from '../../content';
import { Hero } from '../Hero/Hero';
import { Page } from '../Page/Page';
import styles from './NotFound.module.css';

/** The first screen again, with the way back under it. */
export function NotFound() {
  const { firstName, lastName } = content.profile;

  return (
    <Page>
      <main className={styles.main}>
        <Hero lines={['404']}>
          <a className={styles.home} href="/">{`${firstName} ${lastName}`}</a>
        </Hero>
      </main>
    </Page>
  );
}
