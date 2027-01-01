/* eslint-disable @next/next/no-img-element -- plain <img> so html-to-image can capture the card */
"use client";

import { forwardRef, useRef } from "react";
import { ELEMENT_COLOR, type Character } from "@/lib/characters";
import { edgeLabel } from "@/lib/ink";

export interface Edges {
  top: number;
  left: number;
  right: number;
  bottom: number;
}

interface Props {
  character: Character;
  edges: Edges | null;
  title: string;
  footer: string;
}

function ElementGlyph({ color }: { color: string }) {
  return (
    <span
      className="grid h-8 w-8 place-items-center rounded-full border-2 border-abyss"
      style={{ background: color }}
      aria-hidden
    >
      <span className="h-2.5 w-2.5 rotate-45 bg-abyss" />
    </span>
  );
}

export const RiftCard = forwardRef<HTMLDivElement, Props>(function RiftCard(
  { character, edges, title, footer },
  ref
) {
  const tilt = useRef<HTMLDivElement>(null);
  const color = ELEMENT_COLOR[character.element];
  const e = (n: number | undefined) => (n === undefined ? "?" : edgeLabel(n));

  const onMove = (ev: React.PointerEvent) => {
    const el = tilt.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (ev.clientX - r.left) / r.width;
    const y = (ev.clientY - r.top) / r.height;
    el.style.transform = `rotateY(${(x - 0.5) * 14}deg) rotateX(${(0.5 - y) * 14}deg)`;
    el.style.setProperty("--sx", `${x * 100}%`);
    el.style.setProperty("--sy", `${y * 100}%`);
  };
  const onLeave = () => {
    if (tilt.current) tilt.current.style.transform = "";
  };

  return (
    <div className="[perspective:1200px]" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div
        ref={tilt}
        className="relative transition-transform duration-200 ease-out [transform-style:preserve-3d]"
      >
        <div
          ref={ref}
          className="relative w-[320px] sm:w-[340px] select-none rounded-[14px] border-[3px] border-abyss bg-brass p-[10px] shadow-[10px_10px_0_var(--abyss)]"
        >
          <div className="rounded-[7px] border-2 border-abyss bg-abyss">
            {/* name bar */}
            <div className="flex items-center justify-between gap-3 rounded-t-[5px] bg-night px-3 py-2">
              <div className="min-w-0">
                <p className="display truncate text-[1.6rem] leading-none text-paper">{character.name}</p>
                <p className="mt-1 text-[0.78rem] text-muted" style={{ fontStretch: "90%" }}>
                  {character.clan} clan, {character.element}
                </p>
              </div>
              <ElementGlyph color={color} />
            </div>

            {/* art window with edge numbers */}
            <div className="relative aspect-[4/4.1] overflow-hidden border-y-2 border-abyss">
              <img
                src={character.image}
                alt={`${character.name} card art`}
                className={`h-full w-full object-cover ${edges ? "" : "brightness-[0.55] saturate-50"}`}
                style={{ objectPosition: character.focus }}
                crossOrigin="anonymous"
              />
              <div
                className="absolute left-2.5 top-2.5 grid h-[5.6rem] w-[5.6rem] grid-cols-3 grid-rows-3 place-items-center rounded-md border-2 border-abyss bg-abyss/85 text-paper"
                aria-label={
                  edges
                    ? `Edge numbers: top ${e(edges.top)}, left ${e(edges.left)}, right ${e(edges.right)}, bottom ${e(edges.bottom)}`
                    : "Edge numbers not read yet"
                }
              >
                <span />
                <span className="display num text-[1.55rem]">{e(edges?.top)}</span>
                <span />
                <span className="display num text-[1.55rem]">{e(edges?.left)}</span>
                <span className="h-2 w-2 rotate-45" style={{ background: color }} />
                <span className="display num text-[1.55rem]">{e(edges?.right)}</span>
                <span />
                <span className="display num text-[1.55rem]">{e(edges?.bottom)}</span>
                <span />
              </div>
              {!edges && (
                <span className="display absolute bottom-4 right-3 -rotate-6 border-[3px] border-paper px-3 py-1 text-2xl text-paper">
                  Unread
                </span>
              )}
              {/* sheen follows the pointer */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 mix-blend-soft-light"
                style={{
                  background:
                    "radial-gradient(18rem circle at var(--sx,30%) var(--sy,20%), rgb(255 255 255 / 0.35), transparent 55%)",
                }}
              />
            </div>

            {/* text box */}
            <div className="rounded-b-[5px] bg-paper px-3.5 pb-3 pt-2.5 text-abyss">
              <p className="num text-[0.95rem] font-bold" style={{ fontStretch: "90%" }}>
                {title}
              </p>
              <p className="lore mt-1 text-[0.92rem] leading-snug text-abyss/80">{character.lore}</p>
              <p className="mt-2.5 border-t border-abyss/20 pt-2 text-[0.72rem] text-abyss/60">{footer}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
