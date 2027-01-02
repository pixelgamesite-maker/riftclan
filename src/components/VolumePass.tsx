/* eslint-disable @next/next/no-img-element */
import { Check } from "lucide-react";
import { Status } from "./Status";

const tiers = [
  { name: "Initiate", note: "Your first trades" },
  { name: "Raider", note: "" },
  { name: "Vanguard", note: "" },
  { name: "Warlord", note: "" },
  { name: "Legend", note: "The top of the rift" },
];

const unlocks = [
  "Priority on the Genesis mint allowlist, ordered by tier",
  "First access to Duels when the game opens",
  "Your tier printed on your Rift Card for everyone to see",
];

export function VolumePass() {
  return (
    <section id="pass" className="relative scroll-mt-20 border-y-2 border-abyss bg-night/40 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div data-reveal="left">
          <Status kind="next" />
          <h2 className="display mt-5 text-[clamp(2.8rem,6vw,4.75rem)]">Volume Pass</h2>
          <p className="mt-5 max-w-xl text-lg text-muted">
            Your trading volume on Ink, turned into a pass. It&apos;s how we decide who gets in first, so
            early access goes to people who actually use the chain, not to bots with empty wallets.
          </p>

          <h3 className="mt-10 text-lg font-bold">What the pass is for</h3>
          <ul className="mt-4 space-y-3">
            {unlocks.map((u) => (
              <li key={u} className="flex gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center border-2 border-abyss bg-brass text-abyss">
                  <Check className="h-4 w-4" strokeWidth={3} aria-hidden />
                </span>
                <span>{u}</span>
              </li>
            ))}
          </ul>

          <p className="mt-8 max-w-xl border-l-4 border-violet pl-4 text-[0.95rem] text-muted">
            Volume is read from verified swaps and NFT trades on supported Ink apps. Tier thresholds are
            published before the pass opens.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[460px]" data-reveal="right">
          {/* the pass */}
          <div className="relative rotate-[-3deg] overflow-hidden rounded-[12px] border-[3px] border-abyss bg-[linear-gradient(135deg,#2b2152,#15122a_55%,#3a2a12)] shadow-[10px_10px_0_var(--abyss)]">
            <div className="flex items-center justify-between border-b-2 border-dashed border-paper/30 px-5 py-4">
              <span className="flex items-center gap-3">
                <img src="/brand/logo.webp" alt="" className="h-10 w-10 rounded-full border-2 border-brass object-cover" />
                <span>
                  <span className="display block text-[1.6rem] leading-none">Volume Pass</span>
                  <span className="text-[0.8rem] text-muted">Season one, Ink mainnet</span>
                </span>
              </span>
              <span className="display border-2 border-brass px-2.5 py-1 text-xl text-brass">Legend</span>
            </div>
            <div className="grid grid-cols-[1fr_auto] gap-4 px-5 py-6">
              <div>
                <p className="text-sm text-muted">Tracked volume</p>
                <p className="display num text-[3.2rem] text-paper">$••,•••</p>
                <div className="mt-3 h-3 w-full border-2 border-abyss bg-abyss">
                  <div className="h-full w-[82%] bg-brass" />
                </div>
                <p className="mt-2 text-[0.8rem] text-muted">Progress to the next tier</p>
              </div>
              <img src="/art/street-runner.webp" alt="" className="h-28 w-24 border-2 border-paper object-cover" style={{ objectPosition: "55% 30%" }} />
            </div>
            <div className="flex items-center justify-between border-t-2 border-dashed border-paper/30 px-5 py-3 text-[0.8rem] text-muted">
              <span>Holder 0x••••…••••</span>
              <span className="text-rune">Preview</span>
            </div>
            <span aria-hidden className="holo pointer-events-none absolute inset-0" />
          </div>

          {/* tier ladder */}
          <ol className="panel panel-sm relative -mt-6 ml-4 rotate-[1.5deg] bg-paper p-4 text-abyss sm:ml-16" aria-label="Pass tiers, lowest to highest">
            {tiers.map((t, i) => (
              <li key={t.name} className="flex items-center gap-3 py-1.5">
                <span className="display num grid h-8 w-8 place-items-center border-2 border-abyss text-lg" style={{ background: i === 4 ? "var(--brass)" : "transparent" }}>
                  {i + 1}
                </span>
                <span className="display text-[1.45rem] leading-none">{t.name}</span>
                <span className="ml-auto text-[0.85rem] text-abyss/70">{t.note}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
