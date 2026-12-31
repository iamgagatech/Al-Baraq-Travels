import { Phone } from "lucide-react";
import { business } from "../data/business";

export function Hero() {
  return (
    <section id="top" className="bg-paper">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14 lg:pb-24 lg:pt-20">
        <div>
          <p className="text-sm font-semibold text-muted">{business.legalName}</p>
          <h1 className="font-display mt-3 max-w-2xl text-[clamp(3rem,6.2vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.015em] text-ink">
            {business.hero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-body sm:text-[1.0625rem]">
            {business.hero.supporting}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center bg-ink px-6 text-sm font-bold text-paper transition-colors hover:bg-oxblood"
            >
              {business.hero.primaryCta}
            </a>
            <a
              href={business.phoneHref}
              className="num inline-flex min-h-12 items-center justify-center gap-2 border border-ink/30 px-6 text-sm font-bold text-ink transition-colors hover:border-oxblood hover:text-oxblood"
            >
              <Phone size={16} aria-hidden="true" />
              {business.hero.phoneCta}
            </a>
          </div>

          <div className="mt-11 space-y-1 border-t border-ink/15 pt-5 text-sm text-muted">
            {business.hero.proof.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden border border-brass/40 bg-sand">
          <img
            src={business.hero.image}
            alt={business.hero.imageAlt}
            width={500}
            height={754}
            fetchPriority="high"
            decoding="async"
            className="h-[420px] w-full object-cover object-[50%_40%] sm:h-[520px] lg:h-[640px]"
          />
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 bg-ink/90 px-5 py-3.5 text-xs text-paper">
            <span>From Ikeja, Lagos</span>
            <span className="text-brass-light">{business.hero.imageCredit}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
