import Image from "next/image";
import Link from "next/link";
import { bookingUrl, naira, tablePackages, ticketReleases, type EventDate } from "@/lib/events";
import { enquiriesConfigured } from "@/lib/table-enquiries";
import { TableEnquiryForm } from "./TableEnquiryForm";
import { RsvpStatus } from "./RsvpStatus";

export function CruiseLanding({ eventDate = "2026-12-16" }: { eventDate?: EventDate }) {
  const firstEvent = eventDate === "2026-12-16";
  const dateLabel = firstEvent ? "16 DECEMBER 2026" : "21 DECEMBER 2026";
  const eventName = firstEvent ? "“FOMO” Starts Here" : "Tropical Fever";
  const ticketUrl = bookingUrl(process.env.GIDICRUISE_DEC21_TICKETS_URL);
  const rsvpUrl = bookingUrl(process.env.GIDICRUISE_DEC16_RSVP_URL);
  const enquiriesAvailable = enquiriesConfigured(process.env);

  return (
    <main className="cruise-landing" id="top">
      <div className="poster-paper" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />
      <a className="skip-link" href="#event-details">Skip to event details</a>
      <header className="cruise-nav">
        <Link className="cruise-logo" href="/" aria-label="Gidicruise home">GIDICRUISE<span>®</span></Link>
        <span className="nav-note">GOOD TIMES. ON REPEAT.</span>
        <a className="text-link" href={firstEvent ? "#table-enquiry" : "#tickets"}>{firstEvent ? "TABLE ENQUIRIES" : "TICKETS & TABLES"}</a>
      </header>

      <section className="cruise-hero" aria-labelledby="cruise-title">
        <div className="poster-backdrop" aria-hidden="true" />
        <p className="presenter-credit">GIDICRUISE <span>×</span> DURETTI CONFETTI <span>×</span> THE BEAT GROUP</p>
        <p className="hero-present">PRESENT</p>
        <h1 id="cruise-title"><span>LAGOS</span><span>LANDING</span></h1>
        <div className="campaign-season"><span>DECEMBER</span><span>2026</span></div>
        <div className="campaign-programme">
          <div className="poster-parachutist" aria-hidden="true">
            <Image className="poster-parachutist-art" src="/images/poster/parachutist.png" alt="" width={1199} height={1312} sizes="(max-width: 760px) 190px, 28vw" priority />
          </div>
          <span className="poster-city-label" aria-hidden="true">LAGOS</span>
          <nav aria-label="December events" className="event-programme">
            <Link href="/december-16" className="programme-row" aria-current={firstEvent ? "page" : undefined}>
              <span className="programme-mark" aria-hidden="true">LL</span><span className="programme-name">“FOMO” STARTS HERE</span><span className="programme-date"><strong>16TH</strong><span>DECEMBER</span></span>
            </Link>
            <Link href="/december-21" className="programme-row" aria-current={!firstEvent ? "page" : undefined}>
              <span className="programme-mark" aria-hidden="true">LL</span><span className="programme-name">TROPICAL FEVER</span><span className="programme-date"><strong>21ST</strong><span>DECEMBER</span></span>
            </Link>
            <div className="programme-row programme-announcement">
              <span className="programme-mark" aria-hidden="true">LL</span><span className="programme-name">LAST CALL<span className="programme-soon">DETAILS COMING SOON</span></span><span className="programme-date"><strong>28TH</strong><span>DECEMBER</span></span>
            </div>
          </nav>
          <div className="campaign-action"><span>{eventName.toUpperCase()} / <em className="accent-fact">{dateLabel}</em></span><a href={firstEvent ? "#table-enquiry" : "#tickets"} className="outline-button">{firstEvent ? "TABLE ENQUIRIES" : "TICKETS & TABLES"}</a></div>
        </div>
      </section>

      <section className="cruise-intro" id="event-details" aria-labelledby="intro-title">
        <div className="intro-caption"><span className="intro-monogram" aria-hidden="true">LL</span><p className="kicker">{dateLabel}</p></div>
        <div><h2 id="intro-title">{firstEvent ? <>“FOMO”<br />starts here.</> : <>Tropical<br />fever.</>}</h2><p>{firstEvent ? "Join us on 16 December. Enquire about a table below and we’ll be in touch to confirm your reservation." : "Join us on 21 December. Find your ticket release or bring your people together at a table."}</p></div>
      </section>

      {firstEvent ? <RsvpStatus url={rsvpUrl} /> : <>
        <section className="ticket-section" id="tickets" aria-labelledby="tickets-title">
          <div className="ticket-heading"><p className="kicker">21 DECEMBER / TICKETS</p><h2 id="tickets-title">Make your<br />landing.</h2><p>300 TICKETS ACROSS THREE RELEASES</p></div>
          <div className="ticket-options">
            <p className="booking-note">Find your release.</p>
            {ticketReleases.map(ticket => <div className="ticket-row" key={ticket.name}><span>{ticket.name}<span className="ticket-description">{ticket.quantity} TICKETS ALLOCATED</span></span><span className="ticket-price">{naira(ticket.price)}</span></div>)}
            {ticketUrl ? <a className="outline-button ticket-booking" href={ticketUrl}>GET TICKETS FOR 21 DECEMBER</a> : <p className="form-message">Ticket sales are opening soon. The booking link will appear here when live.</p>}
            <p className="ticket-footnote">Release allocations shown above. Current availability is confirmed at checkout.</p>
          </div>
        </section>
        <section className="table-section" aria-labelledby="tables-title">
          <div className="section-heading"><p className="kicker">21 DECEMBER / TABLE PACKAGES</p><h2 id="tables-title">Bring your people.</h2></div>
          <div className="table-packages">{tablePackages.map(pkg => <article className="table-package" key={pkg.id}>
            <div className="table-package-top"><h3>{pkg.name}</h3><span>{pkg.guests} PEOPLE</span></div>
            <p className="package-total">{naira(pkg.total)}<span>TOTAL PACKAGE</span></p>
            <dl><div><dt>Spend</dt><dd>{naira(pkg.spend)}</dd></div><div><dt>Reservation</dt><dd>{naira(pkg.reservation)}</dd></div></dl>
            <a href="#table-enquiry" className="package-enquiry">ENQUIRE ABOUT A TABLE</a>
          </article>)}</div>
        </section>
      </>}

      <section className="ticket-section enquiry-section" id="table-enquiry" aria-labelledby="enquiry-title">
        <div className="ticket-heading"><p className="kicker">{dateLabel} / TABLE ENQUIRIES</p><h2 id="enquiry-title">A table for<br />your people.</h2><p>ENQUIRE NOW. WE’LL CONFIRM WITH YOU.</p></div>
        <TableEnquiryForm key={eventDate} eventDate={eventDate} available={enquiriesAvailable} />
      </section>
      <footer className="cruise-footer"><Link href="/" className="cruise-logo">GIDICRUISE<span>®</span></Link><span>LAGOS LANDING / DECEMBER 2026</span><a href="#top">BACK TO TOP</a></footer>
    </main>
  );
}
