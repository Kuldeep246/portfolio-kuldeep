import { content, projects } from '../../content';
import { SectionHeading } from '../SectionHeading/SectionHeading';
import type { SheetSize } from '../Sheet/peel';
import { Sheet } from '../Sheet/Sheet';
import styles from './Projects.module.css';

const MAIN_SIZE: SheetSize = { width: 780, height: 760, corner: 250 };
const SMALL_SIZE: SheetSize = { width: 460, height: 360, corner: 92 };
const ROTATE = ['-0.7deg', '0.9deg', '-0.5deg'];

export function Projects() {
  const sheets = projects.map((project, i) => (
    <Sheet
      key={project.name}
      project={project}
      size={i === 0 ? MAIN_SIZE : SMALL_SIZE}
      rotate={ROTATE[i % ROTATE.length]!}
      main={i === 0}
    />
  ));

  return (
    <section id="projects" className={styles.projects}>
      <SectionHeading>{content.projects.heading}</SectionHeading>
      <div className={styles.grid}>
        {sheets[0]}
        <div className={styles.side}>{sheets.slice(1)}</div>
      </div>
    </section>
  );
}
