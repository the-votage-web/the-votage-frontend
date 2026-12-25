import Image from "next/image";
import Link from "next/link";
import {
  BriefcaseBusiness,
  Compass,
  Dumbbell,
  HeartHandshake,
  MessagesSquare,
  NotebookPen,
  Send,
  UsersRound,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import {
  RECALIBRATE_DAY_TWO,
  RECALIBRATE_EVENT,
  RECALIBRATE_PILLARS,
  RECALIBRATE_SPEAKERS,
} from "@/lib/events/recalibrate";
import { RecalibrateCountdown } from "./recalibrate-countdown";
import { RecalibrateSpeakersGrid } from "./recalibrate-speakers";
import { CompassRose } from "./recalibrate-summit-hero";

const PILLAR_ICONS: Record<(typeof RECALIBRATE_PILLARS)[number]["icon"], LucideIcon> = {
  faith: Compass,
  family: HeartHandshake,
  finances: Wallet,
  friends: UsersRound,
  fitness: Dumbbell,
  field: BriefcaseBusiness,
};

const DAY_TWO_ICONS: Record<(typeof RECALIBRATE_DAY_TWO.items)[number]["icon"], LucideIcon> = {
  lab: NotebookPen,
  roundtable: MessagesSquare,
  circle: UsersRound,
  commissioning: Send,
};

const TICKER_ITEMS = [
  "Recalibrate Leadership Summit 2027",
  "Building a vision that lasts",
  "09 January 2027",
  "The Winlos Centre, Benin City",
  "8:00 AM prompt",
];

const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  RECALIBRATE_EVENT.venueFull
)}`;

const MAP_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(
  RECALIBRATE_EVENT.venueFull
)}&t=m&z=17&output=embed`;

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M4 12h15m0 0-5.5-5.5M19 12l-5.5 5.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path
        d="m5 12.5 4.2 4.2L19 7"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SiteNav() {
  return (
    <header className="rll-nav">
      <div className="rll-container rll-nav__inner">
        <Link href="/recalibrate" className="rll-nav__brand">
          <span className="rll-nav__badge">
            <Image
              src="/img/logo.png"
              alt=""
              width={40}
              height={40}
              aria-hidden="true"
            />
          </span>
          <span className="rll-nav__brandtext">
            <strong>Recalibrate</strong>
            <span>Leadership Summit 2027</span>
          </span>
        </Link>

        <nav className="rll-nav__links" aria-label="Summit sections">
          <a href="#vision">Vision</a>
          <a href="#speakers">Speakers</a>
          <a href="#day-two">Day 2</a>
          <a href="#venue">Venue</a>
        </nav>

        <Link href={RECALIBRATE_EVENT.registerHref} className="rll-nav__cta">
          Register
        </Link>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="rll-hero" aria-labelledby="recalibrate-hero-title">
      <div className="rll-hero__grid" aria-hidden="true" />
      <CompassRose />

      <div className="rll-container rll-hero__inner">
        <div className="rll-hero__copy">
          <p className="rll-hero__topline">
            <span className="rll-hero__brand">The Votage</span>
            <span className="rll-hero__rule" aria-hidden="true" />
            <span>The Executive Forum</span>
          </p>

          <div className="rll-hero__headline">
            <h1 id="recalibrate-hero-title" className="rll-hero__title">
              Recalibrate
            </h1>
            <p className="rll-hero__subtitle">Leadership Summit</p>
          </div>

          <p className="rll-hero__pitch">
            <span className="rll-chip rll-chip--lime" aria-hidden="true" />
            Building a vision that lasts
          </p>

          <p className="rll-hero__lead">
            One uncompromising day for leaders, builders and believers —
            realigning faith, family, finances, friends, fitness and field
            around a vision that outlives you.
          </p>

          <div className="rll-hero__actions">
            <Link
              href={RECALIBRATE_EVENT.registerHref}
              className="rll-btn rll-btn--lime"
            >
              Reserve your seat <ArrowIcon />
            </Link>
            <a href="#speakers" className="rll-btn rll-btn--ghost">
              Meet the speakers
            </a>
          </div>

          <RecalibrateCountdown targetIso={RECALIBRATE_EVENT.dateISO} />
        </div>

        <div className="rll-hero__poster-wrap">
          <div className="rll-hero__poster">
            <span
              className="rll-hero__block rll-hero__block--lime"
              aria-hidden="true"
            />
            <span
              className="rll-hero__block rll-hero__block--orange"
              aria-hidden="true"
            />
            <span
              className="rll-hero__block rll-hero__block--sky"
              aria-hidden="true"
            />
            <Image
              src={RECALIBRATE_EVENT.flyerSrc}
              alt="Recalibrate Leadership Summit 2027 flyer — 9 January 2027, 8:00 AM prompt, The Winlos Centre, Benin City"
              width={1006}
              height={1350}
              priority
              sizes="(max-width: 1020px) 88vw, 470px"
              className="rll-hero__poster-img"
            />
            <span className="rll-hero__sticker" aria-hidden="true">
              8:00
              <br />
              AM
              <br />
              Prompt
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Ticker() {
  return (
    <div className="rll-ticker">
      <span className="sr-only">
        Recalibrate Leadership Summit 2027 — Building a vision that lasts. 9
        January 2027, 8:00 AM prompt, The Winlos Centre, Benin City.
      </span>
      <div className="rll-ticker__track" aria-hidden="true">
        {[0, 1].map((group) => (
          <div className="rll-ticker__group" key={group}>
            {TICKER_ITEMS.map((item) => (
              <span className="rll-ticker__item" key={item}>
                {item}
                <span className="rll-ticker__star">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Vision() {
  return (
    <section id="vision" className="rll-section rll-vision">
      <div className="rll-container">
        <div className="rll-section-head">
          <div>
            <h2 className="rll-h2 rll-h2--light">
              Building a vision <em>that lasts.</em>
            </h2>
          </div>
          <div className="rll-section-head__copy">
            <p>
              Every leader carries a compass. Left unchecked, it drifts —
              pulled off course by noise, pressure and the urgent.
            </p>
            <p>
              <strong>Recalibrate</strong> is a summons to stop, take a fresh
              bearing and reset your life against true north. One day. Four
              voices. Six arenas. A vision built to outlive you.
            </p>
          </div>
        </div>

        <div className="rll-pillars">
          {RECALIBRATE_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            return (
              <article className="rll-pillar" key={pillar.title}>
                <span className="rll-pillar__icon">
                  <Icon strokeWidth={2} aria-hidden="true" focusable="false" />
                </span>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Speakers() {
  return (
    <section id="speakers" className="rll-section rll-speakers">
      <div className="rll-container">
        <div className="rll-section-head">
          <div>
            <h2 className="rll-h2 rll-h2--ink">
              Voices that <em>move you.</em>
            </h2>
          </div>
          <div className="rll-section-head__copy rll-section-head__copy--ink">
            <p>
              Your hosts lead the day, joined by a pastor and IT professional,
              a global lead pastor, and a comedian and content creator — each
              bringing a different lens to a vision that lasts. Open any card
              for the full bio.
            </p>
          </div>
        </div>

        <RecalibrateSpeakersGrid speakers={RECALIBRATE_SPEAKERS} />
      </div>
    </section>
  );
}

function DayTwo() {
  return (
    <section id="day-two" className="rll-section rll-day2">
      <div className="rll-container">
        <div className="rll-day2__grid">
          <div className="rll-day2__intro">
            <h2 className="rll-h2 rll-h2--light">
              {RECALIBRATE_DAY_TWO.titleLead} <em>{RECALIBRATE_DAY_TWO.titleAccent}</em>
            </h2>
            <p className="rll-day2__lead">{RECALIBRATE_DAY_TWO.intro}</p>

            <ul className="rll-day2__checklist">
              {RECALIBRATE_DAY_TWO.checklist.map((item) => (
                <li key={item}>
                  <span className="rll-day2__check" aria-hidden="true">
                    <CheckIcon />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <p className="rll-day2__note">{RECALIBRATE_DAY_TWO.statusNote}</p>
          </div>

          <div className="rll-day2__panel">
            <ol className="rll-agenda">
              {RECALIBRATE_DAY_TWO.items.map((item) => {
                const Icon = DAY_TWO_ICONS[item.icon];
                return (
                  <li className="rll-agenda__item" key={item.icon}>
                    <span className="rll-agenda__icon" aria-hidden="true">
                      <Icon strokeWidth={2} focusable="false" />
                    </span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="rll-day2__cta">
              <div>
                <p className="rll-day2__cta-title">Will you attend Day 2?</p>
                <p className="rll-day2__cta-sub">
                  Tick &ldquo;Yes, I&apos;d like to attend Day 2&rdquo; on the
                  registration form.
                </p>
              </div>
              <Link
                href={RECALIBRATE_EVENT.registerHref}
                className="rll-btn rll-btn--orange"
              >
                I&apos;m in for Day 2 <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Venue() {
  return (
    <section id="venue" className="rll-section rll-venue">
      <div className="rll-container">
        <div className="rll-section-head">
          <div>
            <h2 className="rll-h2 rll-h2--ink">
              Find your way <em>to us.</em>
            </h2>
          </div>
          <div className="rll-section-head__copy rll-section-head__copy--ink">
            <p>
              We gather at{" "}
              <strong>The Winlos Centre</strong>, by Ascend School, Airport
              Road Extension, Benin City. Arrive early — the summit starts at
              8:00 AM prompt.
            </p>
          </div>
        </div>

        <div className="rll-venue__grid">
          <div className="rll-venue__info">
            <div className="rll-venue__address">
              <p className="rll-venue__address-label">The Venue</p>
              <p className="rll-venue__address-name">
                {RECALIBRATE_EVENT.venueName}
              </p>
              <p className="rll-venue__address-line">
                {RECALIBRATE_EVENT.venueAddress}
              </p>
            </div>

            <dl className="rll-venue__details">
              <div className="rll-venue__detail">
                <dt>Date</dt>
                <dd>{RECALIBRATE_EVENT.dateLabel}</dd>
              </div>
              <div className="rll-venue__detail">
                <dt>Time</dt>
                <dd>{RECALIBRATE_EVENT.timeLabel}</dd>
              </div>
              <div className="rll-venue__detail">
                <dt>Admission</dt>
                <dd>Free</dd>
              </div>
              <div className="rll-venue__detail">
                <dt>Enquiries</dt>
                <dd>
                  <a href={`tel:${RECALIBRATE_EVENT.enquiriesPhone}`}>
                    {RECALIBRATE_EVENT.enquiriesLabel}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="rll-venue__actions">
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rll-btn rll-btn--ink"
              >
                Get directions <ArrowIcon />
              </a>
              <a
                href={`tel:${RECALIBRATE_EVENT.enquiriesPhone}`}
                className="rll-btn rll-btn--outline-ink"
              >
                Call for enquiries
              </a>
            </div>
          </div>

          <div className="rll-venue__map">
            <iframe
              src={MAP_EMBED_URL}
              title="Map to The Winlos Centre, Benin City"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <span className="rll-venue__pin">
              <span aria-hidden="true">✦</span> The Winlos Centre · Benin City
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function RegisterCta() {
  return (
    <section id="register" className="rll-section rll-cta">
      <div className="rll-cta__grid" aria-hidden="true" />
      <CompassRose />
      <div className="rll-container rll-cta__inner">
        <p className="rll-eyebrow">Registration is open</p>
        <h2 className="rll-cta__title">
          Ready to <em>recalibrate?</em>
        </h2>
        <p className="rll-cta__lead">
          Reserve your seat for the Recalibrate Leadership Summit 2027 — free
          admission, Saturday 9 January 2027, The Winlos Centre, Benin City.
          And let us know if you will join us for Day 2.
        </p>
        <div className="rll-cta__actions">
          <Link
            href={RECALIBRATE_EVENT.registerHref}
            className="rll-btn rll-btn--lime rll-btn--lg"
          >
            Reserve your seat <ArrowIcon />
          </Link>
          <Link
            href={RECALIBRATE_EVENT.portalHref}
            className="rll-btn rll-btn--ghost rll-btn--lg"
          >
            Check in on the day
          </Link>
        </div>
        <p className="rll-cta__note">
          Enquiries:{" "}
          <a href={`tel:${RECALIBRATE_EVENT.enquiriesPhone}`}>
            {RECALIBRATE_EVENT.enquiriesLabel}
          </a>{" "}
          · Free admission · 8:00 AM prompt
        </p>
      </div>
    </section>
  );
}

export function RecalibrateLanding() {
  return (
    <main className="rll-page">
      <SiteNav />
      <Hero />
      <Ticker />
      <Vision />
      <Speakers />
      <DayTwo />
      <Venue />
      <RegisterCta />
    </main>
  );
}
