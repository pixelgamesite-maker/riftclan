import Image from "next/image";
import { Status } from "./Status";

export function Hero() {
  return (
    <section
      id="top"
      data-scroll
      className="hero relative isolate overflow-hidden border-b-2 border-abyss"
      style={{ ["--p" as string]: 0.55 }}
    >
      {/* Background art: wide crop on desktop, boy-centred crop on phones */}
      <div className="hero-art absolute inset-x-0 top-0 -z-20 h-[58vh] [mask-image:linear-gradient(to_bottom,black_55%,transparent)] md:h-auto md:aspect-[3/1] md:[mask-image:linear-gradient(to_bottom,black_62%,transparent_98%)]" aria-hidden>
        <Image
          src="/art/hero-kitsune.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hidden object-cover md:block"
          style={{ objectPosition: "50% 50%" }}
        />
        <Image
          src="/art/hero-kitsune-mobile.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover md:hidden"
          style={{ objectPosition: "45% 30%" }}
        />
      </div>

      {/* Shade so the nav stays readable over the art */}
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-ink/85 to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-5 pb-12 pt-[46vh] sm:px-8 md:pb-20 md:pt-[max(17rem,calc(33.333vw-9.5rem))]">
        <div className="grid items-end gap-8 md:grid-cols-[1.15fr_1fr] md:gap-14">
          <div data-reveal="left">
            <p className="mb-5 inline-flex items-center gap-2 border-2 border-paper/25 bg-abyss/70 px-3 py-1.5 text-sm text-paper/85 backdrop-blur-sm">
              <span className="h-2 w-2 rotate-45 bg-violet" aria-hidden />
              A clan universe on Ink
            </p>
            <h1 className="display text-[clamp(3.8rem,8.5vw,8.5rem)] text-paper [text-shadow:5px_5px_0_var(--abyss)]">
              Your trades leave ink.
            </h1>
          </div>
          <div data-reveal="right" style={{ ["--d" as string]: "120ms" }} className="md:pb-3">
            <p className="max-w-lg text-lg text-paper/85">
              Rift Clans reads your wallet on Ink and draws it as a card. Share it now, grow it with Evolution,
              and fight with it when Duels open.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a href="#wrapped" className="btn btn-brass">
                Read my wallet
              </a>
              <a href="#ecosystem" className="btn btn-ghost bg-abyss/50 backdrop-blur-sm">
                See what&apos;s coming
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.95rem] text-paper/80">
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
        </div>
      </div>

      <p className="lore absolute right-8 top-[calc(33.333vw-3rem)] hidden text-[0.95rem] text-paper/75 xl:block">
        Kitsune Heir of Emberfall
      </p>
    </section>
  );
}
