import { Github, Linkedin, Mail, type LucideIcon } from 'lucide-react';

export const RESUME_URL = 'https://jacobinagabriel.github.io/resume/gabriel-jacobina.pdf';

// DOM ids of the home page sections, in page order. Labels live in the
// dictionaries under `nav`, keyed by the same ids.
export const NAV_SECTIONS = ['hero', 'skills', 'certifications', 'projects'] as const;

export type SocialLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/jacobinagabriel', icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jacobinagabriel', icon: Linkedin },
  { label: 'Email', href: 'mailto:gabriel.jacobina@gmail.com', icon: Mail },
];
