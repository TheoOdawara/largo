import type { IconName } from '../icons.ts';

export type MenuItem = { href: string; label: string; icon: IconName };

export type MenuGroup = { title?: string; items: MenuItem[] };
