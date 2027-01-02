"use client";

import { useState } from "react";
import { BarChart3 } from "lucide-react";
import { Status } from "./Status";

const boards = [
  "Highest trading volume",
  "Most transactions",
  "Most active wallets",
  "Highest gas spent",
  "Most apps explored",
];
const ranges = ["7 days", "30 days", "All time"];

const globalStats = [
  "Total network transactions",
  "Tracked trading volume",
  "Unique and daily active wallets",
  "Most active apps on Ink",
  "Daily and monthly network activity",
];

const widths = ["w-[62%]", "w-[54%]", "w-[48%]", "w-[41%]", "w-[35%]"];

export function Leaderboards() {
  const [board, setBoard] = useState(0);
  const [range, setRange] = useState(1);

  return (
    <section id="leaderboards" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div data-reveal="left">
          <Status kind="building" />
          <h2 className="display mt-5 text-[clamp(2.8rem,6vw,4.75rem)]">Leaderboards and Ink stats</h2>
          <p className="mt-5 max-w-xl text-lg text-muted">
            See where your wallet ranks against the rest of Ink, and how the whole chain is doing. Rankings update
            from the same on-chain data as your Rift Card.
          </p>

          <div className="panel panel-sm mt-10 bg-night p-6">
            <BarChart3 className="h-6 w-6 text-violet" aria-hidden />
            <h3 className="display mt-3 text-[1.9rem]">Whole-chain view</h3>
            <ul className="mt-3 space-y-2 text-muted">
              {globalStats.map((g) => (
                <li key={g} className="flex gap-2.5">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-violet" aria-hidden />
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div data-reveal="right" className="panel bg-night">
          <div className="border-b-2 border-abyss p-5">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Leaderboard">
              {boards.map((b, i) => (
                <button
                  key={b}
                  role="tab"
                  aria-selected={board === i}
                  onClick={() => setBoard(i)}
                  className={`border-2 px-3 py-1.5 text-[0.9rem] font-semibold transition-colors ${
                    board === i ? "border-abyss bg-brass text-abyss" : "border-paper/25 text-muted hover:border-paper/60 hover:text-paper"
                  }`}
                  style={{ fontStretch: "88%" }}
                >
                  {b}
                </button>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between gap-4">
              <div className="inline-flex border-2 border-abyss bg-abyss p-0.5" role="group" aria-label="Time range">
                {ranges.map((r, i) => (
                  <button
                    key={r}
                    onClick={() => setRange(i)}
                    aria-pressed={range === i}
                    className={`px-3 py-1 text-[0.85rem] font-semibold ${range === i ? "bg-paper text-abyss" : "text-muted hover:text-paper"}`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <Status kind="planned" label="Preview" tilt={false} />
            </div>
          </div>

          <ol className="divide-y-2 divide-abyss" aria-label={`${boards[board]}, ${ranges[range]}. Rankings not live yet.`}>
            {widths.map((w, i) => (
              <li key={`${board}-${range}-${i}`} className="flex items-center gap-4 px-5 py-4">
                <span
                  className={`display num grid h-10 w-10 shrink-0 place-items-center border-2 text-xl ${
                    i === 0 ? "border-abyss bg-brass text-abyss" : "border-paper/30"
                  }`}
                >
                  {i + 1}
                </span>
                <span className="h-9 w-9 shrink-0 rounded-full border-2 border-paper/20 bg-ink" aria-hidden />
                <span className="flex-1 space-y-2" aria-hidden>
                  <span className={`block h-3 animate-pulse bg-paper/15 ${w}`} style={{ animationDelay: `${i * 120}ms` }} />
                  <span className="block h-2.5 w-[28%] animate-pulse bg-paper/10" style={{ animationDelay: `${i * 120 + 60}ms` }} />
                </span>
                <span className="h-5 w-16 animate-pulse bg-brass/25" aria-hidden />
              </li>
            ))}
          </ol>
          <p className="border-t-2 border-abyss px-5 py-4 text-sm text-muted">
            Rankings go live with the Volume Pass indexer. Your wallet will show here when it places.
          </p>
        </div>
      </div>
    </section>
  );
}
