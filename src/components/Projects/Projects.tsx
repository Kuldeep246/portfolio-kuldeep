import { content, projects } from '../../content';
import { usePhone } from '../../hooks/usePhone';
import { SectionHeading } from '../SectionHeading/SectionHeading';
import type { SheetSize } from '../Sheet/peel';
import { Sheet } from '../Sheet/Sheet';
import styles from './Projects.module.css';

/** One size per project, in order. More projects than sizes use the last one. */
const DESKTOP: readonly SheetSize[] = [
  { width: 780, height: 760, corner: 250 },
  { width: 460, height: 360, corner: 92 },
];
const PHONE: readonly SheetSize[] = [
  { width: 350, height: 440, corner: 110 },
  { width: 350, height: 370, corner: 92 },
  { width: 350, height: 410, corner: 92 },
];
const ROTATE = ['-0.7deg', '0.9deg', '-0.5deg'];

export function Projects() {
  const phone = usePhone();
  const sizes = phone ? PHONE : DESKTOP;
  const [first, ...others] = projects.map((project, i) => (
    <Sheet
      key={project.name}
      project={project}
      size={sizes[Math.min(i, sizes.length - 1)]!}
      rotate={ROTATE[i % ROTATE.length]!}
      main={i === 0 && !phone}
    />
  ));

  return (
    <section id="projects" className={styles.projects}>
      <SectionHeading>{content.projects.heading}</SectionHeading>
      <div className={styles.sheets}>
        {first}
        <div className={styles.others}>{others}</div>
      </div>
    </section>
  );
}
