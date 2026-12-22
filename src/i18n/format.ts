import { LANG_TAG, type Lang } from './lang';

// A validity period as ISO months, e.g. { from: '2026-05', to: '2028-05' }
export type MonthRange = { from: string; to: string };

// "May 2026" in English, "mai. 2026" in Portuguese
function formatMonth(isoMonth: string, lang: Lang): string {
  const [year, month] = isoMonth.split('-').map(Number);
  const parts = new Intl.DateTimeFormat(LANG_TAG[lang], {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).formatToParts(new Date(Date.UTC(year, month - 1, 1)));
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value;
  return `${part('month')} ${part('year')}`;
}

export function formatMonthRange({ from, to }: MonthRange, lang: Lang): string {
  return `${formatMonth(from, lang)} – ${formatMonth(to, lang)}`;
}
