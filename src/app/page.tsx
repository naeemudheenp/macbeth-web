import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import DemoModal, { BookDemoButton } from "@/components/BookDemo";
import BoxProduct from "@/components/BoxProduct";
import Screenshot from "@/components/Screenshot";

/**
 * Home page, rebuilt 2026-12-17 for the new positioning: bckup is a
 * management platform for professional photographers, not a storage box.
 * Order: platform hero → Events and live galleries → client sharing and guest
 * "Find my photos" → your archive on drives you own (the Box) → Book a demo.
 * No pricing on the site (the user, 2026-12-16 and 2026-12-17): prices are
 * given on the demo call. The cloud copy is on Oracle Object Storage in
 * Mumbai (moved from Backblaze B2 on 2026-11-26); Studio is a web app at
 * app.bckup.net and does not run on the Box.
 */
export default function Home() {
  return (
    <div className="page">
      <SiteHeader />

      {/* ── hero ─────────────────────────────────────────────────────── */}
      <section id="top" className="h-hero">
        <p className="h-eyebrow">For wedding and event photographers</p>
        <h1 className="display h-title">
          Your photography business, in one calm place.
        </h1>
        <p className="h-lede">
          bckup runs everything after the shutter: live event galleries,
          client sharing, guest photo search, and an archive that stays on
          drives you own.
        </p>
        <div className="h-actions">
          <BookDemoButton source="hero" className="btn btn-dark btn-lg" />
          <a href="#events" className="btn btn-ghost btn-lg">
            See how it works
          </a>
        </div>
        <div className="h-hero-shot">
          <Screenshot
            src="/screens/studio-library.jpg"
            alt="bckup Studio in the browser: albums down the side and every photo in a grid"
            preload
          />
        </div>
        <ul className="h-facts" aria-label="At a glance">
          <li>
            <strong>Works in any browser</strong>
            <span>Nothing to install. Sign in at app.bckup.net.</span>
          </li>
          <li>
            <strong>Live while you shoot</strong>
            <span>Guests see new photos within seconds.</span>
          </li>
          <li>
            <strong>Always yours</strong>
            <span>Every original, on drives you own.</span>
          </li>
        </ul>
      </section>

      {/* ── events ───────────────────────────────────────────────────── */}
      <Feature
        id="events"
        kicker="Events"
        title="Every event gets one link."
        visual={
          <Screenshot
            src="/screens/studio-gallery-wedding.jpg"
            alt="A published event gallery with a cover photo, studio name, couple's names and date, with QR code and slideshow buttons"
          />
        }
      >
        <p>
          Create the event once. Your camera sends each frame as you shoot, and
          the gallery fills up while the day is still happening.
        </p>
        <Points
          items={[
            ["A public link for guests", "and a private one for the family."],
            ["WhatsApp updates", "so guests hear about new photos without asking."],
            ["Your branding", "on every gallery, with a QR code for the venue."],
          ]}
        />
      </Feature>

      {/* ── clients and guests ───────────────────────────────────────── */}
      <Feature
        id="sharing"
        kicker="Clients and guests"
        title="From first look to final album."
        flip
        visual={<FlowCard />}
      >
        <p>
          Upload once. The couple hearts their favourites, you edit, and the
          finals go into the same album. The link they already have simply
          updates.
        </p>
        <Points
          items={[
            [
              "Find my photos",
              "lets a guest take a quick selfie and see only the shots they are in.",
            ],
            [
              "Private by design",
              "the selfie is never stored, and the face pattern is deleted two days after the last search.",
            ],
          ]}
        />
      </Feature>

      {/* ── archive ──────────────────────────────────────────────────── */}
      <Feature
        id="archive"
        kicker="Your archive"
        title="Every original, on drives you own."
        visual={
          <figure className="h-box">
            <BoxProduct className="h-box-svg" />
            <figcaption>The bckup Box</figcaption>
          </figure>
        }
      >
        <p>
          The bckup Box sits in your studio and keeps every photo on your own
          hard drives. When one fills up, plug in another. There is no fee per
          drive.
        </p>
        <Points
          items={[
            ["Two copies", "of new and favourite photos once you add a second drive."],
            ["A cloud copy", "of recent work in India, so galleries stay fast for guests."],
            ["No lock-in", "since your drives open on any Mac or PC."],
          ]}
        />
      </Feature>

      {/* ── book a demo ──────────────────────────────────────────────── */}
      <section id="demo" className="h-cta">
        <h2 className="display">See bckup at your next event.</h2>
        <p>
          Book a short call. We&apos;ll walk you through it, then set up your
          account and your Box for you.
        </p>
        <BookDemoButton source="cta" className="btn btn-light btn-lg" />
      </section>

      <DemoModal />

      <SiteFooter />
    </div>
  );
}

function Feature({
  id,
  kicker,
  title,
  visual,
  flip = false,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  visual: React.ReactNode;
  flip?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`h-feature${flip ? " is-flipped" : ""}`}>
      <div className="h-feature-text">
        <p className="h-eyebrow">{kicker}</p>
        <h2 className="display">{title}</h2>
        <div className="h-feature-body">{children}</div>
      </div>
      <div className="h-feature-visual">{visual}</div>
    </section>
  );
}

function Points({ items }: { items: [string, string][] }) {
  return (
    <ul className="h-points">
      {items.map(([lead, rest]) => (
        <li key={lead}>
          <strong>{lead}</strong> {rest}
        </li>
      ))}
    </ul>
  );
}

/** The one-link story as four quiet steps. */
function FlowCard() {
  const steps = [
    ["Upload", "Your shoot, once."],
    ["Pick", "The couple hearts favourites."],
    ["Edit", "You work from their picks."],
    ["Deliver", "Finals land in the same link."],
  ];
  return (
    <ol className="h-flow" aria-label="One link, from first look to final album">
      {steps.map(([name, text], i) => (
        <li key={name}>
          <span className="h-flow-n">{String(i + 1).padStart(2, "0")}</span>
          <strong>{name}</strong>
          <span>{text}</span>
        </li>
      ))}
    </ol>
  );
}
