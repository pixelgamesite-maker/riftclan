/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef, useState } from "react";
import { BEATS, ELEMENT_COLOR, characters, type Element } from "@/lib/characters";

const picks: { slug: string; element: Element; edges: [number, number, number, number] }[] = [
  { slug: "swamp-scout", element: "Water", edges: [6, 3, 7, 4] },
  { slug: "fox-spirit", element: "Fire", edges: [8, 5, 2, 6] },
  { slug: "dark-scholar", element: "Earth", edges: [4, 9, 5, 3] },
  { slug: "street-runner", element: "Lightning", edges: [7, 2, 8, 5] },
  { slug: "shadow-blade", element: "Wind", edges: [3, 6, 4, 10] },
];

const label = (n: number) => (n === 10 ? "A" : String(n));

export function FlipDeck() {
  const deck = useRef<HTMLUListElement>(null);
  const [flipped, setFlipped] = useState<boolean[]>(() => picks.map(() => false));
  const [hint, setHint] = useState(false);

  useEffect(() => {
    const el = deck.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: number[] = [];
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        // one wave: flip each card to its powers, then back, so people see both sides
        picks.forEach((_, i) => {
          timers.push(window.setTimeout(() => setFlipped((f) => f.map((v, j) => (j === i ? true : v))), 1100 + i * 160));
          timers.push(window.setTimeout(() => setFlipped((f) => f.map((v, j) => (j === i ? false : v))), 2700 + i * 160));
        });
        timers.push(window.setTimeout(() => setHint(true), 3600));
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  const toggle = (i: number) => setFlipped((f) => f.map((v, j) => (j === i ? !v : v)));

  return (
    <div>
      <ul
        ref={deck}
        data-reveal
        className="deck -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 pt-2 sm:mx-0 sm:justify-center sm:overflow-visible sm:px-0"
        aria-label="Example Duels hand"
      >
        {picks.map((p, i) => {
          const c = characters.find((x) => x.slug === p.slug)!;
          const color = ELEMENT_COLOR[p.element];
          const [t, l, r, b] = p.edges;
          return (
            <li
              key={p.slug}
              className="shrink-0 snap-center"
              style={{ ["--i" as string]: i, rotate: `${(i - 2) * 2.5}deg`, translate: `0 ${Math.abs(i - 2) * 10}px` }}
            >
              <button
                type="button"
                onClick={() => toggle(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setFlipped((f) => f.map((v, j) => (j === i ? true : v)))}
                onPointerLeave={(e) => e.pointerType === "mouse" && setFlipped((f) => f.map((v, j) => (j === i ? false : v)))}
                aria-pressed={flipped[i]}
                aria-label={`${c.name}, ${p.element}. ${flipped[i] ? "Showing powers" : "Showing art"}. Tap to flip.`}
                className="flip block h-[280px] w-[196px] text-left transition-[translate] duration-200 hover:-translate-y-3 sm:h-[300px] sm:w-[210px]"
                data-flipped={flipped[i]}
              >
                <span className="flip-inner block h-full w-full">
                  {/* front: art */}
                  <span className="flip-face block overflow-hidden rounded-[12px] border-[3px] border-abyss bg-brass p-[7px] shadow-[7px_7px_0_var(--abyss)]">
                    <span className="flex h-full flex-col overflow-hidden rounded-[6px] border-2 border-abyss bg-abyss">
                      <span className="flex items-center justify-between bg-night px-2.5 py-1.5">
                        <span className="display truncate text-[1.25rem] leading-none">{c.name}</span>
                        <span className="h-4 w-4 shrink-0 rotate-45 border-2 border-abyss" style={{ background: color }} />
                      </span>
                      <img src={c.image} alt="" className="min-h-0 flex-1 object-cover" style={{ objectPosition: c.focus }} />
                      <span className="bg-paper px-2.5 py-1.5 text-[0.75rem] font-semibold text-abyss">
                        {c.clan}, {p.element}
                      </span>
                    </span>
                  </span>
                  {/* back: powers */}
                  <span
                    className="flip-face flip-back flex flex-col overflow-hidden rounded-[12px] border-[3px] border-abyss p-4 text-abyss shadow-[7px_7px_0_var(--abyss)]"
                    style={{ background: color }}
                  >
                    <span className="display text-[1.9rem] leading-none">{p.element}</span>
                    <span className="mt-1 text-[0.8rem] font-semibold">Beats {BEATS[p.element].join(" and ")}</span>
                    <span className="halftone mx-auto mt-4 grid h-[7.5rem] w-[7.5rem] grid-cols-3 grid-rows-3 place-items-center rounded-md border-[3px] border-abyss bg-abyss text-paper">
                      <span />
                      <span className="display num text-[1.9rem]">{label(t)}</span>
                      <span />
                      <span className="display num text-[1.9rem]">{label(l)}</span>
                      <span className="h-2.5 w-2.5 rotate-45" style={{ background: color }} />
                      <span className="display num text-[1.9rem]">{label(r)}</span>
                      <span />
                      <span className="display num text-[1.9rem]">{label(b)}</span>
                      <span />
                    </span>
                    <span className="mt-auto text-center text-[0.75rem] font-semibold">Example powers</span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className={`mt-3 text-center text-[0.95rem] text-muted transition-opacity duration-500 ${hint ? "opacity-100" : "opacity-70"}`}>
        Hover or tap a card to flip it. The back shows its element and edge numbers.
      </p>
    </div>
  );
}
