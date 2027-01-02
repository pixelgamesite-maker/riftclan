"use client";

import { useEffect, useState } from "react";
import { Home, IdCard, Sprout, Swords, Map } from "lucide-react";

const tabs = [
  { id: "top", label: "Home", icon: Home },
  { id: "wrapped", label: "Card", icon: IdCard },
  { id: "evolution", label: "Evolve", icon: Sprout },
  { id: "duels", label: "Duels", icon: Swords },
  { id: "roadmap", label: "Roadmap", icon: Map },
];

export function MobileTabBar() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    tabs.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-abyss bg-ink/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <ul className="grid grid-cols-5">
        {tabs.map(({ id, label, icon: Icon }) => {
          const on = active === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={on ? "true" : undefined}
                className={`flex h-[70px] flex-col items-center justify-center gap-1 text-[0.75rem] font-semibold transition-colors ${
                  on ? "text-brass" : "text-muted"
                }`}
              >
                <span className={`grid h-7 w-10 place-items-center transition-transform ${on ? "-translate-y-0.5" : ""}`}>
                  <Icon className="h-5 w-5" aria-hidden strokeWidth={on ? 2.5 : 2} />
                </span>
                {label}
                <span className={`h-[3px] w-6 ${on ? "bg-brass" : "bg-transparent"}`} aria-hidden />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
