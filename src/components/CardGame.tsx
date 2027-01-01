import Image from "next/image";
import { BEATS, ELEMENT_COLOR, ELEMENT_ORDER } from "@/lib/characters";

const C = 160;
const R = 112;
const NODE = 31;
const nodes = ELEMENT_ORDER.map((el, i) => {
  const a = ((-90 + i * 72) * Math.PI) / 180;
  return { el, x: C + R * Math.cos(a), y: C + R * Math.sin(a) };
});

function ElementCycle() {
  const at = Object.fromEntries(nodes.map((n) => [n.el, n]));
  const arrows = nodes.flatMap(({ el }) =>
    BEATS[el].map((target, k) => {
      const a = at[el];
      const b = at[target];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.hypot(dx, dy);
      const ux = dx / len;
      const uy = dy / len;
      return {
        key: `${el}-${target}`,
        inner: k === 1,
        x1: a.x + ux * (NODE + 4),
        y1: a.y + uy * (NODE + 4),
        x2: b.x - ux * (NODE + 7),
        y2: b.y - uy * (NODE + 7),
      };
    })
  );
  const summary = ELEMENT_ORDER.map((el) => `${el} beats ${BEATS[el].join(" and ")}`).join(". ");

  return (
    <svg viewBox="0 0 320 320" className="h-auto w-full max-w-[300px]" role="img" aria-labelledby="cycle-title">
      <title id="cycle-title">{`Element cycle. ${summary}.`}</title>
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="#f1ece2" />
        </marker>
      </defs>
      {arrows.map((a) => (
        <line
          key={a.key}
          x1={a.x1}
          y1={a.y1}
          x2={a.x2}
          y2={a.y2}
          stroke="#f1ece2"
          strokeWidth={a.inner ? 2 : 2.4}
          strokeDasharray={a.inner ? "2 5" : undefined}
          strokeLinecap="round"
          opacity={a.inner ? 0.9 : 1}
          markerEnd="url(#arrow)"
        />
      ))}
      {nodes.map(({ el, x, y }) => (
        <g key={el}>
          <circle cx={x + 4} cy={y + 4} r={NODE} fill="#0c0a1a" />
          <circle cx={x} cy={y} r={NODE} fill={ELEMENT_COLOR[el]} stroke="#0c0a1a" strokeWidth="3" />
          <text
            x={x}
            y={y + 5}
            textAnchor="middle"
            fill="#0c0a1a"
            style={{ font: `850 ${el.length > 6 ? 12.5 : 14.5}px 'Archivo Variable', sans-serif`, fontStretch: "68%" }}
          >
            {el}
          </text>
        </g>
      ))}
    </svg>
  );
}

const steps = [
  "Bring a hand of five Rift Cards. Your wallet's card is always one of them.",
  "Play a card each turn. The element cycle decides the clash, and edge numbers break ties.",
  "Win the round by holding more of the board. Casual games are best of three, ranked is best of five.",
];

export function CardGame() {
  return (
    <section id="duels" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-start gap-16 px-5 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div className="relative">
          <div className="panel aspect-square -rotate-1">
            <Image
              src="/art/crew.webp"
              alt="Three heroes standing together under a blue sky"
              fill
              sizes="(min-width: 1024px) 600px, 95vw"
              className="object-cover"
            />
          </div>
          <span className="display absolute -right-2 top-8 rotate-6 border-[3px] border-abyss bg-brass px-5 py-2 text-[2rem] text-abyss shadow-[5px_5px_0_var(--abyss)] sm:-right-6">
            Coming soon
          </span>
          <div className="panel panel-sm halftone mx-auto mt-8 grid w-full max-w-[320px] place-items-center bg-night p-4 sm:absolute sm:-bottom-10 sm:-right-8 sm:mt-0 sm:w-[300px]">
            <ElementCycle />
            <p className="mt-1 text-center text-sm text-muted">Every element beats two and loses to two.</p>
            <ul className="mt-3 w-full space-y-1 border-t-2 border-abyss pt-3 text-[0.85rem]">
              {ELEMENT_ORDER.map((el) => (
                <li key={el} className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rotate-45 border border-abyss" style={{ background: ELEMENT_COLOR[el] }} aria-hidden />
                  <span className="font-semibold">{el}</span>
                  <span className="text-muted">beats {BEATS[el].join(" and ")}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="max-w-xl sm:pt-16 lg:pt-4">
          <h2 className="display text-[clamp(2.8rem,6vw,4.75rem)]">Duels open next</h2>
          <p className="mt-6 text-lg text-muted">
            A head-to-head card game where elements matter more than luck. Rules are still in playtesting,
            and this is where they stand today.
          </p>

          <ol className="mt-10 space-y-6">
            {steps.map((s, i) => (
              <li key={i} className="flex gap-5">
                <span className="display num grid h-12 w-12 shrink-0 place-items-center border-2 border-paper text-2xl">
                  {i + 1}
                </span>
                <p className="pt-2 text-[1.05rem]">{s}</p>
              </li>
            ))}
          </ol>

          <div className="panel panel-sm mt-12 bg-night p-6">
            <p className="display text-[2rem]">Your card is your ticket</p>
            <p className="mt-2 text-muted">
              Early access will go to active Ink wallets. Read yours to see where your card stands.
            </p>
            <a href="#wrapped" className="btn btn-brass mt-5">
              Read my wallet
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
