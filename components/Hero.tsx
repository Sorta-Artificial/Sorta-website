import Image from "next/image";
import SortingAnimation from "./SortingAnimation";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div aria-hidden="true" className="dots pointer-events-none absolute inset-0 text-paper/[0.06] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <Image
            src="/Sorta.png"
            alt="Sorta"
            width={532}
            height={160}
            loading="eager"
            fetchPriority="high"
            className="-ml-4 h-24 w-auto sm:h-32"
          />
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-ember">
            AI-powered plastic sorting
          </p>
          <h1 className="mt-5 font-display text-5xl leading-[1.02] font-medium sm:text-7xl">
            Every plastic, <span className="text-ember">in its place.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/75">
            Every piece of plastic has a story, and Sorta makes sure it ends in the right place.
            We pair an AI sorting machine with an all-in-one operations platform, so recyclers
            spend less chasing waste and more turning it into value.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#problem"
              className="inline-flex min-h-12 items-center rounded-full bg-ember px-6 font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              Read the story
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center rounded-full border border-paper/25 px-6 font-semibold text-paper transition-colors hover:bg-paper/10"
            >
              Talk to us
            </a>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <SortingAnimation />
        </div>
      </div>
    </section>
  );
}
