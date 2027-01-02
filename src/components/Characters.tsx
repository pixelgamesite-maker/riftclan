"use client";

import Image from "next/image";
import { useState } from "react";
import { CLANS, ELEMENT_COLOR, ELEMENT_ORDER, characters } from "@/lib/characters";

export function Characters() {
  const [active, setActive] = useState(0);
  const c = characters[active];

  return (
    <section id="clans" className="relative scroll-mt-20 border-t-2 border-abyss bg-night/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-xl" data-reveal="left">
            <h2 className="display text-[clamp(2.8rem,6vw,4.75rem)]">Five clans, one rift</h2>
            <p className="mt-5 text-lg text-muted">
              Each hero belongs to a clan, and each clan fights with one element. Your wallet draws one of
              them.
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Clans and their elements">
            {ELEMENT_ORDER.map((el) => (
              <li key={el} className="inline-flex items-center gap-2 text-[0.95rem]">
                <span className="h-3 w-3 rotate-45 border border-abyss" style={{ background: ELEMENT_COLOR[el] }} aria-hidden />
                <span className="font-semibold">{CLANS[el]}</span>
                <span className="text-muted">{el}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          {/* spotlight */}
          <figure className="relative" data-reveal="left">
            <div className="panel aspect-[4/3.4]">
              <Image
                key={c.slug}
                src={c.image}
                alt={c.name}
                fill
                sizes="(min-width: 1024px) 720px, 95vw"
                className="object-cover"
                style={{ objectPosition: c.focus }}
              />
            </div>
            <figcaption className="panel panel-sm relative -mt-16 ml-5 mr-10 bg-paper p-5 text-abyss sm:ml-10 sm:max-w-md" aria-live="polite">
              <div className="flex items-center gap-3">
                <span className="h-3.5 w-3.5 rotate-45 border-2 border-abyss" style={{ background: ELEMENT_COLOR[c.element] }} aria-hidden />
                <span className="text-sm font-semibold text-abyss/70">
                  {c.clan} clan, {c.element}
                </span>
              </div>
              <p className="display mt-2 text-[2.6rem] text-abyss">{c.name}</p>
              <p className="lore mt-2 text-lg text-abyss/85">{c.lore}</p>
            </figcaption>
          </figure>

          {/* roster */}
          <ul className="grid content-start gap-3" aria-label="Heroes" data-reveal="right">
            {characters.map((ch, i) => {
              const on = i === active;
              return (
                <li key={ch.slug}>
                  <button
                    onClick={() => setActive(i)}
                    aria-pressed={on}
                    className={`group flex w-full items-center gap-4 border-2 p-2 pr-4 text-left transition-[background-color,border-color,transform] duration-150 ${
                      on
                        ? "translate-x-1 border-paper bg-night shadow-[5px_5px_0_var(--abyss)]"
                        : "border-transparent hover:border-paper/25 hover:bg-night/60"
                    }`}
                  >
                    <span className="relative h-14 w-14 shrink-0 overflow-hidden border-2 border-abyss">
                      <Image src={ch.image} alt="" fill sizes="56px" className="object-cover" style={{ objectPosition: ch.focus }} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="display block text-[1.6rem] leading-none">{ch.name}</span>
                      <span className="mt-1 block text-sm text-muted">{ch.clan}</span>
                    </span>
                    <span
                      className="h-3 w-3 rotate-45 border border-abyss"
                      style={{ background: ELEMENT_COLOR[ch.element] }}
                      aria-label={ch.element}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
