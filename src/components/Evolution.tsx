import Image from "next/image";
import { Baby, Coins, Radar, Sprout, Users } from "lucide-react";
import { Status } from "./Status";

const stages = [
  { name: "Newborn", rule: "Airdropped free to active Ink wallets. Can't be traded and can't die, so there's nothing to lose." },
  { name: "Child", rule: "At least 15 days of feeding. Goes inactive after 7 days without food." },
  { name: "Kid", rule: "At least 20 days of feeding, with activity in every 7-day window." },
  { name: "Young", rule: "Requirements announced at launch." },
  { name: "Trained", rule: "Requirements announced at launch." },
  { name: "Alpha", rule: "Requirements announced at launch." },
  { name: "Ascended", rule: "Final form. The highest reward multiplier and reputation weight." },
];

const feed = [
  { action: "Provide liquidity", points: "500" },
  { action: "Lend or borrow", points: "200" },
  { action: "Open a trade on partner apps like Nado", points: "100" },
  { action: "Stake, mint, use partner features, finish quests", points: "Set per campaign" },
];

const pillars = [
  { icon: Coins, title: "Feed points for real use", body: "Points come from tracked activity on Ink apps, not from clicking a faucet." },
  { icon: Sprout, title: "A hero that grows", body: "Your NFT changes as you feed it, stage by stage, and keeps a record of your Ink story." },
  { icon: Radar, title: "Your whole Ink journey", body: "DeFi activity across partner apps is tracked in one place, so you can see what you've done and what to try next." },
];

export function Evolution() {
  return (
    <section id="evolution" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl" data-reveal="left">
          <Status kind="planned" />
          <h2 className="display mt-5 text-[clamp(2.8rem,6vw,4.75rem)]">Rift Evolution</h2>
          <p className="mt-5 text-lg text-muted">
            Every active Ink wallet gets a newborn hero. Use Ink apps, earn feed points, and your hero grows up
            with you. DeFi gets simpler when you can see your progress.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {pillars.map((p, i) => (
            <li
              key={p.title}
              data-reveal
              style={{ ["--d" as string]: `${i * 100}ms`, ["--r" as string]: i % 2 ? "2deg" : "-2deg" }}
              className="panel panel-sm bg-night p-6"
            >
              <p.icon className="h-7 w-7 text-brass" aria-hidden />
              <h3 className="display mt-4 text-[1.8rem]">{p.title}</h3>
              <p className="mt-2 text-muted">{p.body}</p>
            </li>
          ))}
        </ul>

        {/* Scroll-driven stage track */}
        <div
          data-scroll
          className="evo mt-20 grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16"
          style={{ ["--p" as string]: 0 }}
        >
          <div className="lg:sticky lg:top-28">
            <div className="panel relative aspect-square">
              <Image
                src="/art/fox-spirit.webp"
                alt="Kitsune Heir, coloring in as the stages progress"
                fill
                sizes="(min-width: 1024px) 560px, 95vw"
                className="evo-art object-cover"
                style={{ objectPosition: "22% 40%" }}
              />
              <span className="absolute bottom-3 left-3 border-2 border-abyss bg-paper px-3 py-1.5 text-sm font-semibold text-abyss">
                Scroll to grow your hero
              </span>
            </div>
            <div className="mt-5 h-4 border-2 border-abyss bg-abyss" aria-hidden>
              <div className="evo-bar h-full origin-left bg-brass" />
            </div>
          </div>

          <ol className="relative space-y-3" aria-label="Evolution stages">
            <span aria-hidden className="absolute bottom-6 left-[1.45rem] top-6 w-[3px] bg-paper/15" />
            <span aria-hidden className="evo-line absolute left-[1.45rem] top-6 h-[calc(100%-3rem)] w-[3px] origin-top bg-brass" />
            {stages.map((s, i) => (
              <li key={s.name} className="evo-stage relative flex gap-5 py-2" style={{ ["--i" as string]: i }}>
                <span className="evo-node display num relative z-10 grid h-12 w-12 shrink-0 place-items-center border-[3px] border-abyss text-2xl">
                  {i + 1}
                </span>
                <div className="pt-1">
                  <h3 className="display text-[1.9rem] leading-none">{s.name}</h3>
                  <p className="mt-1.5 text-muted">{s.rule}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Feed points + rewards + babysitter + builders */}
        <div className="mt-20 grid items-start gap-6 lg:grid-cols-2">
          <div data-reveal="left" className="panel panel-sm bg-night">
            <div className="border-b-2 border-abyss p-6">
              <h3 className="display text-[2rem]">Feed points</h3>
              <p className="mt-1 text-muted">What real activity is worth. Points feed your hero forward.</p>
            </div>
            <table className="w-full text-left">
              <caption className="sr-only">Feed points per activity</caption>
              <thead className="sr-only">
                <tr>
                  <th>Activity</th>
                  <th>Points</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-abyss">
                {feed.map((f) => (
                  <tr key={f.action}>
                    <td className="px-6 py-4">{f.action}</td>
                    <td className="px-6 py-4 text-right">
                      {/\d/.test(f.points) ? (
                        <span className="display num text-[1.7rem] text-brass">{f.points}</span>
                      ) : (
                        <span className="text-[0.95rem] font-semibold text-muted">{f.points}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-6">
            <div data-reveal="right" className="panel panel-sm bg-night p-6">
              <Coins className="h-6 w-6 text-brass" aria-hidden />
              <h3 className="display mt-3 text-[1.9rem]">Partner reward pools</h3>
              <p className="mt-2 text-muted">
                Ink projects fund reward pools for activity on their apps. Your share depends on your hero&apos;s
                stage and how much you genuinely use them, so higher stages get a bigger weight.
              </p>
            </div>
            <div data-reveal="right" style={{ ["--d" as string]: "90ms" }} className="panel panel-sm bg-paper p-6 text-abyss">
              <Baby className="h-6 w-6" aria-hidden />
              <h3 className="display mt-3 text-[1.9rem]">The babysitter</h3>
              <p className="mt-2 text-abyss/80">
                Busy week? Switch on the babysitter and it handles feeding for you, so your hero stays healthy. It
                doesn&apos;t use your feed points.
              </p>
            </div>
            <div data-reveal="right" style={{ ["--d" as string]: "180ms" }} className="panel panel-sm bg-night p-6">
              <Users className="h-6 w-6 text-violet" aria-hidden />
              <h3 className="display mt-3 text-[1.9rem]">For Ink builders</h3>
              <p className="mt-2 text-muted">
                Post quests for your product and reward verified active users later with tokens, NFTs or access,
                instead of paying for farming up front.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-8 text-sm text-muted">
          Rewards depend on partners and on your own activity. Nothing here is a promise of returns.
        </p>
      </div>
    </section>
  );
}
