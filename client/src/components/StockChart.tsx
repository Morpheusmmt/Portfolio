import type { Lang } from "../content";
import { content } from "../content";

// Estoque diário de um item fictício: cai até zerar (ruptura), recebe reposição
// e, na segunda vez, é reposto antes de chegar ao estoque de segurança.
const stock = [48, 45, 40, 37, 31, 27, 22, 18, 12, 7, 3, 0, 0, 0, 60, 56, 51, 47, 42, 38, 33, 29, 24, 19, 58, 54, 49, 45, 40, 36];
const SAFETY = 15;

const W = 600;
const H = 300;
const PAD = { top: 24, right: 16, bottom: 36, left: 40 };
const MAX = 64;

const x = (i: number) => PAD.left + (i / (stock.length - 1)) * (W - PAD.left - PAD.right);
const y = (v: number) => PAD.top + (1 - v / MAX) * (H - PAD.top - PAD.bottom);

// Linha em degraus: o estoque muda de um dia para o outro, não de forma contínua.
const path = stock
  .map((v, i) => (i === 0 ? `M${x(0)},${y(v)}` : `H${x(i)} V${y(v)}`))
  .join(" ");

const ruptureStart = stock.indexOf(0);
const ruptureEnd = stock.lastIndexOf(0) + 1;

export default function StockChart({ lang }: { lang: Lang }) {
  const t = content[lang].hero;

  return (
    <figure className="chart">
      <figcaption className="chart-title">{t.chartTitle}</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t.chartTitle}>
        {[0, 20, 40, 60].map((v) => (
          <g key={v}>
            <line className="grid" x1={PAD.left} x2={W - PAD.right} y1={y(v)} y2={y(v)} />
            <text className="tick" x={PAD.left - 10} y={y(v) + 4} textAnchor="end">
              {v}
            </text>
          </g>
        ))}
        {[0, 20, 29].map((d) => (
          <text key={d} className="tick" x={x(d)} y={H - 12} textAnchor="middle">
            {d + 1}
          </text>
        ))}

        <rect
          className="rupture-band"
          x={x(ruptureStart)}
          y={PAD.top}
          width={x(ruptureEnd) - x(ruptureStart)}
          height={H - PAD.top - PAD.bottom}
        />

        <line className="safety" x1={PAD.left} x2={W - PAD.right} y1={y(SAFETY)} y2={y(SAFETY)} />
        <text className="safety-label" x={PAD.left + 6} y={y(SAFETY) + 16} textAnchor="start">
          {t.safety}
        </text>

        <path className="stock-line" d={path} pathLength={1} />

        <g className="annotation">
          <circle className="rupture-dot" cx={x(ruptureStart)} cy={y(0)} r={6} />
          <text className="rupture-label" x={(x(ruptureStart) + x(ruptureEnd)) / 2} y={H - 12} textAnchor="middle">
            {t.rupture}
          </text>
          <text className="restock-label" x={x(ruptureEnd) + 10} y={y(34)}>
            {t.restock}
          </text>
        </g>
      </svg>
    </figure>
  );
}
