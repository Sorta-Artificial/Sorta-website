import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import Problem from "@/components/chapters/Problem";
import OnTheGround from "@/components/chapters/OnTheGround";
import Solution from "@/components/chapters/Solution";
import Value from "@/components/chapters/Value";
import Audience from "@/components/chapters/Audience";
import Market from "@/components/chapters/Market";
import TaglineFinale from "@/components/chapters/TaglineFinale";
import Contact from "@/components/chapters/Contact";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="visually-hidden fixed left-4 top-4 z-[60] rounded-full bg-ember px-5 py-3 font-semibold text-ink"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Problem />
        <OnTheGround />
        <Solution />
        <Value />
        <Audience />
        <Market />
        <TaglineFinale />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
