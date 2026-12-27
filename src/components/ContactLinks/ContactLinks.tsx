import { content } from '../../content';
import styles from './ContactLinks.module.css';

export function ContactLinks() {
  return (
    <div>
      {content.write.links.map((link) => (
        <a
          key={link.label}
          className={styles.link}
          href={link.href}
          rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
        >
          <span>{link.label}</span>
          <span className={styles.value}>{link.value}</span>
        </a>
      ))}
    </div>
  );
}
