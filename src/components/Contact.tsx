import { FormEvent, useState } from "react";
import { Check, Mail, MapPin, Phone } from "lucide-react";
import { business } from "../data/business";

type Props = {
  selectedService: string;
  setSelectedService: (service: string) => void;
};

export function Contact({ selectedService, setSelectedService }: Props) {
  const [status, setStatus] = useState<"idle" | "opened">("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const service = String(data.get("service") ?? "General enquiry");
    const message = String(data.get("message") ?? "").trim();

    const subject = `Travel enquiry: ${service} — ${name}`;
    const body = [
      "Hello Al-Baraq Travels,",
      "",
      `I would like help with: ${service}`,
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      "",
      "Trip details:",
      message,
    ]
      .filter((line) => line !== null)
      .join("\n");

    window.location.href = `mailto:${business.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setStatus("opened");
  }

  const field =
    "mt-2 min-h-12 w-full border border-paper/30 bg-ink-deep/60 px-4 text-sm font-normal normal-case tracking-normal text-paper placeholder:text-paper/55 focus:border-brass-light";

  return (
    <section
      id="contact"
      className="surface-dark bg-ink-deep px-5 py-20 text-paper sm:px-8 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <h2 className="font-display mt-4 text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.03] tracking-tight">
            {business.contact.heading}
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-7 text-paper/80">
            {business.contact.body}
          </p>

          <dl className="mt-10 border-t border-paper/20">
            <div className="border-b border-paper/20 py-4">
              <dt className="field-label text-brass-light">Telephone</dt>
              <dd className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                <a href={business.phoneHref} className="num inline-flex min-h-11 items-center gap-2 font-bold text-paper hover:text-brass-light">
                  <Phone size={15} aria-hidden="true" />
                  {business.phoneDisplay}
                </a>
                <a href={business.secondaryPhoneHref} className="num inline-flex min-h-11 items-center gap-2 font-bold text-paper hover:text-brass-light">
                  {business.secondaryPhoneDisplay}
                </a>
              </dd>
            </div>
            <div className="border-b border-paper/20 py-4">
              <dt className="field-label text-brass-light">Email</dt>
              <dd className="mt-2">
                <a
                  href={`mailto:${business.email}`}
                  className="inline-flex min-h-11 items-center gap-2 break-all font-bold text-paper hover:text-brass-light"
                >
                  <Mail size={15} aria-hidden="true" />
                  {business.email}
                </a>
              </dd>
            </div>
            <div className="border-b border-paper/20 py-4">
              <dt className="field-label text-brass-light">Office</dt>
              <dd className="mt-2 flex items-start gap-2 text-sm leading-6 text-paper/85">
                <MapPin size={15} className="mt-1 shrink-0 text-brass-light" aria-hidden="true" />
                <span>{business.address}. Please call ahead before visiting.</span>
              </dd>
            </div>
          </dl>
        </div>

        <form
          onSubmit={onSubmit}
          className="border-t border-paper/20 pt-8 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0"
        >
          <h3 className="font-display text-3xl font-semibold text-paper">
            {business.contact.formHeading}
          </h3>
          <p className="mt-2 max-w-lg text-xs leading-5 text-paper/75">
            {business.contact.formNote}
          </p>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <label htmlFor="enquiry-name" className="field-label text-paper/90">
              {business.contact.labels.name}
              <input
                id="enquiry-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder={business.contact.placeholders.name}
                className={field}
              />
            </label>
            <label htmlFor="enquiry-email" className="field-label text-paper/90">
              {business.contact.labels.email}
              <input
                id="enquiry-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder={business.contact.placeholders.email}
                className={field}
              />
            </label>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <label htmlFor="enquiry-phone" className="field-label text-paper/90">
              {business.contact.labels.phone}
              <input
                id="enquiry-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder={business.contact.placeholders.phone}
                className={field}
              />
            </label>
            <label htmlFor="enquiry-service" className="field-label text-paper/90">
              {business.contact.labels.service}
              <select
                id="enquiry-service"
                name="service"
                required
                value={selectedService}
                onChange={(event) => setSelectedService(event.target.value)}
                className={field}
              >
                <option value="" className="bg-paper text-ink">
                  Select a service
                </option>
                {business.services.map((service) => (
                  <option key={service.title} value={service.title} className="bg-paper text-ink">
                    {service.title}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label htmlFor="enquiry-message" className="field-label mt-5 block text-paper/90">
            {business.contact.labels.message}
            <textarea
              id="enquiry-message"
              name="message"
              required
              rows={4}
              placeholder={business.contact.placeholders.message}
              className={`${field} py-3`}
            />
          </label>

          <button
            type="submit"
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-paper px-6 text-sm font-bold text-ink transition-colors hover:bg-brass-light sm:w-auto"
          >
            {business.contact.submit}
          </button>

          <div aria-live="polite">
            {status === "opened" && (
              <p className="mt-5 flex gap-2 text-sm leading-6 text-brass-light">
                <Check size={16} className="mt-1 shrink-0" aria-hidden="true" />
                {business.contact.opened}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
