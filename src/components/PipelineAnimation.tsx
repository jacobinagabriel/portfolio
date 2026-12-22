import { useEffect, useState } from 'react';
import { LANG_TAG } from '../i18n/lang';
import { useLanguage } from '../i18n/useLanguage';

// The hero illustration: a small data platform drawn as a DAG. Records leave
// three sources, land in a lakehouse that refines them through the medallion
// layers, get named as business metrics in a semantic layer, and come out the
// other side as a dashboard and a KPI trend.
//
// Motion is SMIL (packets riding the edges, layers lighting up) plus a CSS
// dash flow on the edges. Neither respects prefers-reduced-motion on its own,
// so the SMIL elements are only rendered when motion is allowed and the CSS
// is switched off in animations.css.

// Theme colours, mirrored from tailwind.config.js: SVG attributes can't take classes
const C = {
  surface: '#293b1f',
  raised: '#3d4c34',
  accent: '#d08544',
  link: '#eda468',
  warm: '#e0b49c',
  bright: '#f0e7d9',
  muted: '#b8c4ae',
  faint: '#8d9a83',
};

const SOURCES = [
  { id: 'postgres', y: 100 },
  { id: 'api', y: 180 },
  { id: 'events', y: 260 },
] as const;

// Where each source edge meets the lakehouse wall
const INLET_Y = [150, 180, 210];

const OUTPUTS = [
  { id: 'dash', y: 130 },
  { id: 'kpi', y: 250 },
] as const;

// Medallion layers, top to bottom in the order data is refined
const LAYERS = [
  { name: 'bronze', y: 128, fill: '#a0612c' },
  { name: 'silver', y: 168, fill: '#8d9a83' },
  { name: 'gold', y: 208, fill: '#d9a441' },
];

// Metrics defined in the semantic layer, lighting up in turn as gold data arrives
const METRICS = ['revenue', 'margin', 'churn', 'ltv'];

const CYCLE = 3; // seconds for one record to cross from source to serving

const sourcePath = (y: number, i: number) => `M100,${y} C125,${y} 122,${INLET_Y[i]} 145,${INLET_Y[i]}`;
const semanticPath = 'M255,180 L283,180';
const outputPath = (y: number) => `M359,180 C378,180 376,${y} 396,${y}`;

function usePrefersReducedMotion(): boolean {
  const query = '(prefers-reduced-motion: reduce)';
  const [reduced, setReduced] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setReduced(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

// A ticking "rows loaded" figure for the status line
function useRowCounter(running: boolean): number {
  const [rows, setRows] = useState(1_284_032);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setRows((r) => r + 137 + Math.floor(Math.random() * 420)), 180);
    return () => window.clearInterval(id);
  }, [running]);

  return rows;
}

// A record travelling along an edge, fading in at the start and out at the end
const Packet = ({ path, begin, dur, r = 3 }: { path: string; begin: number; dur: number; r?: number }) => (
  <circle r={r} fill={C.link} opacity="0">
    <animateMotion dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" path={path} />
    <animate
      attributeName="opacity"
      dur={`${dur}s`}
      begin={`${begin}s`}
      repeatCount="indefinite"
      values="0;1;1;0"
      keyTimes="0;0.15;0.85;1"
    />
  </circle>
);

