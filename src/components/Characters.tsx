"use client";

import Image from "next/image";

const characters = [
  {
    name: "Shadow Blade",
    clan: "Storm Clan",
    element: "Wind",
    image: "/characters/shadow-blade.png",
    color: "from-slate-600 to-slate-800",
  },
  {
    name: "Beast Rider",
    clan: "Frost Clan",
    element: "Ice",
    image: "/characters/beast-rider.png",
    color: "from-blue-600 to-slate-800",
  },
  {
    name: "Dark Scholar",
    clan: "Void Clan",
    element: "Dark",
    image: "/characters/dark-scholar.png",
    color: "from-emerald-700 to-slate-900",
  },
  {
    name: "Street Runner",
    clan: "Blaze Clan",
    element: "Fire",
    image: "/characters/street-runner.png",
    color: "from-orange-600 to-red-900",
  },
  {
    name: "Monk",
    clan: "Earth Clan",
    element: "Earth",
    image: "/characters/monk.png",
    color: "from-amber-700 to-stone-900",
  },
  {
    name: "Swamp Scout",
    clan: "Tide Clan",
    element: "Water",
    image: "/characters/swamp-scout.png",
    color: "from-green-600 to-teal-900",
  },
];

export function Characters() {
  return (
    <section id="characters" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Meet the <span className="gradient-text">Clans</span>
          </h2>
          <p className="text-zinc-400 max-w-lg mx-auto">
            Each clan wields a different element. Your trading volume determines
            your card power.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {characters.map((char) => (
            <div
              key={char.name}
              className="group relative rounded-2xl overflow-hidden border border-white/5 card-hover cursor-pointer"
            >
              <div className="aspect-square relative">
                <Image
                  src={char.image}
                  alt={char.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Gradient overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${char.color} opacity-40`}
                />
                {/* Bottom info */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="font-bold text-lg">{char.name}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-zinc-400">{char.clan}</span>
                    <span className="text-xs px-2 py-1 rounded-full bg-white/10 text-zinc-300">
                      {char.element}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
