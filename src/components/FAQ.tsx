import { Plus } from "lucide-react";

const faqs = [
  {
    q: "Do I need a Rift Clans NFT to read my wallet?",
    a: "No. The Rift Card works for any Ink address. Paste one in or connect your wallet.",
  },
  {
    q: "Does reading a wallet cost anything or ask me to sign?",
    a: "No. It reads public chain data. There's no signature and no transaction.",
  },
  {
    q: "When is the Genesis mint?",
    a: "The date and supply will be announced on X at @riftclans first. Volume Pass tiers set allowlist priority.",
  },
  {
    q: "What counts toward my trading volume?",
    a: "Swaps and NFT trades on supported Ink apps, read from on-chain data. The supported list grows as integrations ship.",
  },
  {
    q: "Can my Evolution hero die?",
    a: "A newborn hero can't die, so there's nothing to lose by starting. Later stages can go inactive if you stop feeding them, which is what the babysitter is for.",
  },
  {
    q: "Are rewards guaranteed?",
    a: "No. Partner reward pools depend on partners and on your own activity. Nothing on this site is a promise of returns.",
  },
  {
    q: "Why Ink?",
    a: "Ink is Kraken's layer 2. Blocks land in about a second and fees are tiny, which makes frequent on-chain play practical.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="relative scroll-mt-20 border-t-2 border-abyss bg-night/40 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div data-reveal="left">
          <h2 className="display text-[clamp(2.8rem,6vw,4.75rem)]">Questions</h2>
          <p className="mt-5 max-w-sm text-lg text-muted">
            Still unsure? Ask us on X at{" "}
            <a href="https://x.com/riftclans" target="_blank" rel="noopener noreferrer" className="font-semibold text-violet hover:text-paper">
              @riftclans
            </a>
            .
          </p>
        </div>
        <div className="space-y-4">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              data-reveal
              style={{ ["--d" as string]: `${i * 60}ms`, ["--r" as string]: "0deg" }}
              className="faq panel panel-sm group bg-night open:bg-paper open:text-abyss"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-5 text-[1.1rem] font-bold [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus className="h-5 w-5 shrink-0 transition-transform duration-200 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="px-5 pb-5 text-abyss/80">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
