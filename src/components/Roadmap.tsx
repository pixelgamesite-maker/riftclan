import { Status, type StatusKind } from "./Status";

const phases: { title: string; status: StatusKind; points: string[] }[] = [
  {
    title: "Rift Card",
    status: "live",
    points: [
      "Read any Ink wallet, no connection needed",
      "A trading card drawn from real activity",
      "Download as an image and post to X",
    ],
  },
  {
    title: "Genesis mint",
    status: "next",
    points: [
      "Five clans, 120 traits and ten one of ones",
      "Allowlist priority set by Volume Pass tier",
      "Supply and date announced on X first",
    ],
  },
  {
    title: "Volume Pass and leaderboards",
    status: "building",
    points: [
      "Indexer for swaps and NFT trades across Ink apps",
      "Trading volume, active days, wallet age and apps used on your card",
      "Rankings for the last 7 days, 30 days and all time",
      "Monthly and yearly reports with a public link to share",
    ],
  },
  {
    title: "Duels",
    status: "next",
    points: [
      "Five-element card battles",
      "Casual best of three, ranked best of five",
      "Pass holders play first",
    ],
  },
  {
    title: "Rift Evolution",
    status: "planned",
    points: [
      "Newborn hero airdropped to active Ink wallets",
      "Feed points from partner apps and quests",
      "Partner reward pools weighted by stage",
      "The babysitter for hands-off feeding",
    ],
  },
];

export function Roadmap() {
  return (
    <section id="roadmap" className="relative scroll-mt-20 border-t-2 border-abyss py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div data-reveal="left">
          <h2 className="display text-[clamp(2.8rem,6vw,4.75rem)]">Roadmap</h2>
          <p className="mt-5 max-w-xl text-lg text-muted">
            What&apos;s shipped, what&apos;s next, and what follows. Order and timing can change, and dates go
            out on X first.
          </p>
        </div>

        <ol data-scroll className="roadmap relative mt-16 space-y-10" style={{ ["--p" as string]: 0 }}>
          <span aria-hidden className="absolute bottom-0 left-[1.4rem] top-0 w-[3px] bg-paper/15 sm:left-[1.9rem]" />
          <span
            aria-hidden
            className="roadmap-line absolute left-[1.4rem] top-0 h-full w-[3px] origin-top bg-brass sm:left-[1.9rem]"
          />
          {phases.map((ph, i) => (
            <li key={ph.title} className="relative flex gap-6 sm:gap-10">
              <span
                className={`display num relative z-10 grid h-12 w-12 shrink-0 place-items-center border-[3px] border-abyss text-2xl sm:h-16 sm:w-16 sm:text-3xl ${
                  ph.status === "live" ? "bg-rune text-abyss" : "bg-night text-paper"
                }`}
              >
                {i + 1}
              </span>
              <div
                data-reveal
                style={{ ["--r" as string]: i % 2 ? "1.5deg" : "-1.5deg" }}
                className={`panel panel-sm flex-1 p-6 ${ph.status === "live" ? "bg-paper text-abyss" : "bg-night"}`}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="display text-[2.1rem] leading-none">{ph.title}</h3>
                  <Status kind={ph.status} />
                </div>
                <ul className={`mt-4 space-y-1.5 ${ph.status === "live" ? "text-abyss/80" : "text-muted"}`}>
                  {ph.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5">
                      <span
                        className={`mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 ${ph.status === "live" ? "bg-abyss" : "bg-brass"}`}
                        aria-hidden
                      />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
