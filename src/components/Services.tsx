import {
  BriefcaseBusiness,
  CarFront,
  FileCheck2,
  GraduationCap,
  Hotel,
  Plane,
  SunMedium,
  Users,
} from "lucide-react";
import { business, type Service } from "../data/business";

const iconMap = {
  plane: Plane,
  file: FileCheck2,
  school: GraduationCap,
  hotel: Hotel,
  car: CarFront,
  users: Users,
  sun: SunMedium,
  briefcase: BriefcaseBusiness,
} as const;

function ServiceColumn({
  items,
  onChoose,
}: {
  items: readonly Service[];
  onChoose: (service: string) => void;
}) {
  return (
    <ul className="border-b border-ink/15">
      {items.map((service) => {
        const Icon = iconMap[service.icon];
        return (
          <li key={service.title}>
            <button
              type="button"
              onClick={() => onChoose(service.title)}
              className="group flex w-full items-start gap-5 border-t border-ink/15 py-5 text-left transition-colors hover:bg-sand/70 sm:px-3"
              aria-label={`Enquire about ${service.title}`}
            >
              <span className="flex-1">
                <span className="flex items-center gap-2.5 font-display text-[1.65rem] font-semibold leading-tight text-ink sm:text-[1.8rem]">
                  <Icon size={19} strokeWidth={1.5} className="shrink-0 text-oxblood" aria-hidden="true" />
                  {service.title}
                </span>
                <span className="mt-1.5 block text-sm leading-6 text-muted">{service.detail}</span>
                <span className="mt-3 inline-block text-[11px] font-bold uppercase tracking-[0.12em] text-oxblood">
                  Enquire
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function Services({ onChoose }: { onChoose: (service: string) => void }) {
  const midpoint = Math.ceil(business.services.length / 2);
  return (
    <section id="services" className="bg-paper px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <h2 className="font-display max-w-xl text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.03] tracking-tight text-ink">
            {business.servicesIntro.heading}
          </h2>
          <p className="max-w-lg text-[15px] leading-7 text-muted lg:justify-self-end">
            {business.servicesIntro.body}
          </p>
        </div>

        <div className="mt-12 grid gap-x-12 md:grid-cols-2">
          <ServiceColumn items={business.services.slice(0, midpoint)} onChoose={onChoose} />
          <ServiceColumn items={business.services.slice(midpoint)} onChoose={onChoose} />
        </div>
      </div>
    </section>
  );
}
