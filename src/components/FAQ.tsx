import { ChevronDown } from "lucide-react";
import { business } from "../data/business";

export function FAQ() {
  return (
    <section id="faq" className="bg-paper px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <h2 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.03] tracking-tight text-ink">
            {business.faq.heading}
          </h2>
        </div>
        <div className="border-t border-ink/20">
          {business.faq.items.map(([question, answer]) => (
            <details key={question} className="group border-b border-ink/20">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[15px] font-bold text-ink [&::-webkit-details-marker]:hidden">
                <span>{question}</span>
                <ChevronDown
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-oxblood transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="pb-6 pr-8 text-sm leading-6 text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
