# December 2026 events

The homepage shows the full Lagos Landing programme. Both December 16 and December 21 details live on one page; `/december-16` and `/december-21` open that same page and scroll to the matching night. Legacy `/ovmbr` and `/nocturnal` routes redirect to the homepage for compatibility with older links. Old 2025 checkout links have been removed.

December 16 collects **table enquiries**, not confirmed reservations or RSVP entries: first name, last name, email address, WhatsApp number. The confirmation copy tells guests the team will follow up. Limited RSVP is a separate link, hidden until December 10, 2026 at 00:00 Africa/Lagos (UTC+01:00). This midnight time is an implementation assumption; adjust `RsvpStatus.tsx` if a different launch time is required. The page never announces live RSVP without a configured URL.

December 21 has one **Get tickets & tables** button opening the EXA checkout popup. Ticket and table prices are displayed only inside checkout, not on the website. There is no table enquiry form for that night.

| Table | Total (NGN) | Spend (NGN) | Reservation (NGN) | People |
| --- | ---: | ---: | ---: | ---: |
| Cabana | 2,000,000 | 1,600,000 | 400,000 | 12 |
| Terrace | 1,750,000 | 1,400,000 | 350,000 | 10 |
| Pool Side | 1,500,000 | 1,200,000 | 300,000 | 8 |
| Pool Side | 1,000,000 | 800,000 | 200,000 | 6 |

December 21 ticket inventory to create on the ticketing platform:

| Release | Price (NGN) | Allocation |
| --- | ---: | ---: |
| Early Bird | 30,000 | 10 |
| First Release | 40,000 | 50 |
| Final Release | 50,000 | 240 |
| Total | | 300 |

Allocations are not live remaining stock. Checkout must own inventory, release scheduling, and payment confirmation. No event has been created on an external platform by this code change. Platform/account, venue, times, checkout URL, release opening rules, and applicable fees remain to be confirmed.

## Campaign identity

The supplied Lagos Landing poster identifies December 16 as **“FOMO” Starts Here**, December 21 as **Tropical Fever**, and December 28 as **Last Call**. December 28 is an announcement only; there is no booking or pricing flow for it yet. The campaign is presented by Gidicruise × Duretti Confetti × The Beat Group.

The theme uses bundled Unbounded for extended, heavy display lettering and Archivo for body copy. These are a visual match to the reference direction, not an identification of the poster’s original typeface. Both fonts include their Open Font Licenses in `public/fonts`. The original poster is retained at `public/images/lagos-landing-2026.png`, used for the social preview. Separate AI-assisted background and parachutist extractions power the live poster composition; see `docs/poster-assets.md` for asset paths and generation prompts.

## Runtime setup

Set these server-only environment variables in `.env.local` and the production host:

- `GIDICRUISE_DEC16_RSVP_URL`: confirmed HTTPS RSVP page. It is only linked on or after December 10.
- `GIDICRUISE_DEC21_TICKETS_URL`: confirmed HTTPS EXA event URL (`https://exa.theexhibit.co/events/<eventId>`). The site loads EXA’s popup checkout embed from that URL; without it, ticket sales show as opening soon.
- `GIDICRUISE_ENQUIRIES_URL`: the approved HTTPS enquiry storage endpoint (Apps Script web app `/exec` URL).
- `GIDICRUISE_ENQUIRIES_SECRET`: a shared secret of at least 32 characters. Never put this in browser code or documentation.

No enquiry data is written to browser storage, local files, or Solace’s existing guestlist. Storage is a **new** Google Sheet + Apps Script project; see `docs/table-enquiries-setup.md`. Local `.env.local` is configured and live Sheet persistence has been verified; production host env and website deploy remain separate.

The Next.js route `POST /api/table-enquiries` validates the fields for **December 16 only**. It sends server-to-server JSON containing `firstName`, `lastName`, `email`, `whatsapp`, `eventDate: "2026-12-16"`, `tablePackage: ""`, `secret`, `source: "gidicruise-website"`, `type: "table-enquiry"`. The receiving endpoint must durably store the enquiry before returning HTTP success and `{ "ok": true, "status": "saved" }` or `{ "ok": true, "status": "existing" }`. It should deduplicate retries by normalized email + event date and keep first/last names and phone numbers as text. Failed/unconfirmed writes never display success. Deploy a Next.js server runtime; a static export cannot serve this endpoint.

The site does not automatically create or charge for table reservations. December 21 tables are sold through the same EXA checkout as tickets; the site's "Book a table" button opens that checkout.

## EXA December 21 event

New event created (do not reuse this ID for other campaigns):

- Event ID: `LL-2026-y0civ94vp`
- Dashboard: https://exa-dashboard.theexhibit.co/events/LL-2026-y0civ94vp
- Public checkout: https://exa.theexhibit.co/events/LL-2026-y0civ94vp
- Local `.env.local` sets `GIDICRUISE_DEC21_TICKETS_URL` to that public URL
- Site checkout: EXA popup embed via `https://exa.theexhibit.co/embed/tickets.js` (`ExaTickets.open`), with the public event URL as fallback

Venue/full address, description and dress code are **TBA**; the public checkout displays “Time to be announced” for the unset start time. Confirmed setup: only Early Bird active; First Release and Final Release are inactive and will be enabled manually after Early Bird sells out; one table per package; checkout charges the full package total. Ticket inventory matches the table above. Pool Side packages are listed in EXA as “Pool Side (8)” and “Pool Side (6)”. Inherited fee defaults were left alone.

## Validation

Run `node --test tests/apps-script.test.mjs`, `node --experimental-strip-types --test tests/table-enquiries.test.mjs`, and `npm run build`. Unit tests mock the storage endpoint and Apps Script runtime; live persistence requires the approved destination and credentials. After connecting it, verify an enquiry appears in storage, a retry does not duplicate it, a failed write retains entered form data, and December 21 payloads are rejected.
