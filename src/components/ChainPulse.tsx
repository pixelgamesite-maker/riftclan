"use client";

import { useEffect, useState } from "react";
import { getChainPulse } from "@/lib/ink";

export function ChainPulse() {
  const [pulse, setPulse] = useState<{ block: number; gasGwei: number } | null>(null);
  const [down, setDown] = useState(false);

  useEffect(() => {
    let alive = true;
    const tick = () =>
      getChainPulse()
        .then((p) => alive && (setPulse(p), setDown(false)))
        .catch(() => alive && setDown(true));
    tick();
    const id = setInterval(tick, 4000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);

  const items = [
    { label: "Latest block", value: pulse ? pulse.block.toLocaleString("en") : "…" },
    {
      label: "Gas price",
      value: pulse ? `${pulse.gasGwei < 0.01 ? pulse.gasGwei.toFixed(4) : pulse.gasGwei.toFixed(3)} gwei` : "…",
    },
    { label: "Block time", value: "about 1 second" },
  ];

  return (
    <div className="border-y-2 border-abyss bg-night/80">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-10 gap-y-3 px-5 py-4 sm:px-8">
        <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-rune">
          {down ? (
            <span className="h-2 w-2 rounded-full bg-muted" aria-hidden />
          ) : (
            <span className="live-dot" aria-hidden />
          )}
          {down ? "Ink mainnet unreachable, retrying" : "Ink mainnet, live"}
        </span>
        <dl className="flex flex-wrap gap-x-10 gap-y-2">
          {items.map((it) => (
            <div key={it.label} className="flex items-baseline gap-2.5">
              <dt className="text-sm text-muted">{it.label}</dt>
              <dd className="num text-[0.95rem] font-semibold text-paper">{it.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
