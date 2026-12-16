import ChapterHeading from "../ChapterHeading";

const costs = [
  { title: "Supplier payments", body: "Buying plastic waste from collectors and aggregators." },
  { title: "Transportation", body: "Moving material from scattered sources to the facility." },
  { title: "Collection coordination", body: "Arranging pickups, suppliers and schedules." },
  { title: "Material handling", body: "Receiving, weighing, moving and preparing every load." },
];

export default function Problem() {
  return (
    <section id="problem" aria-labelledby="problem-title" className="bg-paper py-24 text-ink sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <ChapterHeading number="01" kicker="The problem" title="Before a single flake is shredded, most of the money is already spent." id="problem-title" tone="light">
          <p>
            Recyclers face the same uphill climb every day: acquiring suppliers, coordinating
            collection, tracking material and sorting plastic by hand. The heaviest cost isn&rsquo;t
            recycling at all. It&rsquo;s getting the waste through the door.
          </p>
        </ChapterHeading>

        <div className="mt-16 grid items-start gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="reveal rounded-3xl bg-ink p-8 text-paper sm:p-10">
            <p className="font-display text-7xl font-medium tracking-tight sm:text-8xl">
              60&ndash;65<span className="text-ember">%</span>
            </p>
            <p className="mt-4 text-lg leading-relaxed text-paper/80">
              of operational costs can go to sourcing plastic waste. That&rsquo;s a heavy burden,
              especially for small and growing recycling enterprises.
            </p>
          </div>

          <div className="reveal">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ink/70">Where it goes</p>
            <ol className="mt-6 divide-y divide-ink/15 border-y border-ink/15">
              {costs.map((cost, i) => (
                <li key={cost.title} className="flex gap-6 py-6">
                  <span aria-hidden="true" className="font-display text-2xl text-ink/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold">{cost.title}</h3>
                    <p className="mt-1 text-ink/70">{cost.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
