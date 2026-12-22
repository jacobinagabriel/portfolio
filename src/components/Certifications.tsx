import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useInView, revealClasses } from '../hooks/useInView';
import { tracks, type Certification } from '../data/certifications';
import { formatMonthRange } from '../i18n/format';
import { useLanguage } from '../i18n/useLanguage';
import SectionHeader from './SectionHeader';

const HEX_POINTS = '50,0 100,28.87 100,86.6 50,115.47 0,86.6 0,28.87';

// The AWS badge PNGs are 340px squares whose hexagon spans x 24–316, y 2–338
const AWS_BADGE = { size: 340, left: 24, top: 2, height: 336 };

const CertificationTile = ({
  certification,
  width,
  height,
}: {
  certification: Certification;
  width: number;
  height: number;
}) => {
  const { name, level, valid, badge, badgeShape } = certification;
  const { lang, t } = useLanguage();
  const earned = Boolean(valid);
  const validity = valid ? formatMonthRange(valid, lang) : '';

  let content: ReactNode;
  if (earned && badge && badgeShape === 'hexagon') {
    const scale = height / AWS_BADGE.height;
    content = (
      <img
        src={badge}
        alt=""
        loading="lazy"
        draggable={false}
        className="absolute max-w-none"
        style={{
          width: AWS_BADGE.size * scale,
          height: AWS_BADGE.size * scale,
          left: -AWS_BADGE.left * scale,
          top: -AWS_BADGE.top * scale,
        }}
      />
    );
  } else if (earned && badge) {
    content = (
      <>
        <svg viewBox="0 0 100 115.47" aria-hidden="true" className="absolute inset-0 w-full h-full">
          <polygon points={HEX_POINTS} className="fill-ink-bright" />
        </svg>
        <img
          src={badge}
          alt=""
          loading="lazy"
          draggable={false}
          className="absolute inset-0 m-auto object-contain"
          style={{ width: width * 0.8, height: width * 0.8 }}
        />
      </>
    );
  } else {
    content = (
      <>
        <svg viewBox="-2 -2 104 119.47" aria-hidden="true" className="absolute inset-0 w-full h-full">
          <polygon
            points={HEX_POINTS}
            strokeWidth={2.5}
            strokeLinejoin="round"
            className="fill-raised/40 stroke-ink-faint/70"
          />
        </svg>
        <div
          className="absolute inset-0 flex flex-col items-center justify-center text-center"
          style={{ padding: `${height * 0.2}px ${width * 0.15}px` }}
        >
          <span
            className="font-semibold text-ink-muted leading-tight"
            style={{ fontSize: width >= 120 ? 13 : 11 }}
          >
            {name}
          </span>
          {level && (
            <span className="mt-1.5 text-[9px] font-medium uppercase tracking-widest text-ink-faint leading-tight">
              {level}
            </span>
          )}
        </div>
      </>
    );
  }

  return (
    <div
      className="relative"
      style={{ width, height }}
      title={earned ? `${name} — ${validity}` : undefined}
    >
      {content}
      <span className="sr-only">
        {name}
        {level ? `, ${level}` : ''} — {earned ? t.certifications.earnedStatus(validity) : t.certifications.notEarned}
      </span>
    </div>
  );
};

const GAP = 6;

const Honeycomb = ({ certifications }: { certifications: Certification[] }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(1000);
  const [viewportWidth, setViewportWidth] = useState(1280);

  useLayoutEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const measure = (width: number) => {
      setContainerWidth(width);
      setViewportWidth(window.innerWidth);
    };
    measure(element.clientWidth);
    const observer = new ResizeObserver(([entry]) => measure(entry.contentRect.width));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // One tile size per viewport so side-by-side tracks match
  const width = viewportWidth < 640 ? 104 : 128;
  const height = (width * 2) / Math.sqrt(3);
  const pitchX = width + GAP;
  const pitchY = (pitchX * Math.sqrt(3)) / 2;

  // Fill each row evenly, shifting every other row by half a tile
  const total = certifications.length;
  const fitsOneRow = total * pitchX <= containerWidth;
  const maxPerRow = Math.max(1, Math.floor((containerWidth - pitchX / 2) / pitchX));
  const rows = fitsOneRow ? 1 : Math.ceil(total / maxPerRow);
  const perRow = Math.ceil(total / rows);

  const blockWidth = perRow * pitchX + (rows > 1 ? pitchX / 2 : 0) - GAP;
  const blockHeight = (rows - 1) * pitchY + height;

  return (
    <div ref={containerRef} className="w-full">
      <ul className="relative mx-auto" style={{ width: blockWidth, height: blockHeight }}>
        {certifications.map((certification, index) => {
          const row = Math.floor(index / perRow);
          const column = index % perRow;
          return (
            <li
              key={`${certification.name}-${certification.level}`}
              className="absolute"
              style={{ left: column * pitchX + (row % 2 ? pitchX / 2 : 0), top: row * pitchY }}
            >
              <CertificationTile certification={certification} width={width} height={height} />
            </li>
          );
        })}
      </ul>
    </div>
  );
};

const Certifications = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useInView(sectionRef, { threshold: 0.1 });
  const { lang, t } = useLanguage();

  return (
    <section id="certifications" ref={sectionRef} className="py-20 bg-deep relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={t.certifications.title}>{t.certifications.intro}</SectionHeader>

        <div className="grid gap-8 lg:grid-cols-[4fr_7fr]">
          {tracks.map((track, index) => {
            const earned = track.certifications.filter((certification) => certification.valid);

            return (
              <div
                key={track.name}
                className={`bg-surface p-4 sm:p-6 rounded-lg shadow-lg ${track.wide ? 'lg:col-span-2' : ''} ${revealClasses(isVisible)}`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-8 border-b border-accent/20 pb-3">
                  {track.icon}
                  <div className="min-w-0">
                    <h3 className="text-xl font-semibold text-ink-bright">{track.name}</h3>
                    <p className="text-ink-muted text-sm">{track.issuer}</p>
                  </div>
                  <span className="ml-auto text-sm text-ink-muted whitespace-nowrap">
                    <span className="text-ink-link font-semibold">{earned.length}</span>
                    {t.certifications.ofTotalEarned(track.certifications.length)}
                  </span>
                </div>

                <Honeycomb certifications={track.certifications} />

                {earned.length > 0 && (
                  <p className="mt-6 text-center text-xs text-ink-muted">
                    <span className="text-ink-faint">{t.certifications.earnedList}</span>
                    {earned
                      .map(({ name, valid }) => `${name} (${valid && formatMonthRange(valid, lang)})`)
                      .join(' · ')}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
