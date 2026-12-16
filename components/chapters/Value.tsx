import ChapterHeading from "../ChapterHeading";

const values = [
  {
    title: "Higher material purity & resale price",
    body: "Cleaner, consistently sorted streams are worth more to buyers and reprocessors.",
  },
  {
    title: "Recovery & diversion yield",
    body: "More recoverable plastic is captured from every load, and less of it ends up in landfill.",
  },
  {
    title: "Labour & throughput economics",
    body: "Automating repetitive sorting cuts labour cost per tonne and moves more material each shift.",
  },
  {
    title: "Margin niches",
    body: "Precise separation opens up higher-value material grades that manual sorting can't reach reliably.",
  },
];

export default function Value() {
  return (
    <section id="value" aria-labelledby="value-title" className="bg-paper py-24 text-ink sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <ChapterHeading number="04" kicker="The value" title="What changes when the sorting gets smart." id="value-title" tone="light" />

        <ul className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-ink/15 md:grid-cols-2">
          {values.map((v, i) => (
            <li key={v.title} className="reveal bg-paper p-8 sm:p-12">
              <span aria-hidden="true" className="font-display text-5xl text-ink/25">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 font-display text-2xl font-medium sm:text-3xl">{v.title}</h3>
              <p className="mt-3 text-lg leading-relaxed text-ink/70">{v.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
