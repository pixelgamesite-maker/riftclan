export type Element = "Fire" | "Water" | "Wind" | "Earth";

export interface Character {
  slug: string;
  name: string;
  clan: string;
  element: Element;
  lore: string;
  image: string;
  /** object-position for square crops */
  focus?: string;
}

export const ELEMENT_COLOR: Record<Element, string> = {
  Fire: "#ff7a3d",
  Water: "#4fb3ff",
  Wind: "#b9e3d6",
  Earth: "#d9a35b",
};

/** Beats map: each element beats the one it points to. */
export const BEATS: Record<Element, Element> = {
  Water: "Fire",
  Fire: "Earth",
  Earth: "Wind",
  Wind: "Water",
};

export const CLANS: Record<Element, string> = {
  Fire: "Emberfall",
  Water: "Tidewater",
  Wind: "Galehook",
  Earth: "Stonebound",
};

export const characters: Character[] = [
  {
    slug: "dark-scholar",
    name: "The Scholar",
    clan: CLANS.Earth,
    element: "Earth",
    lore: "Keeps the ledger by green candlelight. Every transaction you have signed is already written in his book.",
    image: "/art/dark-scholar.webp",
    focus: "50% 30%",
  },
  {
    slug: "fox-spirit",
    name: "Kitsune Heir",
    clan: CLANS.Fire,
    element: "Fire",
    lore: "Walks with a nine-tailed fox that only answers to him. Where they pass, the paper lanterns catch.",
    image: "/art/fox-spirit.webp",
    focus: "30% 40%",
  },
  {
    slug: "beast-rider",
    name: "Frost Rider",
    clan: CLANS.Water,
    element: "Water",
    lore: "Rode a wolf into the white north and came back with a bear's grudge. Neither has let it go.",
    image: "/art/beast-rider.webp",
    focus: "20% 50%",
  },
  {
    slug: "shadow-blade",
    name: "Canopy Blade",
    clan: CLANS.Wind,
    element: "Wind",
    lore: "Waits in the high branches until the wind turns. You hear the hat before the blade.",
    image: "/art/shadow-blade.webp",
    focus: "45% 35%",
  },
  {
    slug: "street-runner",
    name: "GG",
    clan: CLANS.Fire,
    element: "Fire",
    lore: "Tags every wall on his route and wins every race he starts. The chain is real gold. Mostly.",
    image: "/art/street-runner.webp",
    focus: "55% 35%",
  },
  {
    slug: "monk",
    name: "Crow Monk",
    clan: CLANS.Wind,
    element: "Wind",
    lore: "Sits so still the crows forget he is there. He counts his beads and the market's candles the same way.",
    image: "/art/monk.webp",
    focus: "65% 40%",
  },
  {
    slug: "swamp-scout",
    name: "Pond Scout",
    clan: CLANS.Water,
    element: "Water",
    lore: "Shelters under a lily leaf and reads the ripples. Nothing crosses the pond without him knowing.",
    image: "/art/swamp-scout.webp",
    focus: "50% 45%",
  },
];
