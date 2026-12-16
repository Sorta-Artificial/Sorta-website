import ChapterHeading from "../ChapterHeading";

const audiences = [
  {
    title: "Materials Recovery Facilities",
    body: "Medium-scale MRFs that need to sort more material without adding more people to the line.",
  },
  {
    title: "Plastics reprocessors",
    body: "Operations whose output depends on clean, consistent and high-purity input.",
  },
  {
    title: "Commercial waste operators",
    body: "Waste management businesses looking to recover more value from the plastic they already handle.",
  },
];

export default function Audience() {
  return (
    <section id="who" aria-labelledby="who-title" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <ChapterHeading number="05" kicker="Who it's for" title="Built for operators who've outgrown manual sorting." id="who-title">
          <p>
            Sorta is designed for commercial waste management and recycling operators that need
            higher purity, lower labour costs and faster throughput than manual sorting can deliver.
          </p>
        </ChapterHeading>

        <ul className="mt-16 grid gap-5 md:grid-cols-3">
          {audiences.map((a) => (
            <li key={a.title} className="reveal group rounded-3xl border border-paper/12 p-8 transition-colors hover:border-ember/60">
              <span aria-hidden="true" className="block h-1 w-10 rounded-full bg-ember transition-[width] group-hover:w-16" />
              <h3 className="mt-6 font-display text-2xl">{a.title}</h3>
              <p className="mt-3 leading-relaxed text-paper/70">{a.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
