export type StatusKind = "live" | "next" | "building" | "testing" | "planned";

const STYLES: Record<StatusKind, { label: string; className: string }> = {
  live: { label: "Live", className: "bg-rune text-abyss border-abyss" },
  next: { label: "Coming soon", className: "bg-brass text-abyss border-abyss" },
  building: { label: "In development", className: "bg-violet text-paper border-abyss" },
  testing: { label: "Playtesting", className: "bg-[#ff7a3d] text-abyss border-abyss" },
  planned: { label: "Planned", className: "bg-transparent text-paper border-paper/60" },
};

export function Status({ kind, label, tilt = true }: { kind: StatusKind; label?: string; tilt?: boolean }) {
  const s = STYLES[kind];
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap border-2 px-2.5 py-1 text-[0.8rem] font-bold leading-none ${s.className} ${
        tilt ? "-rotate-2" : ""
      }`}
      style={{ fontStretch: "85%" }}
    >
      {kind === "live" && <span className="h-1.5 w-1.5 rounded-full bg-abyss" aria-hidden />}
      {label ?? s.label}
    </span>
  );
}
