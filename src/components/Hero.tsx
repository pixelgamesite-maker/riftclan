import Image from "next/image";
import { Status } from "./Status";

export function Hero() {
  return (
    <section
      id="top"
      data-scroll
      className="hero relative isolate overflow-hidden border-b-2 border-abyss md:flex md:h-[min(100svh,940px)] md:min-h-[660px] md:items-end"
      style={{ ["--p" as string]: 0.5 }}
    >
      {/* GG against his graffiti wall: full-bleed on desktop, face-first crop above the copy on phones */}
      <div
        className="hero-art absolute inset-x-0 top-0 -z-20 h-[60vh] [mask-image:linear-gradient(to_bottom,black_55%,transparent)] md:inset-0 md:h-auto md:[mask-image:none]"
        aria-hidden
      >
        <Image
          src="/art/hero-gg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hidden object-cover md:block"
          style={{ objectPosition: "60% 22%" }}
        />
        <Image
          src="/art/hero-gg-mobile.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover md:hidden"
          style={{ objectPosition: "40% 10%" }}
        />
      </div>

      {/* Shade: nav at the top, copy on the left and bottom */}
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-ink/85 to-transparent" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 hidden bg-[linear-gradient(to_right,rgb(21_18_42/0.9)_0%,rgb(21_18_42/0.6)_34%,rgb(21_18_42/0)_62%)] md:block"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 hidden h-2/5 bg-gradient-to-t from-ink to-transparent md:block"
      />
      <div
        aria-hidden
        className="halftone absolute inset-0 -z-10 hidden opacity-40 [mask-image:linear-gradient(to_right,black,transparent_55%)] md:block"
      />

      <div className="mx-auto w-full max-w-7xl px-5 pb-12 pt-[48vh] sm:px-8 md:pb-20 md:pt-32">
        <div className="max-w-2xl" data-reveal="left">
          <p className="mb-6 inline-flex items-center gap-2 border-2 border-paper/25 bg-abyss/70 px-3 py-1.5 text-sm text-paper/85 backdrop-blur-sm">
            <span className="h-2 w-2 rotate-45 bg-violet" aria-hidden />
            A clan universe on Ink
          </p>
          <h1 className="display text-[clamp(3.8rem,9.5vw,8.5rem)] text-paper [text-shadow:5px_5px_0_var(--abyss)]">
            Your trades leave ink.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-paper/90">
            Rift Clans reads your wallet on Ink and draws it as a card. Share it now, grow it with Evolution,
            and fight with it when Duels open.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#wrapped" className="btn btn-brass">
              Read my wallet
            </a>
            <a href="#ecosystem" className="btn btn-ghost bg-abyss/50 backdrop-blur-sm">
              See what&apos;s coming
            </a>
          </div>
          <ul className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.95rem] text-paper/85">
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

      <p className="lore absolute bottom-6 right-8 hidden text-[1rem] text-paper/80 xl:block">GG of Stormcall</p>
    </section>
  );
}
