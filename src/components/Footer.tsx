import { business } from "../data/business";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="surface-dark border-t border-paper/15 bg-ink-deep px-5 py-12 text-paper sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr]">
          <div>
            <div className="flex min-h-11 items-center gap-3">
              <BrandMark className="h-10 w-20 shrink-0" decorative />
              <span className="font-display text-2xl font-semibold leading-none">
                {business.name}
              </span>
            </div>
            <p className="mt-4 text-sm leading-6 text-paper/75">
              {business.legalName}
              <br />
              {business.address}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <p className="text-xs font-bold text-brass-light">Explore</p>
            <ul className="mt-4 space-y-1">
              {business.nav.map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="inline-flex min-h-10 items-center text-sm text-paper/80 transition-colors hover:text-brass-light"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-bold text-brass-light">Contact</p>
            <ul className="mt-3 text-sm text-paper/85">
              <li>
                <a href={business.phoneHref} className="num inline-flex min-h-11 items-center hover:text-brass-light">
                  {business.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={business.secondaryPhoneHref} className="num inline-flex min-h-11 items-center hover:text-brass-light">
                  {business.secondaryPhoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${business.email}`} className="inline-flex min-h-11 items-center break-all hover:text-brass-light">
                  {business.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-paper/15 pt-6 text-xs text-paper/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {business.legalName}. All rights reserved.</p>
          <a
            href="http://gagatech.dev"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center font-semibold text-paper/85 transition-colors hover:text-brass-light"
          >
            Designed by Gaga Tech
          </a>
        </div>
      </div>
    </footer>
  );
}
