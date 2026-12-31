# Owner handoff — Al-Baraq Travels and Tours Ltd

This site was rebuilt from a private draft that contained demo notices, placeholder slots and unverified contact details. All demo/placeholder UI has been removed. Every fact now published on the site is backed by a public source below; nothing has been invented.

## Verified information used

| Detail | Value | Source |
| --- | --- | --- |
| Legal / trading name | Al-Baraq Travels and Tours Ltd / Al-Baraq Travels | South African Tourism SA Specialist directory; FineLib business listing |
| Primary phone | 0802 402 9843 | FineLib listing; supplied lead data |
| Secondary phone | 0909 318 8119 | FineLib listing; SA Specialist directory |
| Email | info@albaraqtravels.com.ng | FineLib listing; SA Specialist directory; existing `albaraqtravels.com.ng` |
| Area / street | Adegbola Street, Anifowoshe, Ikeja, Lagos | FineLib listing; SA Specialist directory |
| Services | Airline reservations & ticketing, hotels, airport transfers, leisure & group travel, outbound holiday & cruise packages, visa services, corporate travel; study-abroad travel from the supplied brief | Business description on SA Specialist directory & FineLib; supplied brief |
| Consultant credential | Yusuf Sakariyau Ayofe, SA Specialist (South African Tourism), diploma in Airline Ticketing & Reservation, Sabre / Amadeus / Galileo | [SA Specialist profile](https://saspecialist.southafrica.net/ng/en/listing/entry/yusuf-sakariyau) |
| Existing domain | albaraqtravels.com.ng | SA Specialist directory; SEO audit snapshot |
| Logo | Winged-A brass seal with oxblood wings | Public company listing logo; recreated as a crisp vector in `src/components/BrandMark.tsx` |

## Still to confirm with the owner

These were deliberately **not** published rather than guessed:

1. **Exact street number** — public listings disagree (9 vs 44 Adegbola Street; a third listing gives Victory Plaza, 57 Obafemi Awolowo Way). The site says "Adegbola Street, Anifowoshe, Ikeja" and asks visitors to call ahead. Update `business.address` and the JSON-LD `streetAddress` in `index.html` once confirmed.
2. **WhatsApp** — unconfirmed on 0802 402 9843, so no WhatsApp button is shown. If confirmed, add it to `business` and the contact components.
3. **Social profiles** — the draft's Instagram, LinkedIn and Facebook handles could not be verified, so they were removed rather than risk linking to the wrong accounts. Add verified URLs to the footer when available.
4. **Opening hours** — not published because none are verified.
5. **Photography** — no office or team photo was available; the brief's `[COLLECT FROM OWNER]` placeholder was removed. Owner-approved office/team imagery can be added to the About section when supplied. Current imagery is local, credited Pexels photography.
6. **Reviews / Google listing** — the draft's "3.0 / 5 from 3 reviewers" snapshot was removed as stale and misleading. Add a verified Google Business listing link and permission-based testimonials only when available.
7. **Enquiry delivery** — the form composes a pre-filled email to `info@albaraqtravels.com.ng` using the visitor's own mail app. It does not silently claim to have sent anything. If a server-side form endpoint or CRM integration is later provided, replace `onSubmit` in `src/components/Contact.tsx`.
8. **Canonical / OG domain** — `index.html`, `robots.txt` and `sitemap.xml` assume production on `https://albaraqtravels.com.ng/`. Update these if the site launches on a different domain.
