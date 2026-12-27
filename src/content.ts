import data from './content.json';

export type IconName = 'crane' | 'kite' | 'square' | 'triangle' | 'flat';

export interface NavItem {
  label: string;
  href: string;
  icon: IconName;
}

export const content = data;
export const navItems = data.nav as NavItem[];
