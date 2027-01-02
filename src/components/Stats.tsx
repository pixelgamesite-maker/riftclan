const facts = [
  { value: "5", label: "Clans", note: "Fire, Water, Wind, Earth, Lightning" },
  { value: "120", label: "Hand-drawn traits", note: "Across the Genesis collection" },
  { value: "10", label: "One of ones", note: "Fully illustrated, never repeated" },
  { value: "TBA", label: "Genesis supply", note: "Announced on X first" },
];

export function Stats() {
  return (
    <section aria-label="Collection facts" className="mx-auto max-w-7xl px-5 pt-16 sm:px-8">
      <dl className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        {facts.map((f, i) => (
          <div
            key={f.label}
            data-reveal
            style={{ ["--d" as string]: `${i * 90}ms`, ["--r" as string]: i % 2 ? "2deg" : "-2deg" }}
            className="panel panel-sm halftone bg-night p-5 sm:p-6"
          >
            <dt className="text-sm font-semibold text-muted">{f.label}</dt>
            <dd className="display num mt-2 text-[clamp(2.6rem,5vw,3.6rem)] text-paper">{f.value}</dd>
            <dd className="mt-2 text-[0.9rem] text-muted">{f.note}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
