import { business } from "../data/business";

export function About() {
  return (
    <section id="about" className="surface-dark bg-ink px-5 py-20 text-paper sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <h2 className="font-display max-w-xl text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.03] tracking-tight">
            {business.about.heading}
          </h2>
          <div className="mt-7 max-w-xl space-y-5 text-[15px] leading-7 text-paper/85">
            {business.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <a
            href="#contact"
            className="mt-8 inline-flex min-h-11 items-center border-b border-brass-light text-sm font-bold text-brass-light transition-colors hover:text-paper"
          >
            Talk to a consultant
          </a>
        </div>

        <dl className="self-center border-t border-paper/20">
          {business.about.credentials.map(([label, value]) => (
            <div
              key={label}
              className="grid gap-1.5 border-b border-paper/20 py-5 sm:grid-cols-[0.9fr_1.1fr] sm:gap-6"
            >
              <dt className="field-label text-brass-light">{label}</dt>
              <dd className="text-sm leading-6 text-paper/90">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
