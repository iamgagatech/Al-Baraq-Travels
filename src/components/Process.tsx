import { business } from "../data/business";

export function Process() {
  return (
    <section className="bg-sand px-5 py-16 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.03] tracking-tight text-ink">
          {business.process.heading}
        </h2>
        <ol className="mt-10 border-t border-ink/20 md:grid md:grid-cols-3">
          {business.process.steps.map(([title, body]) => (
            <li
              key={title}
              className="border-b border-ink/20 py-7 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0"
            >
              <h3 className="font-display text-[1.75rem] font-semibold leading-tight text-ink">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">{body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl text-xs leading-5 text-muted">{business.process.note}</p>
      </div>
    </section>
  );
}
