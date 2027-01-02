import Image from "next/image";
import { characters } from "@/lib/characters";

const reel = [
  ...characters.map((c) => ({ src: c.image, alt: c.name, wide: false, focus: c.focus })),
  { src: "/art/crew.webp", alt: "Three heroes together", wide: false, focus: "50% 40%" },
];

export function ArtMarquee() {
  const items = [...reel, ...reel];
  return (
    <div className="marquee relative overflow-hidden py-10" aria-label="Rift Clans art">
      <div className="marquee-track flex w-max gap-7 px-4">
        {items.map((it, i) => (
          <figure
            key={i}
            aria-hidden={i >= reel.length}
            className={`panel panel-sm relative h-44 w-44 shrink-0 sm:h-56 sm:w-56 ${i % 2 ? "rotate-2" : "-rotate-2"}`}
          >
            <Image src={it.src} alt={i >= reel.length ? "" : it.alt} fill sizes="224px" className="object-cover" style={{ objectPosition: it.focus }} />
          </figure>
        ))}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink to-transparent" />
    </div>
  );
}
