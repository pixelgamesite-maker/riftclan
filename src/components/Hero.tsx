"use client";

import Image from "next/image";
import { useRef } from "react";
import { Status } from "./Status";

type PanelSpec = {
  src: string;
  alt: string;
  className: string;
  depth: number;
  focus?: string;
  caption?: string;
};

const panels: PanelSpec[] = [
  {
    src: "/art/fox-spirit.webp",
    alt: "A boy in red robes walking beside a giant nine-tailed fox",
    className: "left-[2%] top-0 w-[94%] aspect-[3/1] -rotate-2 z-10",
    depth: 10,
    focus: "30% 40%",
  },
  {
    src: "/art/street-runner.webp",
    alt: "A red-haired kid in an orange vest against a graffiti wall",
    className: "left-0 top-[30%] w-[46%] aspect-[4/5] rotate-2 z-20",
    depth: 18,
    focus: "55% 30%",
  },
  {
    src: "/art/beast-rider.webp",
    alt: "A rider on a snarling wolf facing a polar bear in the snow",
    className: "right-0 top-[27%] w-[52%] aspect-square -rotate-[1.5deg] z-10",
    depth: 14,
    focus: "30% 50%",
    caption: "Frost Rider of Tidewater",
  },
  {
    src: "/art/swamp-scout.webp",
    alt: "A scout crouched on a rock in a lily pond, sheltering under a leaf",
    className: "left-[30%] top-[68%] w-[40%] aspect-square rotate-3 z-30",
    depth: 26,
    focus: "50% 45%",
  },
];

export function Hero() {
  const stage = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = stage.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--px", x.toFixed(3));
    el.style.setProperty("--py", y.toFixed(3));
  };
  const onLeave = () => {
    stage.current?.style.setProperty("--px", "0");
    stage.current?.style.setProperty("--py", "0");
  };

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 lg:pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
        <div className="relative z-10 max-w-xl" data-reveal="left">
          <p className="mb-6 inline-flex items-center gap-2 border-2 border-paper/20 bg-night/70 px-3 py-1.5 text-sm text-muted">
            <span className="h-2 w-2 rotate-45 bg-violet" aria-hidden />
            A clan universe on Ink
          </p>
          <h1 className="display text-[clamp(3.6rem,9vw,7.25rem)] text-paper">
            Your trades leave ink.
          </h1>
          <p className="mt-7 max-w-md text-lg text-muted">
            Rift Clans reads your wallet on Ink and draws it as a card. Share it now, grow it with
            Evolution, and fight with it when Duels open.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#wrapped" className="btn btn-brass">
              Read my wallet
            </a>
            <a href="#ecosystem" className="btn btn-ghost">
              See what&apos;s coming
            </a>
          </div>
          <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.95rem] text-muted">
            <li className="flex items-center gap-2.5">
              <Status kind="live" tilt={false} /> Rift Card
            </li>
            <li className="flex items-center gap-2.5">
              <Status kind="next" tilt={false} /> Genesis mint
            </li>
            <li className="flex items-center gap-2.5">
              <Status kind="next" tilt={false} /> Duels
            </li>
          </ul>
        </div>

        <div
          ref={stage}
          data-scroll
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          className="relative mx-auto aspect-[1/1.02] w-full max-w-[640px]"
          style={{ ["--px" as string]: 0, ["--py" as string]: 0, ["--p" as string]: 0.3 }}
        >
          {panels.map((p, i) => (
            <figure
              key={p.src}
              data-reveal="pop"
              className={`panel absolute ${p.className}`}
              style={{
                ["--d" as string]: `${150 + i * 120}ms`,
                translate: `calc(var(--px) * ${p.depth}px) calc(var(--py) * ${p.depth}px + (var(--p) - 0.3) * ${-p.depth * 6}px)`,
                transition:
                  "translate 300ms cubic-bezier(.2,.7,.3,1), opacity 500ms ease var(--d), transform 700ms cubic-bezier(0.2,0.9,0.25,1.15) var(--d)",
              }}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                priority={i < 2}
                sizes="(min-width: 1024px) 600px, 90vw"
                className="object-cover"
                style={{ objectPosition: p.focus }}
              />
              {p.caption && (
                <figcaption className="lore absolute right-2 top-2 whitespace-nowrap border-2 border-abyss bg-paper px-2 py-0.5 text-[0.78rem] text-abyss sm:right-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-[0.95rem]">
                  {p.caption}
                </figcaption>
              )}
            </figure>
          ))}
          {/* burst behind the stack */}
          <div
            aria-hidden
            className="halftone absolute -inset-6 -z-10 rounded-full opacity-70 [mask-image:radial-gradient(closest-side,black,transparent)]"
          />
        </div>
      </div>
    </section>
  );
}
