import { contact, socials } from "@/lib/site";
import ContactForm from "../ContactForm";
import SocialIcon from "../SocialIcon";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden="true" className="dots pointer-events-none absolute inset-0 text-paper/[0.05] [mask-image:radial-gradient(ellipse_at_bottom,black,transparent_70%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.3fr]">
        <div className="reveal">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ember">The next chapter</p>
          <h2 id="contact-title" className="mt-5 font-display text-4xl leading-tight font-medium sm:text-5xl">
            Let&rsquo;s write it together.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-paper/70">
            Whether you run an MRF, reprocess plastics or manage commercial waste, we&rsquo;d love to
            show you what Sorta can do for your operation.
          </p>

          <dl className="mt-10 space-y-5">
            <div>
              <dt className="text-sm uppercase tracking-[0.2em] text-paper/60">Email</dt>
              <dd className="mt-1 text-lg">
                <a href={`mailto:${contact.email}`} className="underline decoration-ember underline-offset-4 hover:text-ember">
                  {contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm uppercase tracking-[0.2em] text-paper/60">Phone</dt>
              <dd className="mt-1 text-lg">
                <a href={contact.phoneHref} className="underline decoration-ember underline-offset-4 hover:text-ember">
                  {contact.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm uppercase tracking-[0.2em] text-paper/60">Location</dt>
              <dd className="mt-1 text-lg">{contact.location}</dd>
            </div>
          </dl>

          <h3 className="mt-12 text-sm uppercase tracking-[0.2em] text-paper/60">Follow the story</h3>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {socials.map((s) => (
              <li key={s.network}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 items-center gap-3 rounded-2xl border border-paper/12 px-4 py-3 transition-colors hover:border-ember hover:text-ember"
                >
                  <SocialIcon network={s.network} />
                  <span className="flex flex-col leading-tight">
                    <span className="text-sm font-medium">{s.label}</span>
                    <span className="text-xs text-paper/60">{s.handle}</span>
                  </span>
                  <span className="visually-hidden">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
