import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Status, type StatusKind } from "./Status";

type Item = {
  href: string;
  title: string;
  body: string;
  status: StatusKind;
  image: string;
  focus?: string;
  span: string;
  aspect: string;
};

const items: Item[] = [
  {
    href: "#clans",
    title: "Genesis heroes",
    body: "The collection. Five clans, 120 hand-drawn traits and ten one of ones. Holding a hero is your membership for everything else on this page.",
    status: "next",
    image: "/art/crew.webp",
    focus: "50% 35%",
    span: "lg:col-span-3",
    aspect: "aspect-[16/9]",
  },
  {
    href: "#wrapped",
    title: "Rift Card",
    body: "Read any Ink wallet and get a trading card drawn from its real activity. Download it, post it, compare it.",
    status: "live",
    image: "/art/dark-scholar.webp",
    focus: "50% 30%",
    span: "lg:col-span-3",
    aspect: "aspect-[16/9]",
  },
  {
    href: "#pass",
    title: "Volume Pass",
    body: "Your trading volume on Ink becomes a tiered pass. It sets allowlist priority and who gets in first.",
    status: "next",
    image: "/art/street-runner.webp",
    focus: "55% 30%",
    span: "lg:col-span-2",
    aspect: "aspect-[4/3]",
  },
  {
    href: "#evolution",
    title: "Rift Evolution",
    body: "Every active Ink wallet gets a newborn hero. Use Ink apps to feed it and it grows up with you.",
    status: "planned",
    image: "/art/swamp-scout.webp",
    focus: "50% 45%",
    span: "lg:col-span-2",
    aspect: "aspect-[4/3]",
  },
  {
    href: "#duels",
    title: "Duels",
    body: "Five-element card battles, best of three or five. Your wallet's card is always in your hand.",
    status: "next",
    image: "/art/beast-rider.webp",
    focus: "25% 50%",
    span: "lg:col-span-2",
    aspect: "aspect-[4/3]",
  },
];

const flow = ["Genesis hero", "Rift Card", "Volume Pass", "Evolution", "Duels", "Leaderboards"];

export function Ecosystem() {
  return (
    <section id="ecosystem" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl" data-reveal="left">
          <h2 className="display text-[clamp(2.8rem,6vw,4.75rem)]">One hero, one wallet, five ways to play</h2>
          <p className="mt-5 text-lg text-muted">
            Everything in Rift Clans runs on the same thing: what your wallet actually does on Ink. Here is
            what&apos;s live today and what&apos;s being built.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {items.map((it, i) => (
            <li
              key={it.title}
              data-reveal
              className={it.span}
              style={{ ["--d" as string]: `${(i % 3) * 110}ms`, ["--r" as string]: i % 2 ? "2deg" : "-2deg" }}
            >
              <a
                href={it.href}
                className="group panel block h-full bg-night transition-[translate,box-shadow] duration-150 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[12px_12px_0_var(--abyss)]"
              >
                <div className={`relative ${it.aspect} overflow-hidden border-b-[3px] border-paper`}>
                  <Image
                    src={it.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 640px, 95vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ objectPosition: it.focus }}
                  />
                  <span className="absolute right-3 top-3">
                    <Status kind={it.status} />
                  </span>
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="display text-[2.1rem]">{it.title}</h3>
                  <p className="mt-2 text-muted">{it.body}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-semibold text-violet transition-colors group-hover:text-brass">
                    How it works <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>

        {/* How it connects */}
        <div className="panel panel-sm halftone mt-10 bg-night p-6 sm:p-8" data-reveal style={{ ["--r" as string]: "1deg" }}>
          <p className="display text-[1.9rem]">How it connects</p>
          <p className="mt-1 max-w-2xl text-muted">
            Your hero is the identity, your wallet is the engine. Activity feeds the card, the card sets your
            pass, the pass opens the game, and the game feeds back into your rank.
          </p>
          <ol className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-3">
            {flow.map((f, i) => (
              <li key={f} className="flex items-center gap-2">
                <span
                  className={`border-2 px-3.5 py-2 font-semibold ${
                    i === flow.length - 1 ? "border-abyss bg-brass text-abyss" : "border-paper/40 bg-ink"
                  }`}
                  style={{ fontStretch: "88%" }}
                >
                  {f}
                </span>
                {i < flow.length - 1 && <ArrowRight className="h-4 w-4 text-brass" aria-hidden />}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
