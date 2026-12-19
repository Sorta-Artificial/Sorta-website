// The tagline as a closing scene: its words start scattered like an unsorted load
// and settle into line as the section scrolls into view.
// Without scroll-driven animation support (or with reduced motion), it simply reads in place.

const words = [
 // { text: "Every", accent: false, x: "-22vw", y: "-3rem", r: "-12deg" },
  { text: "Sorta,", accent: false, x: "18vw", y: "-4rem", r: "10deg" },
  { text: "knows", accent: true, x: "-24vw", y: "9rem", r: "20deg" },
  //{ text: "its", accent: true, x: "4vw", y: "12rem", r: "-16deg" },
  //{ text: "place.", accent: true, x: "22vw", y: "6rem", r: "8deg" },
];

// Unsorted dots on the left converge into two clean streams on the right.
const dots = Array.from({ length: 24 }, (_, i) => ({ ember: i % 3 !== 1 }));

export default function TaglineFinale() {
  return (
    <section aria-labelledby="tagline-title" className="tagline-scene relative overflow-hidden py-32 sm:py-44">
      <div aria-hidden="true" className="dots pointer-events-none absolute inset-0 text-paper/[0.05]" />

      <div className="relative mx-auto max-w-7xl px-5 text-center sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-paper/70">
          The whole story, in two words
        </p>

        <h2 id="tagline-title" className="mt-8 font-display text-5xl leading-[1.05] font-medium sm:text-7xl lg:text-8xl">
          {words.map((w, i) => (
            <span key={w.text}>
              <span
                className={`tagline-piece inline-block ${w.accent ? "text-ember" : ""}`}
                style={{ "--from-x": w.x, "--from-y": w.y, "--from-r": w.r } as React.CSSProperties}
              >
                {w.text}
              </span>
              {i < words.length - 1 && " "}
            </span>
          ))}
        </h2>

        <div aria-hidden="true" className="mx-auto mt-14 flex max-w-xl flex-col gap-3">
          <div className="tagline-stream flex justify-center gap-2" style={{ "--stream-shift": "-1.5rem" } as React.CSSProperties}>
            {dots.filter((d) => d.ember).map((_, i) => (
              <span key={i} className="size-2.5 rounded-full bg-ember" />
            ))}
          </div>
          <div className="tagline-stream flex justify-center gap-2" style={{ "--stream-shift": "1.5rem" } as React.CSSProperties}>
            {dots.filter((d) => !d.ember).map((_, i) => (
              <span key={i} className="size-2.5 rounded-full bg-paper" />
            ))}
          </div>
        </div>

        <p className="mx-auto mt-14 max-w-2xl text-lg leading-relaxed text-paper/70">
          It&rsquo;s more than a tagline. It&rsquo;s what every supplier record, every tracked load
          and every sorted stream on a Sorta line is built around.
        </p>
      </div>
    </section>
  );
}
