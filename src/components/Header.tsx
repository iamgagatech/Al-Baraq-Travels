import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { business } from "../data/business";
import { BrandMark } from "./BrandMark";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/15 bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-8">
        <a href="#top" className="flex min-h-11 items-center gap-2 sm:gap-2.5" aria-label={`${business.legalName} home`}>
          <BrandMark className="h-7 w-14 shrink-0 sm:h-10 sm:w-20" decorative />
          <span className="flex flex-col">
            <span className="font-display text-[1.35rem] font-semibold leading-none tracking-tight text-ink sm:text-[1.6rem] lg:text-[1.85rem]">
              Al-Baraq
            </span>
            <span className="mt-1 hidden text-[9px] font-bold uppercase tracking-[0.22em] text-muted sm:block">
              Travels &amp; Tours Ltd
            </span>
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {business.nav.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="flex min-h-11 items-center border-b-2 border-transparent text-[13px] font-semibold text-body transition-colors hover:border-brass hover:text-oxblood"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={business.phoneHref}
            className="inline-flex min-h-11 items-center gap-1.5 px-1 text-[13px] font-bold text-ink transition-colors hover:text-oxblood sm:gap-2 sm:px-2"
            aria-label={`Call Al-Baraq Travels on ${business.phoneDisplay}`}
          >
            <Phone size={16} aria-hidden="true" />
            <span className="num hidden sm:inline">{business.phoneDisplay}</span>
            <span className="sm:hidden">Call</span>
          </a>
          <a
            href="#contact"
            className="hidden min-h-11 items-center bg-ink px-5 text-[13px] font-bold text-paper transition-colors hover:bg-oxblood md:inline-flex"
          >
            Start an enquiry
          </a>
          <button
            type="button"
            className="grid min-h-11 min-w-11 place-items-center border border-ink/20 text-ink transition-colors hover:border-oxblood hover:text-oxblood lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-ink/15 bg-paper lg:hidden"
        >
          <div className="mx-auto max-w-7xl px-5 py-4 sm:px-8">
            {business.nav.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center border-b border-ink/10 text-base font-semibold text-ink"
              >
                {label}
              </a>
            ))}
            <div className="mt-5 flex flex-col gap-3">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-flex min-h-12 items-center justify-center bg-ink px-5 text-sm font-bold text-paper"
              >
                Start an enquiry
              </a>
              <p className="text-xs leading-6 text-muted">
                Or call <a href={business.phoneHref} className="num font-bold text-ink underline underline-offset-2">{business.phoneDisplay}</a>
                {" or email "}
                <a href={`mailto:${business.email}`} className="font-bold text-ink underline underline-offset-2">
                  {business.email}
                </a>
              </p>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
