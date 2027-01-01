import Image from "next/image";
import { BEATS, ELEMENT_COLOR, type Element } from "@/lib/characters";

const ring: { el: Element; x: number; y: number }[] = [
  { el: "Water", x: 160, y: 46 },
  { el: "Fire", x: 274, y: 160 },
  { el: "Earth", x: 160, y: 274 },
  { el: "Wind", x: 46, y: 160 },
];

function ElementCycle() {
  const pos = Object.fromEntries(ring.map((r) => [r.el, r]));
  return (
    <svg viewBox="0 0 320 320" className="h-auto w-full max-w-[300px]" role="img" aria-labelledby="cycle-title">
      <title id="cycle-title">
        Element cycle: Water beats Fire, Fire beats Earth, Earth beats Wind, Wind beats Water.
      </title>
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#f1ece2" />
        </marker>
      </defs>
      {ring.map(({ el }) => {
        const a = pos[el];
        const b = pos[BEATS[el]];
        // curve outward around the ring
        const mx = (a.x + b.x) / 2 + (a.y + b.y) / 2 - 160 - 0;
        const my = (a.y + b.y) / 2 - ((a.x + b.x) / 2 - 160);
        const cx = 160 + (mx - 160) * 1.2;
        const cy = 160 + (my - 160) * 1.2;
        const k = 0.34;
        const sx = a.x + (b.x - a.x) * k * 0.55;
        const sy = a.y + (b.y - a.y) * k * 0.55;
        const ex = b.x - (b.x - a.x) * k * 0.55;
        const ey = b.y - (b.y - a.y) * k * 0.55;
        return (
          <path
            key={el}
            d={`M${sx} ${sy} Q${cx} ${cy} ${ex} ${ey}`}
            fill="none"
            stroke="#f1ece2"
            strokeWidth="2.5"
            strokeDasharray="1 7"
            strokeLinecap="round"
            markerEnd="url(#arrow)"
          />
        );
      })}
      {ring.map(({ el, x, y }) => (
        <g key={el}>
          <circle cx={x + 4} cy={y + 4} r="34" fill="#0c0a1a" />
          <circle cx={x} cy={y} r="34" fill={ELEMENT_COLOR[el]} stroke="#0c0a1a" strokeWidth="3" />
          <text
            x={x}
            y={y + 6}
            textAnchor="middle"
            fill="#0c0a1a"
            style={{ font: "850 17px 'Archivo Variable', sans-serif", fontStretch: "75%" }}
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
            <p className="mt-1 text-center text-sm text-muted">Arrows point at what each element beats.</p>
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
