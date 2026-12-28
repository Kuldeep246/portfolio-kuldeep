import data from './content.json';

export type IconName = 'crane' | 'kite' | 'square' | 'triangle' | 'flat';

export interface NavItem {
  label: string;
  href: string;
  icon: IconName;
}

export interface Project {
  name: string;
  text: string;
  stack: string;
  /** Can be empty. Then the sheet shows no link row. */
  links: { label: string; href: string }[];
  backHeading?: string;
  back: { title: string; text: string }[];
}

export const content = data;
export const navItems = data.nav as NavItem[];
export const projects: Project[] = data.projects.items;
