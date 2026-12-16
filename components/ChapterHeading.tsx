type Props = {
  number: string;
  kicker: string;
  title: string;
  id: string;
  /** dark = on ink, light = on paper, accent = on ember */
  tone?: "dark" | "light" | "accent";
  children?: React.ReactNode;
};

export default function ChapterHeading({ number, kicker, title, id, tone = "dark", children }: Props) {
  const muted = tone === "dark" ? "text-paper/70" : tone === "light" ? "text-ink/70" : "text-ink";
  const rule = tone === "dark" ? "bg-paper/20" : "bg-ink/20";
  return (
    <header className="reveal max-w-3xl">
      <p className={`flex items-center gap-4 text-sm font-semibold uppercase tracking-[0.2em] ${muted}`}>
        <span className={tone === "dark" ? "text-ember" : "text-ink"}>Chapter {number}</span>
        <span aria-hidden="true" className={`h-px w-12 ${rule}`} />
        <span>{kicker}</span>
      </p>
      <h2 id={id} className="mt-5 font-display text-3xl leading-tight font-medium sm:text-5xl">
        {title}
      </h2>
      {children && <div className={`mt-6 text-lg leading-relaxed ${muted}`}>{children}</div>}
    </header>
  );
}
