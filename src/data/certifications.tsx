import type { ReactNode } from 'react';
import { Snowflake } from 'lucide-react';
import type { MonthRange } from '../i18n/format';

// Names and levels are the vendors' official English titles, so they are not translated
export type Certification = {
  name: string;
  level?: string;
  // Set once earned; its presence is what makes the tile show its badge
  valid?: MonthRange;
  badge?: string;
  // How the badge fills the tile: AWS badges are already hexagons, dbt's is not
  badgeShape?: 'hexagon' | 'free';
};

export type Track = {
  name: string;
  issuer: string;
  icon: ReactNode;
  // Spans the full row on large screens instead of sharing it
  wide?: boolean;
  certifications: Certification[];
};

// Every certification each vendor currently offers. Exams already scheduled
// for retirement are left out so the empty hexagons stay reachable.
export const tracks: Track[] = [
  {
    name: 'AWS',
    issuer: 'Amazon Web Services',
    icon: <img src="/assets/amazon_aws-icon.svg" alt="" className="w-8 h-8 object-contain" />,
    wide: true,
    certifications: [
      { name: 'Cloud Practitioner', level: 'Foundational', valid: { from: '2026-05', to: '2028-05' }, badge: '/assets/aws-cloud-practitioner-badge.png', badgeShape: 'hexagon' },
      { name: 'AI Practitioner', level: 'Foundational' },
      { name: 'Solutions Architect', level: 'Associate' },
      { name: 'Developer', level: 'Associate' },
      { name: 'CloudOps Engineer', level: 'Associate' },
      { name: 'Data Engineer', level: 'Associate', valid: { from: '2026-09', to: '2029-09' }, badge: '/assets/aws-data-engineer-badge.png', badgeShape: 'hexagon' },
      { name: 'Machine Learning Engineer', level: 'Associate' },
      { name: 'Solutions Architect', level: 'Professional' },
      { name: 'DevOps Engineer', level: 'Professional' },
      { name: 'Generative AI Developer', level: 'Professional' },
      { name: 'Security', level: 'Specialty' },
      { name: 'AI Business Strategist', level: 'Business' },
    ],
  },
  {
    name: 'dbt',
    issuer: 'dbt Labs',
    icon: <img src="/assets/dbt-icon.svg" alt="" className="w-8 h-8 object-contain" />,
    certifications: [
      { name: 'Developer', level: 'Analytics Engineering', valid: { from: '2026-02', to: '2028-02' }, badge: '/assets/dbt-developer-badge.webp', badgeShape: 'free' },
      { name: 'Architect' },
    ],
  },
  {
    name: 'Snowflake',
    issuer: 'SnowPro',
    icon: <Snowflake aria-hidden="true" className="w-8 h-8 text-[#29b5e8]" />,
    certifications: [
      { name: 'SnowPro Core', level: 'Core' },
      { name: 'Architect', level: 'Advanced' },
      { name: 'Data Engineer', level: 'Advanced' },
      { name: 'MLOps Engineer', level: 'Advanced' },
      { name: 'Administrator', level: 'Advanced' },
      { name: 'Gen AI', level: 'Specialty' },
      { name: 'Native Apps', level: 'Specialty' },
    ],
  },
];
