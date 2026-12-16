import ChapterHeading from "../ChapterHeading";

const pains = [
  {
    title: "Costly acquisition",
    body: "Plastic waste is bought from informal collectors and aggregators at a high cost.",
  },
  {
    title: "Manual records",
    body: "Operational data is written down by hand, so it is slow to gather and hard to trust.",
  },
  {
    title: "Fragmented collection",
    body: "Pickups and suppliers are coordinated across disconnected systems.",
  },
  {
    title: "Labour-intensive sorting",
    body: "Every piece is identified and separated by hand before it can be processed.",
  },
];

export default function OnTheGround() {
  return (
    <section id="on-the-ground" aria-labelledby="ground-title" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <ChapterHeading number="02" kicker="On the ground" title="Take Twende Green." id="ground-title">
          <p>
            For a growing recycler like Twende Green, these challenges aren&rsquo;t abstract.
            They show up in every load that arrives and every shift on the sorting floor.
          </p>
        </ChapterHeading>

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pains.map((pain, i) => (
            <li key={pain.title} className="reveal rounded-3xl border border-paper/12 bg-ink-soft p-7">
              <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-ember/15 font-display text-ember">
                {i + 1}
              </span>
              <h3 className="mt-6 text-xl font-semibold">{pain.title}</h3>
              <p className="mt-2 leading-relaxed text-paper/70">{pain.body}</p>
            </li>
          ))}
        </ul>

        <figure className="reveal mt-20 border-l-2 border-ember pl-6 sm:pl-10">
          <blockquote className="max-w-4xl font-display text-2xl leading-snug sm:text-4xl">
            The result: it costs more to prepare recyclable material, operations are hard to see,
            and growth is hard to sustain.
          </blockquote>
        </figure>
      </div>
    </section>
  );
}
