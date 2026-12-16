import ChapterHeading from "../ChapterHeading";

export default function Market() {
  return (
    <section id="market" aria-labelledby="market-title" className="bg-ember py-24 text-ink sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <ChapterHeading number="06" kicker="The opportunity" title="A market growing as fast as the problem." id="market-title" tone="accent" />

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          <div className="reveal rounded-3xl bg-ink p-8 text-paper sm:p-10 lg:col-span-2">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-paper/70">
              Automated plastic sorting machines, global market
            </p>
            <div className="mt-8 flex flex-wrap items-end gap-x-8 gap-y-6">
              <div>
                <p className="font-display text-5xl sm:text-6xl">$2.1B</p>
                <p className="mt-2 text-paper/70">in 2024</p>
              </div>
              <svg aria-hidden="true" className="mb-6 hidden h-6 w-20 text-paper/40 sm:block" viewBox="0 0 80 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M0 12h74M64 4l10 8-10 8" />
              </svg>
              <div>
                <p className="font-display text-5xl sm:text-6xl">$4.8B</p>
                <p className="mt-2 text-paper/70">projected by 2033</p>
              </div>
            </div>
            <p className="mt-8 border-t border-paper/15 pt-6 text-lg">
              <strong className="font-semibold">9.6% CAGR</strong>
              <span className="text-paper/70"> across 2024&ndash;2033</span>
            </p>
          </div>

          <div className="reveal rounded-3xl bg-ink p-8 text-paper sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-paper/70">
              Share of AI-powered recycling robot market
            </p>
            <p className="mt-8 font-display text-5xl sm:text-6xl">47.8%</p>
            <p className="mt-2 text-paper/70">held by plastic sorting (2026 breakdown)</p>
            <div
              role="img"
              aria-label="Plastic sorting: 47.8% of the AI-powered recycling robot market"
              className="mt-8 h-3 overflow-hidden rounded-full bg-paper/15"
            >
              <div className="h-full rounded-full bg-ember" style={{ width: "47.8%" }} />
            </div>
          </div>
        </div>
        <p className="mt-6 text-sm text-ink/80">Figures are industry market estimates.</p>
      </div>
    </section>
  );
}
