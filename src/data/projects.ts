import type { Localized } from '../i18n/lang';

export type Project = {
  id: number;
  title: Localized;
  description: Localized;
  image: string;
  tags: string[];
  demoLink: string;
  // Internal demos are routes of this app; the rest open in a new tab
  isInternalDemo: boolean;
};

const LOREM_TITLE = 'Lorem Ipsum Sales Dashboard';
const LOREM_DESCRIPTION =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.';

export const projects: Project[] = [
  {
    id: 1,
    // Placeholder copy: the same Lorem Ipsum in both languages
    title: { en: LOREM_TITLE, pt: LOREM_TITLE },
    description: { en: LOREM_DESCRIPTION, pt: LOREM_DESCRIPTION },
    image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    tags: ['Lorem', 'Ipsum', 'Dolor'],
    demoLink: '/demo/sales-dashboard',
    isInternalDemo: true,
  },
];