const PipelineAnimation = () => {
  const { t, lang } = useLanguage();
  const motion = !usePrefersReducedMotion();
  const rows = useRowCounter(motion);
  const copy = t.hero.pipeline;

  return (
    <svg viewBox="0 0 480 360" className="w-full h-auto" role="img" aria-label={copy.label}>
      <defs>
        <pattern id="pipeline-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill={C.raised} />
        </pattern>
        {/* Fades the dot grid out toward the edges so it has no hard border */}
        <radialGradient id="pipeline-fade">
          <stop offset="55%" stopColor="#fff" />
          <stop offset="100%" stopColor="#000" />
        </radialGradient>
        <mask id="pipeline-grid-mask">
          <rect width="480" height="360" fill="url(#pipeline-fade)" />
        </mask>
        <radialGradient id="pipeline-glow">
          <stop offset="0%" stopColor={C.accent} stopOpacity="0.18" />
          <stop offset="100%" stopColor={C.accent} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="480" height="360" fill="url(#pipeline-grid)" opacity="0.6" mask="url(#pipeline-grid-mask)" />
      <circle cx="240" cy="190" r="180" fill="url(#pipeline-glow)" />

      {/* Column headers */}
      <g fontFamily="Roboto Mono, monospace" fontSize="10" fill={C.faint} letterSpacing="1.5" textAnchor="middle">
        <text x="58" y="58">{copy.sources.toUpperCase()}</text>
        <text x="200" y="58">{copy.lakehouse.toUpperCase()}</text>
        <text x="321" y="58">{copy.semantic.toUpperCase()}</text>
        <text x="438" y="58">{copy.serving.toUpperCase()}</text>
      </g>

      {/* Edges: a faint track with a dashed flow on top */}
      <g fill="none" strokeLinecap="round">
        {SOURCES.map((s, i) => (
          <g key={s.id}>
            <path d={sourcePath(s.y, i)} stroke={C.raised} strokeWidth="2" />
            <path d={sourcePath(s.y, i)} stroke={C.accent} strokeOpacity="0.55" strokeWidth="1.5" className="pipeline-flow" />
          </g>
        ))}
        <path d={semanticPath} stroke={C.raised} strokeWidth="2" />
        <path d={semanticPath} stroke={C.accent} strokeOpacity="0.55" strokeWidth="1.5" className="pipeline-flow" />
        {OUTPUTS.map((o) => (
          <g key={o.id}>
            <path d={outputPath(o.y)} stroke={C.raised} strokeWidth="2" />
            <path d={outputPath(o.y)} stroke={C.accent} strokeOpacity="0.55" strokeWidth="1.5" className="pipeline-flow" />
          </g>
        ))}
      </g>

      {/* Sources */}
      <g fontFamily="Roboto Mono, monospace" fontSize="10.5" fill={C.muted}>
        {SOURCES.map((s) => (
          <g key={s.id}>
            <rect x="16" y={s.y - 17} width="84" height="34" rx="6" fill={C.surface} stroke={C.raised} />
            <text x="43" y={s.y + 4}>{s.id}</text>
          </g>
        ))}

        {/* postgres: a tiny database cylinder */}
        <g stroke={C.link} strokeWidth="1.2" fill="none">
          <ellipse cx="32" cy="94" rx="6" ry="2.2" />
          <path d="M26,94 v11 a6,2.2 0 0 0 12,0 v-11" />
          <path d="M26,99.5 a6,2.2 0 0 0 12,0" />
        </g>
        {/* api: braces */}
        <text x="25" y="184" fill={C.link} fontSize="12">{'{}'}</text>
        {/* events: a stream of bars */}
        <g fill={C.link}>
          {[0, 1, 2, 3].map((k) => (
            <rect key={k} x={26 + k * 3.5} y={260 - [3, 6, 4, 7][k]} width="2" height={[3, 6, 4, 7][k] * 2} rx="1">
              {motion && (
                <animate
                  attributeName="opacity"
                  values="0.3;1;0.3"
                  dur="1.2s"
                  begin={`${-k * 0.3}s`}
                  repeatCount="indefinite"
                />
              )}
            </rect>
          ))}
        </g>
      </g>

      {/* Lakehouse: a cylinder with the medallion layers inside */}
      <path d="M145,110 v140 a55,14 0 0 0 110,0 v-140" fill={C.surface} stroke={C.accent} strokeOpacity="0.5" />
      <ellipse cx="200" cy="110" rx="55" ry="14" fill={C.raised} stroke={C.accent} strokeOpacity="0.5" />

      {LAYERS.map((layer, i) => (
        <g key={layer.name}>
          <path
            d={`M150,${layer.y} a50,12 0 0 0 100,0 v26 a50,12 0 0 1 -100,0 z`}
            fill={layer.fill}
            opacity="0.35"
          >
            {motion && (
              <animate
                attributeName="opacity"
                values="0.3;0.9;0.3;0.3"
                keyTimes="0;0.12;0.4;1"
                dur={`${CYCLE}s`}
                // Each layer lights up a beat after the one above it, as a record is refined
                begin={`${i * 0.35}s`}
                repeatCount="indefinite"
              />
            )}
          </path>
          <text
            x="200"
            y={layer.y + 29}
            textAnchor="middle"
            fontFamily="Roboto Mono, monospace"
            fontSize="10"
            letterSpacing="1"
            fill={C.bright}
          >
            {layer.name}
          </text>
        </g>
      ))}

      {/* Semantic layer: the gold tables named as governed business metrics */}
      <rect x="283" y="112" width="76" height="136" rx="6" fill={C.surface} stroke={C.accent} strokeOpacity="0.5" />
      {METRICS.map((metric, i) => (
        <g key={metric}>
          <rect x="290" y={124 + i * 30} width="62" height="22" rx="4" fill={C.accent} fillOpacity="0.12">
            {motion && (
              <animate
                attributeName="fill-opacity"
                values="0.12;0.45;0.12;0.12"
                keyTimes="0;0.12;0.4;1"
                dur={`${CYCLE}s`}
                // Picks up where the gold layer leaves off
                begin={`${1.05 + i * 0.3}s`}
                repeatCount="indefinite"
              />
            )}
          </rect>
          <text x="295" y={139 + i * 30} fontFamily="Roboto Mono, monospace" fontSize="9.5" fill={C.bright}>
            <tspan fill={C.link} fontStyle="italic">ƒ</tspan> {metric}
          </text>
        </g>
      ))}

      {/* Serving: a bar-chart dashboard */}
      <rect x="396" y="96" width="84" height="68" rx="6" fill={C.surface} stroke={C.raised} />
      <g fill={C.accent}>
        {[22, 34, 16, 40].map((h, k) => (
          <rect key={k} x={408 + k * 17} y={154 - h} width="10" height={h} rx="1.5">
            {motion && (
              <>
                <animate
                  attributeName="height"
                  values={`${h};${h * 0.55};${h}`}
                  dur={`${CYCLE * 1.5}s`}
                  begin={`${-k * 0.6}s`}
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="y"
                  values={`${154 - h};${154 - h * 0.55};${154 - h}`}
                  dur={`${CYCLE * 1.5}s`}
                  begin={`${-k * 0.6}s`}
                  repeatCount="indefinite"
                />
              </>
            )}
          </rect>
        ))}
      </g>
      <line x1="404" y1="154.5" x2="474" y2="154.5" stroke={C.faint} strokeWidth="1" />

      {/* Serving: a KPI trend line that redraws itself */}
      <rect x="396" y="226" width="84" height="48" rx="6" fill={C.surface} stroke={C.raised} />
      <polyline
        points="406,262 420,256 432,259 444,248 456,251 470,238"
        fill="none"
        stroke={C.warm}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength="1"
        strokeDasharray="1"
        className="pipeline-draw"
      />
      <circle cx="470" cy="238" r="2.5" fill={C.warm} />

      {/* Records in flight */}
      {motion && (
        <g>
          {SOURCES.map((s, i) => (
            <g key={s.id}>
              <Packet path={sourcePath(s.y, i)} dur={CYCLE / 2} begin={-i * 0.5} />
              <Packet path={sourcePath(s.y, i)} dur={CYCLE / 2} begin={-i * 0.5 - CYCLE / 4} r={2} />
            </g>
          ))}
          <Packet path={semanticPath} dur={CYCLE / 4} begin={0} />
          <Packet path={semanticPath} dur={CYCLE / 4} begin={-CYCLE / 8} r={2} />
          {OUTPUTS.map((o, i) => (
            <g key={o.id}>
              <Packet path={outputPath(o.y)} dur={CYCLE / 2} begin={-i * 0.7} />
              <Packet path={outputPath(o.y)} dur={CYCLE / 2} begin={-i * 0.7 - CYCLE / 4} r={2} />
            </g>
          ))}
        </g>
      )}

      {/* Status line, like the tail of a job log */}
      <g fontFamily="Roboto Mono, monospace" fontSize="10.5">
        <circle cx="22" cy="321" r="3.5" fill="#7fbf6a">
          {motion && <animate attributeName="opacity" values="1;0.35;1" dur="2s" repeatCount="indefinite" />}
        </circle>
        <text x="32" y="325" fill={C.muted}>
          {copy.status}
          <tspan fill={C.faint}> · </tspan>
          <tspan fill={C.link}>{rows.toLocaleString(LANG_TAG[lang])}</tspan>
          <tspan fill={C.faint}> {copy.rows}</tspan>
        </text>
      </g>
    </svg>
  );
};

export default PipelineAnimation;
