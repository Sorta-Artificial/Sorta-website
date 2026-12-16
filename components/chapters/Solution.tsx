import Image from "next/image";
import ChapterHeading from "../ChapterHeading";

const flow = [
  { step: "Acquire", body: "Digitise supplier acquisition and collection, from first contact to pickup." },
  { step: "Centralise", body: "Bring all operational data into one platform instead of notebooks and spreadsheets." },
  { step: "Track", body: "Follow material flows from supplier to facility to finished output." },
  { step: "Identify", body: "AI recognises plastic types as material moves along the line." },
  { step: "Separate", body: "Plastics are automatically separated and ready for shredding." },
];

export default function Solution() {
  return (
    <section id="solution" aria-labelledby="solution-title" className="relative overflow-hidden border-y border-paper/10 bg-ink-soft py-24 sm:py-32">
      <div aria-hidden="true" className="dots pointer-events-none absolute inset-0 text-paper/[0.05]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <ChapterHeading number="03" kicker="Enter Sorta" title="One machine. One platform. One clear flow." id="solution-title">
            <p>
              Sorta is an AI-based sorting machine that comes with an all-in-one platform. Together
              they take plastic from supplier to shred-ready, with every step visible.
            </p>
          </ChapterHeading>
          <Image src="/Logo.png" alt="" width={152} height={154} className="reveal h-28 w-auto self-start lg:self-end" />
        </div>

        <ol className="relative mt-16 grid gap-4 lg:grid-cols-5">
          {flow.map((item, i) => (
            <li key={item.step} className="reveal relative rounded-3xl border border-paper/12 bg-ink p-6">
              <p className="text-sm font-semibold tracking-[0.2em] text-ember">STEP {i + 1}</p>
              <h3 className="mt-3 font-display text-2xl">{item.step}</h3>
              <p className="mt-2 leading-relaxed text-paper/70">{item.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="reveal rounded-3xl bg-ember p-8 text-ink sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em]">The machine</p>
            <h3 className="mt-3 font-display text-3xl">Sorting that sees.</h3>
            <p className="mt-3 text-lg leading-relaxed">
              Computer vision identifies each piece of plastic and automates its separation, so
              waste leaves the line sorted and ready for shredding.
            </p>
          </div>
          <div className="reveal rounded-3xl bg-paper p-8 text-ink sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ink/70">The platform</p>
            <h3 className="mt-3 font-display text-3xl">Operations you can see.</h3>
            <p className="mt-3 text-lg leading-relaxed text-ink/80">
              Suppliers, collections, material flows and sorting data live in one place, giving
              you the visibility to plan, price and scale.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
