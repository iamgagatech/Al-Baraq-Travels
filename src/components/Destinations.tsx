import { business } from "../data/business";

export function Destinations() {
  return (
    <section id="destinations" className="bg-paper px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.03] tracking-tight text-ink">
              {business.destinations.heading}
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-5 text-muted">{business.destinations.note}</p>
        </div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          {business.destinations.items.map((item, index) => (
            <figure key={item.name} className={index === 1 ? "lg:mt-16" : ""}>
              <div className="overflow-hidden border border-brass/30 bg-sand">
                <img
                  src={item.image}
                  alt={item.alt}
                  width={index === 0 ? 1100 : 500}
                  height={index === 0 ? 619 : 333}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-ink/15 pt-4">
                <div>
                  <h3 className="font-display text-3xl font-semibold leading-none text-ink">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{item.line}</p>
                </div>
                <span className="text-[11px] text-muted">{item.credit}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
