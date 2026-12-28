import { navItems } from '../../content';
import { useActiveNav } from '../../hooks/useActiveNav';
import { usePhone } from '../../hooks/usePhone';
import { labels } from '../../labels';
import { Icon } from '../Icon/Icon';
import { ResumeLink } from '../ResumeLink/ResumeLink';
import { ThemeButton } from '../ThemeButton/ThemeButton';
import styles from './Nav.module.css';

const HREFS = navItems.map((item) => item.href);

export function Nav() {
  const phone = usePhone();
  const { active, scrolled } = useActiveNav(HREFS);

  return (
    <nav aria-label={labels.nav} className={styles.nav} data-scrolled={scrolled}>
      {navItems.map((item, i) => (
        <a
          key={item.href}
          href={item.href}
          className={styles.link}
          aria-current={i === active ? 'true' : undefined}
        >
          <Icon name={item.icon} />
          {item.label}
        </a>
      ))}
      {!phone && (
        <>
          <ThemeButton className={styles.theme} />
          <ResumeLink className={styles.resume} />
        </>
      )}
    </nav>
  );
}
