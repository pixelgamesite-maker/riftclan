"use client";

import Image from "next/image";
import { ArrowDown, Zap } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 mb-8">
          <Zap className="h-4 w-4 text-purple-400" />
          <span className="text-sm text-purple-300">Built on Ink Chain</span>
        </div>

        {/* Title */}
        <h1 className="text-5xl sm:text-7xl font-bold mb-6 leading-tight">
          Your <span className="gradient-text">Ink Chain</span>
          <br />
          Footprint
        </h1>

        <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-10">
          Track your trading volume, generate shareable activity cards, and
          prepare for battle in the Rift Clans card game.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#wrapped"
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-semibold hover:opacity-90 transition-opacity"
          >
            Check Your Volume
          </a>
          <a
            href="#game"
            className="px-8 py-3 rounded-xl border border-white/10 text-zinc-300 font-semibold hover:bg-white/5 transition-colors"
          >
            Card Game →
          </a>
        </div>

        {/* Character showcase */}
        <div className="flex items-end justify-center gap-2 sm:gap-4">
          {[
            { src: "/characters/shadow-blade.png", alt: "Shadow Blade", size: "h-28 sm:h-40" },
            { src: "/characters/beast-rider.png", alt: "Beast Rider", size: "h-36 sm:h-52" },
            { src: "/characters/fox-spirit.png", alt: "Fox Spirit", size: "h-32 sm:h-44", wide: true },
            { src: "/characters/dark-scholar.png", alt: "Dark Scholar", size: "h-36 sm:h-52" },
            { src: "/characters/monk.png", alt: "Monk", size: "h-28 sm:h-40" },
          ].map((char) => (
            <div
              key={char.alt}
              className={`relative ${char.size} ${char.wide ? "w-40 sm:w-56" : "w-24 sm:w-36"} rounded-xl overflow-hidden border border-white/10 card-hover`}
            >
              <Image
                src={char.src}
                alt={char.alt}
                fill
                className="object-cover object-top"
              />
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="mt-12 animate-bounce">
          <ArrowDown className="h-5 w-5 text-zinc-600 mx-auto" />
        </div>
      </div>
    </section>
  );
}
