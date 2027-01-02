import { FlipDeck } from "./FlipDeck";
import { Status } from "./Status";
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
    <section id="duels" className="relative scroll-mt-20 overflow-hidden border-y-2 border-abyss bg-night/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-2xl" data-reveal="left">
            <Status kind="next" />
            <h2 className="display mt-5 text-[clamp(2.8rem,6vw,4.75rem)]">Duels</h2>
            <p className="mt-5 text-lg text-muted">
              A head-to-head card game where elements matter more than luck. Flip a card and its powers are on
              the back. Rules are still being tuned, and this is where they stand today.
            </p>
          </div>
        </div>

        <div className="mt-14">
          <FlipDeck />
        </div>

        <div className="mt-20 grid items-start gap-14 lg:grid-cols-[auto_1fr] lg:gap-20">
          <div
            data-reveal="left"
            className="panel panel-sm halftone mx-auto grid w-full max-w-[340px] place-items-center bg-night p-5"
          >
            <ElementCycle />
            <p className="mt-1 text-center text-sm text-muted">Every element beats two and loses to two.</p>
            <ul className="mt-3 w-full space-y-1 border-t-2 border-abyss pt-3 text-[0.9rem]">
              {ELEMENT_ORDER.map((el) => (
                <li key={el} className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rotate-45 border border-abyss" style={{ background: ELEMENT_COLOR[el] }} aria-hidden />
                  <span className="font-semibold">{el}</span>
                  <span className="text-muted">beats {BEATS[el].join(" and ")}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="max-w-xl">
            <h3 className="display text-[2.4rem]" data-reveal>How a duel works</h3>
            <ol className="mt-8 space-y-6">
              {steps.map((st, i) => (
                <li key={i} className="flex gap-5" data-reveal style={{ ["--d" as string]: `${i * 110}ms` }}>
                  <span className="display num grid h-12 w-12 shrink-0 place-items-center border-2 border-paper text-2xl">
                    {i + 1}
                  </span>
                  <p className="pt-2 text-[1.05rem]">{st}</p>
                </li>
              ))}
            </ol>

            <div className="panel panel-sm mt-12 bg-night p-6" data-reveal>
              <p className="display text-[2rem]">Your card is your ticket</p>
              <p className="mt-2 text-muted">
                Early access goes by Volume Pass tier. Read your wallet to see where your card stands.
              </p>
              <a href="#wrapped" className="btn btn-brass mt-5">
                Read my wallet
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
