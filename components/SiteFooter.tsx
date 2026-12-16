import Image from "next/image";
import { contact, navLinks, socials } from "@/lib/site";
import SocialIcon from "./SocialIcon";

export default function SiteFooter() {
  return (
    <footer className="border-t border-paper/10 py-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div>
          <a href="#top" className="inline-flex items-center gap-2 rounded-md">
            <Image src="/Logo.png" alt="" width={152} height={154} className="h-9 w-auto" />
            <Image src="/Sorta.png" alt="Sorta" width={532} height={160} className="h-12 w-auto" />
          </a>
          <p className="mt-5 font-display text-2xl">
            Every plastic, <span className="text-ember">in its place.</span>
          </p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-paper/60">
            AI-powered plastic sorting and an all-in-one platform for recyclers.
          </p>
          <a href={`mailto:${contact.email}`} className="mt-4 inline-block text-sm underline decoration-ember underline-offset-4">
            {contact.email}
          </a>
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm text-paper/70">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-paper">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex flex-wrap gap-2" aria-label="Social media">
          {socials.map((s) => (
            <li key={s.network}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-11 items-center justify-center rounded-full border border-paper/15 text-paper/80 transition-colors hover:border-ember hover:text-ember"
              >
                <SocialIcon network={s.network} />
                <span className="visually-hidden">{s.label} {s.handle} (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mx-auto mt-12 max-w-7xl px-5 text-xs text-paper/50 sm:px-8">
        &copy; Sorta. All rights reserved.
      </p>
    </footer>
  );
}
