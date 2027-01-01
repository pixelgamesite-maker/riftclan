"use client";

import { Swords, Shield, Flame, Droplets, Wind, Mountain } from "lucide-react";

const elements = [
  { name: "Fire", icon: Flame, color: "text-red-400", beats: "Wind" },
  { name: "Water", icon: Droplets, color: "text-blue-400", beats: "Fire" },
  { name: "Wind", icon: Wind, color: "text-cyan-400", beats: "Earth" },
  { name: "Earth", icon: Mountain, color: "text-amber-400", beats: "Water" },
];

export function CardGame() {
  return (
    <section id="game" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 mb-6">
            <Swords className="h-4 w-4 text-cyan-400" />
            <span className="text-sm text-cyan-300">Coming Soon</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="gradient-text">Card Battles</span>
          </h2>
          <p className="text-zinc-400 max-w-lg mx-auto">
            An elemental card game where your on-chain activity fuels your power.
            Trade more, fight stronger.
          </p>
        </div>

        {/* Element wheel */}
        <div className="grid grid-cols-2 gap-4 mb-12 max-w-md mx-auto">
          {elements.map((el) => (
            <div
              key={el.name}
              className="bg-[#111119] border border-white/5 rounded-xl p-5 text-center card-hover"
            >
              <el.icon className={`h-8 w-8 ${el.color} mx-auto mb-3`} />
              <p className="font-bold">{el.name}</p>
              <p className="text-xs text-zinc-500 mt-1">Beats {el.beats}</p>
            </div>
          ))}
        </div>

        {/* Features preview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              icon: Swords,
              title: "PvP Battles",
              desc: "Best of 3 or 5 rounds against other players",
            },
            {
              icon: Shield,
              title: "Volume Power",
              desc: "Your trading volume determines card strength",
            },
            {
              icon: Flame,
              title: "Elemental System",
              desc: "Fire, Water, Wind, Earth — each with strengths and weaknesses",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="bg-[#111119] border border-white/5 rounded-xl p-5 card-hover"
            >
              <feature.icon className="h-6 w-6 text-purple-400 mb-3" />
              <p className="font-bold mb-1">{feature.title}</p>
              <p className="text-sm text-zinc-500">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Waitlist CTA */}
        <div className="mt-12 text-center">
          <div className="inline-flex flex-col items-center gap-4 bg-[#111119] border border-purple-500/20 rounded-2xl p-8 glow-purple">
            <h3 className="text-xl font-bold">Get Early Access</h3>
            <p className="text-sm text-zinc-400 max-w-sm">
              Generate your Volume Pass to secure your spot. Your on-chain
              activity is your ticket.
            </p>
            <a
              href="#wrapped"
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 font-semibold hover:opacity-90 transition-opacity"
            >
              Generate Volume Pass
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
