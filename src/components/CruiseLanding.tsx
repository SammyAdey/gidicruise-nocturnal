import Image from "next/image";
import Link from "next/link";
import { bookingUrl, exaTicketCheckout, naira, tablePackages, ticketReleases } from "@/lib/events";
import { enquiryEnvironment, siteConfig } from "@/lib/site-config";
import { enquiriesConfigured } from "@/lib/table-enquiries";
import { TableEnquiryForm } from "./TableEnquiryForm";
import { ExaTicketButton } from "./ExaTicketButton";
import { RsvpStatus } from "./RsvpStatus";
import { ScrollToEvent } from "./ScrollToEvent";

export function CruiseLanding({ focus }: { focus?: "december-16" | "december-21" } = {}) {
  const tickets = exaTicketCheckout(siteConfig.ticketsUrl);
  const rsvpUrl = bookingUrl(siteConfig.rsvpUrl);
  const enquiriesAvailable = enquiriesConfigured(enquiryEnvironment());

  return (
    <main className="cruise-landing" id="top">
      {focus ? <ScrollToEvent id={focus} /> : null}
      <div className="poster-paper" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />
      <a className="skip-link" href="#december-16">Skip to event details</a>
      <header className="cruise-nav">
        <Link className="cruise-logo" href="/" aria-label="Gidicruise home">GIDICRUISE<span>®</span></Link>
        <span className="nav-note">GOOD TIMES. ON REPEAT.</span>
        <a className="text-link" href="#december-16">TABLE ENQUIRIES</a>
      </header>

      <section className="cruise-hero" aria-labelledby="cruise-title">
        <div className="poster-backdrop" aria-hidden="true" />
        <ul className="partner-logos" aria-label="Presented by">
          <li>
            <Image className="partner-logo partner-logo-gidi" src="/images/partners/gidicruise.png" alt="Gidicruise" width={1024} height={162} sizes="(max-width: 760px) 42vw, 220px" priority />
          </li>
          <li>
            <Image className="partner-logo partner-logo-duretti" src="/images/partners/duretti-confetti.png" alt="Duretti Confetti" width={1024} height={471} sizes="(max-width: 760px) 38vw, 200px" priority />
          </li>
          <li>
            <Image className="partner-logo partner-logo-beat" src="/images/partners/the-beat-group.png" alt="The Beat Group" width={799} height={674} sizes="(max-width: 760px) 28vw, 132px" priority />
          </li>
        </ul>
        <p className="hero-present">PRESENT</p>
        <h1 id="cruise-title"><span>LAGOS</span><span>LANDING</span></h1>
        <div className="campaign-season"><span>DECEMBER</span><span>2026</span></div>
        <div className="campaign-programme">
          <div className="poster-parachutist" aria-hidden="true">
            <Image className="poster-parachutist-art" src="/images/poster/parachutist.png" alt="" width={1199} height={1312} sizes="(max-width: 760px) 190px, 28vw" priority />
          </div>
          <span className="poster-city-label" aria-hidden="true">LAGOS</span>
          <nav aria-label="December events" className="event-programme">
            <a href="#december-16" className="programme-row programme-fomo">
              <span className="programme-mark" aria-hidden="true">01</span>
              <span className="programme-name">“FOMO” STARTS HERE<span className="programme-jump">TABLE ENQUIRIES</span></span>
              <span className="programme-date"><strong>16<span className="date-ordinal">th</span></strong><span>DECEMBER</span></span>
            </a>
            <a href="#december-21" className="programme-row programme-fever">
              <span className="programme-mark" aria-hidden="true">02</span>
              <span className="programme-name">TROPICAL FEVER<span className="programme-jump">TICKETS & TABLES</span></span>
              <span className="programme-date"><strong>21<span className="date-ordinal">st</span></strong><span>DECEMBER</span></span>
            </a>
            <div className="programme-row programme-announcement">
              <span className="programme-mark" aria-hidden="true">03</span>
              <span className="programme-name">LAST CALL<span className="programme-soon">DETAILS COMING SOON</span></span>
              <span className="programme-date"><strong>28<span className="date-ordinal">th</span></strong><span>DECEMBER</span></span>
            </div>
          </nav>
          <div className="campaign-action">
            <span>THREE NIGHTS / DETAILS FOR EACH NIGHT BELOW</span>
            <a href="#december-16" className="outline-button">SEE EVENT DETAILS</a>
          </div>
        </div>
      </section>

      <div className="event-night night-fomo" id="december-16">
        <div className="chute-echo chute-echo-fomo" aria-hidden="true">
          <Image className="chute-echo-art" src="/images/poster/parachutist.png" alt="" width={1199} height={1312} sizes="(max-width: 760px) 140px, 18vw" />
        </div>
        <p className="night-index" aria-hidden="true"><span>NIGHT</span><strong>01</strong></p>
        <section className="cruise-intro event-block" aria-labelledby="intro-16-title">
          <div className="intro-caption">
            <span className="intro-monogram" aria-hidden="true">16<span className="intro-ordinal">th</span></span>
            <p className="kicker">16 DECEMBER 2026 / TABLES</p>
          </div>
          <div>
            <h2 id="intro-16-title">“FOMO”<br />starts here.</h2>
            <p>Join us on 16 December. Enquire about a table below and we’ll be in touch to confirm your reservation.</p>
          </div>
        </section>

        <RsvpStatus url={rsvpUrl} />

        <section className="ticket-section enquiry-section" id="table-enquiry" aria-labelledby="enquiry-title">
          <div className="ticket-heading">
            <p className="kicker">16 DECEMBER / TABLE ENQUIRIES</p>
            <h2 id="enquiry-title">A table for<br />your people.</h2>
            <p>ENQUIRE NOW. WE’LL CONFIRM WITH YOU.</p>
          </div>
          <TableEnquiryForm available={enquiriesAvailable} />
        </section>
      </div>

      <div className="event-night night-fever" id="december-21">
        <div className="chute-echo chute-echo-fever" aria-hidden="true">
          <Image className="chute-echo-art" src="/images/poster/parachutist.png" alt="" width={1199} height={1312} sizes="(max-width: 760px) 160px, 22vw" />
        </div>
        <p className="night-index" aria-hidden="true"><span>NIGHT</span><strong>02</strong></p>
        <section className="cruise-intro event-block intro-fever" aria-labelledby="intro-21-title">
          <div>
            <h2 id="intro-21-title">Tropical<br />fever.</h2>
            <p>Join us on 21 December. Find your ticket release or bring your people together at a table.</p>
          </div>
          <div className="intro-caption">
            <span className="intro-monogram" aria-hidden="true">21<span className="intro-ordinal">st</span></span>
            <p className="kicker">21 DECEMBER 2026 / TICKETS & TABLES</p>
          </div>
        </section>

        <section className="ticket-section" id="tickets" aria-labelledby="tickets-title">
          <div className="ticket-heading">
            <p className="kicker">21 DECEMBER / TICKETS</p>
            <h2 id="tickets-title">Make your<br />landing.</h2>
            <p>THREE RELEASES</p>
          </div>
          <div className="ticket-options">
            <p className="booking-note">Find your release.</p>
            {ticketReleases.map(ticket => (
              <div className="ticket-row" key={ticket.name}>
                <span>{ticket.name}</span>
                <span className="ticket-price">{naira(ticket.price)}</span>
              </div>
            ))}
            {tickets
              ? (
                <ExaTicketButton
                  className="outline-button ticket-booking"
                  href={tickets.href}
                  eventId={tickets.eventId}
                  origin={tickets.origin}
                >
                  GET TICKETS FOR 21 DECEMBER
                </ExaTicketButton>
              )
              : <p className="form-message">Ticket sales are opening soon. The booking link will appear here when live.</p>}
          </div>
        </section>

        <section className="table-section" aria-labelledby="tables-title">
          <div className="section-heading">
            <p className="kicker">21 DECEMBER / TABLE PACKAGES</p>
            <h2 id="tables-title">Bring your people.</h2>
          </div>
          <div className="table-packages">
            {tablePackages.map(pkg => (
              <article className="table-package" key={pkg.id}>
                <div className="table-package-top"><h3>{pkg.name}</h3><span>{pkg.guests} PEOPLE</span></div>
                <p className="package-total">{naira(pkg.total)}<span>TOTAL PACKAGE</span></p>
                <dl>
                  <div><dt>Spend</dt><dd>{naira(pkg.spend)}</dd></div>
                  <div><dt>Reservation</dt><dd>{naira(pkg.reservation)}</dd></div>
                </dl>
              </article>
            ))}
          </div>
          {tickets
            ? (
              <ExaTicketButton
                className="outline-button ticket-booking"
                href={tickets.href}
                eventId={tickets.eventId}
                origin={tickets.origin}
              >
                BOOK A TABLE FOR 21 DECEMBER
              </ExaTicketButton>
            )
            : null}
        </section>
      </div>

      <footer className="cruise-footer">
        <div className="chute-echo chute-echo-footer" aria-hidden="true">
          <Image className="chute-echo-art" src="/images/poster/parachutist.png" alt="" width={1199} height={1312} sizes="120px" />
        </div>
        <Link href="/" className="cruise-logo">GIDICRUISE<span>®</span></Link>
        <span>LAGOS LANDING / DECEMBER 2026</span>
        <a href="#top">BACK TO TOP</a>
      </footer>
    </main>
  );
}
