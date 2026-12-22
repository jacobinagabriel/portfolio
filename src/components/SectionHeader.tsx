import type { ReactNode } from 'react';

const SectionHeader = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="text-center mb-16">
    <h2 className="text-3xl md:text-4xl font-bold text-ink-bright mb-4">{title}</h2>
    <div className="w-20 h-1 bg-accent mx-auto"></div>
    <p className="text-ink-muted mt-6 max-w-2xl mx-auto">{children}</p>
  </div>
);

export default SectionHeader;
