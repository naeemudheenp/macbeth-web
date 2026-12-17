import Link from "next/link";
import DemoModal, { BookDemoButton } from "@/components/BookDemo";
import "./home.css";

/**
 * Home page, SaaS-product design (2026-12-17). bckup is presented as the
 * platform for professional photographers. Everything is scoped under `.lx`
 * in home.css, so /compare, /privacy and /terms keep their own look.
 *
 * The product visuals are drawn in HTML/CSS (not screenshots) so they stay
 * crisp; names and numbers in them are illustrative.
 *
 * Claims to keep true: no pricing on the site (the user, 2026-12-16/17);
 * the cloud copy is on Oracle in Mumbai (not Backblaze); Studio is a web app
 * at app.bckup.net; the selfie is never stored and the face pattern is deleted
 * two days after the last search; WhatsApp updates at most one per 15 min.
 */
const STUDIO = process.env.NEXT_PUBLIC_STUDIO_URL?.replace(/\/+$/, "");

export default function Home() {
  return (
    <div className="lx">
      <Nav />

      <main>
        {/* ── hero ─────────────────────────────────────────────────── */}
        <section className="lx-hero">
          <div className="lx-glow" aria-hidden="true" />
          <div className="lx-wrap lx-hero-inner">
            <a href="#events" className="lx-pill">
              <span className="lx-pill-tag">New</span>
              Live galleries with WhatsApp updates
              <Arrow />
            </a>
            <h1 className="lx-h1">
              The platform for
              <br />
              modern photography studios.
            </h1>
            <p className="lx-sub">
              Deliver live event galleries, share with clients, let guests find
              their own photos, and keep every original on drives you own. All
              from one place.
            </p>
            <div className="lx-actions">
              <BookDemoButton source="hero" className="lx-btn lx-btn-primary">
                Book a demo
              </BookDemoButton>
              <a href="#workflow" className="lx-btn lx-btn-secondary">
                See how it works
              </a>
            </div>
          </div>

          <div className="lx-wrap">
            <AppWindow />
          </div>
        </section>

        {/* ── value strip ──────────────────────────────────────────── */}
        <section className="lx-wrap lx-strip" aria-label="At a glance">
          <Stat k="Seconds" v="from shutter to guest gallery" />
          <Stat k="One link" v="from first look to final album" />
          <Stat k="Any browser" v="nothing to install" />
          <Stat k="Your drives" v="every original, always yours" />
        </section>

        {/* ── features bento ───────────────────────────────────────── */}
        <section id="events" className="lx-wrap lx-section">
          <Heading
            kicker="Platform"
            title="Everything after the shutter."
            sub="One workspace for the event, the client and the archive. Built for how wedding and event photographers actually work."
          />

          <div className="lx-bento">
            <Card
              className="span-4"
              title="Live event galleries"
              text="Your camera sends each frame as you shoot. Guests watch the gallery fill up while the day is still happening."
            >
              <LiveFeed />
            </Card>
            <Card
              className="span-2"
              title="Find my photos"
              text="A guest takes a selfie and sees only the shots they are in."
            >
              <FaceSearch />
            </Card>
            <Card
              className="span-2"
              title="WhatsApp updates"
              text="Guests opt in and hear about new photos, at most once every 15 minutes."
            >
              <WhatsApp />
            </Card>
            <Card
              className="span-2"
              title="Public and private links"
              text="One link for guests, another for the family. Each with your branding and a QR code."
            >
              <Links />
            </Card>
            <Card
              className="span-2"
              title="Client favourites"
              text="The couple hearts their picks. You see them in one tab, ready to edit."
            >
              <Favourites />
            </Card>
          </div>
        </section>

        {/* ── workflow ─────────────────────────────────────────────── */}
        <section id="workflow" className="lx-wrap lx-section">
          <Heading
            kicker="Workflow"
            title="From first frame to final album."
            sub="Upload once. The same link carries the event from the first look to the finished delivery."
          />
          <ol className="lx-steps">
            <Step n="01" title="Shoot" text="Photos reach the event gallery live, straight from the camera." />
            <Step n="02" title="Share" text="Guests and family open their links. No app, no sign-up." />
            <Step n="03" title="Select" text="The couple hearts favourites. You edit from their picks." />
            <Step n="04" title="Deliver" text="Finals land in the same album. The link simply updates." />
          </ol>
        </section>

        {/* ── archive ──────────────────────────────────────────────── */}
        <section id="archive" className="lx-wrap lx-section lx-split">
          <div>
            <Heading
              kicker="Archive"
              title="Your archive, on drives you own."
              sub="The bckup Box sits in your studio and keeps every original on your own hard drives. When one fills up, plug in another. There's no fee per drive."
              left
            />
            <ul className="lx-checks">
              <Check>Two copies of new and favourite photos once you add a second drive</Check>
              <Check>A cloud copy of recent work in Mumbai keeps guest galleries fast</Check>
              <Check>Drives carry their own index and open on any Mac or PC</Check>
              <Check>No lock-in. Unplug your drives and your photos go with you</Check>
            </ul>
          </div>
          <Drives />
        </section>

        {/* ── trust ────────────────────────────────────────────────── */}
        <section className="lx-wrap lx-section">
          <div className="lx-trust">
            <Trust title="Private by design" text="Selfies are never stored. Face patterns are deleted two days after the last guest search." />
            <Trust title="Never lose a photo" text="Deleting is switched off on the Box. Keeping your work safe is the one promise we don't bend." />
            <Trust title="Set up for you" text="We create your account and set up your Box on the demo call. You just shoot." />
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────────────── */}
        <section id="demo" className="lx-wrap lx-cta">
          <div className="lx-cta-glow" aria-hidden="true" />
          <h2 className="lx-h2">Run your next event on bckup.</h2>
          <p className="lx-sub">
            Book a short call. We&apos;ll show you the platform and set
            everything up for you.
          </p>
          <div className="lx-actions">
            <BookDemoButton source="cta" className="lx-btn lx-btn-primary">
              Book a demo
            </BookDemoButton>
            <a href="mailto:support@bckup.net" className="lx-btn lx-btn-secondary">
              Talk to us
            </a>
          </div>
        </section>
      </main>

      <Footer />
      <DemoModal />
    </div>
  );
}

/* ── chrome ──────────────────────────────────────────────────────────────── */

function Logo() {
  return (
    <Link href="/" className="lx-logo" aria-label="bckup home">
      <span className="lx-logo-mark" aria-hidden="true">
        <span />
      </span>
      bckup
    </Link>
  );
}

function Nav() {
  return (
    <header className="lx-nav">
      <div className="lx-wrap lx-nav-inner">
        <Logo />
        <nav aria-label="Main" className="lx-nav-links">
          <a href="#events">Platform</a>
          <a href="#workflow">Workflow</a>
          <a href="#archive">Archive</a>
          <Link href="/compare">Compare</Link>
        </nav>
        <div className="lx-nav-cta">
          {STUDIO ? (
            <a href={`${STUDIO}/signin`} className="lx-nav-signin">
              Sign in
            </a>
          ) : null}
          <BookDemoButton source="header" className="lx-btn lx-btn-primary lx-btn-sm">
            Book a demo
          </BookDemoButton>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="lx-footer">
      <div className="lx-wrap lx-footer-inner">
        <div className="lx-footer-brand">
          <Logo />
          <p>The platform for professional photographers.</p>
        </div>
        <div className="lx-footer-cols">
          <div>
            <h3>Product</h3>
            <a href="#events">Platform</a>
            <a href="#workflow">Workflow</a>
            <a href="#archive">Archive</a>
            <Link href="/compare">Compare</Link>
          </div>
          <div>
            <h3>Company</h3>
            <a href="mailto:support@bckup.net">Contact</a>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>
      </div>
      <div className="lx-wrap lx-footer-base">
        <span>© 2026 bckup</span>
        <a href="mailto:support@bckup.net">support@bckup.net</a>
      </div>
    </footer>
  );
}

/* ── small pieces ────────────────────────────────────────────────────────── */

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function Heading({ kicker, title, sub, left = false }: { kicker: string; title: string; sub: string; left?: boolean }) {
  return (
    <div className={`lx-heading${left ? " is-left" : ""}`}>
      <p className="lx-kicker">{kicker}</p>
      <h2 className="lx-h2">{title}</h2>
      <p className="lx-sub">{sub}</p>
    </div>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="lx-stat">
      <strong>{k}</strong>
      <span>{v}</span>
    </div>
  );
}

function Card({ className, title, text, children }: { className: string; title: string; text: string; children: React.ReactNode }) {
  return (
    <article className={`lx-card ${className}`}>
      <div className="lx-card-visual">{children}</div>
      <div className="lx-card-text">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </article>
  );
}

function Step({ n, title, text }: { n: string; title: string; text: string }) {
  return (
    <li className="lx-step">
      <span className="lx-step-n">{n}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </li>
  );
}

function Check({ children }: { children: React.ReactNode }) {
  return (
    <li>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 6 9 17l-5-5" />
      </svg>
      {children}
    </li>
  );
}

function Trust({ title, text }: { title: string; text: string }) {
  return (
    <div className="lx-trust-item">
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

/** A "photo": a warm gradient tile standing in for a real image. */
function Ph({ n, className = "" }: { n: number; className?: string }) {
  return <span className={`lx-ph ph-${n % 8} ${className}`} aria-hidden="true" />;
}

/* ── product visuals ─────────────────────────────────────────────────────── */

function AppWindow() {
  return (
    <div className="lx-app" role="img" aria-label="bckup Studio showing a live wedding event: photo count, guests, favourites and a grid of new photos arriving">
      <div className="lx-app-bar">
        <span className="dots"><i /><i /><i /></span>
        <span className="lx-app-url">app.bckup.net/events/ananya-rohan</span>
      </div>
      <div className="lx-app-body">
        <aside className="lx-app-side">
          <div className="lx-app-studio">
            <span className="lx-avatar">L</span>
            Studio Lumen
          </div>
          <p className="lx-app-group">Workspace</p>
          <span className="is-active">Events</span>
          <span>Library</span>
          <span>Clients</span>
          <span>Camera</span>
          <p className="lx-app-group">Storage</p>
          <span>Box · 2 drives</span>
          <span>Cloud copy</span>
        </aside>
        <div className="lx-app-main">
          <div className="lx-app-head">
            <div>
              <p className="lx-app-crumb">Events / Wedding</p>
              <h3>Ananya &amp; Rohan</h3>
            </div>
            <span className="lx-live"><i />Live</span>
          </div>
          <div className="lx-app-stats">
            <div><span>Photos</span><strong>1,284</strong></div>
            <div><span>Guests</span><strong>312</strong></div>
            <div><span>Favourites</span><strong>86</strong></div>
            <div><span>Backed up</span><strong>100%</strong></div>
          </div>
          <div className="lx-app-tabs">
            <span className="is-active">All photos</span>
            <span>Haldi</span>
            <span>Ceremony</span>
            <span>Reception</span>
            <span>Favourites</span>
          </div>
          <div className="lx-app-grid">
            {Array.from({ length: 12 }, (_, i) => (
              <Ph key={i} n={i} className={i < 2 ? "is-new" : ""} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function LiveFeed() {
  const rows = [
    ["DSC08412.JPG", "Ceremony", "just now"],
    ["DSC08411.JPG", "Ceremony", "4s ago"],
    ["DSC08409.JPG", "Ceremony", "11s ago"],
  ];
  return (
    <div className="lx-feed">
      <div className="lx-feed-grid">
        {Array.from({ length: 8 }, (_, i) => (
          <Ph key={i} n={i + 3} />
        ))}
      </div>
      <ul className="lx-feed-list">
        {rows.map(([f, a, t], i) => (
          <li key={f}>
            <Ph n={i + 5} className="thumb" />
            <span className="name">{f}</span>
            <span className="album">{a}</span>
            <span className="time">{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FaceSearch() {
  return (
    <div className="lx-phone">
      <div className="lx-phone-head">
        <span className="lx-selfie" />
        <div>
          <strong>Your photos</strong>
          <span>24 found</span>
        </div>
      </div>
      <div className="lx-phone-grid">
        {Array.from({ length: 6 }, (_, i) => (
          <Ph key={i} n={i + 1} />
        ))}
      </div>
    </div>
  );
}

function WhatsApp() {
  return (
    <div className="lx-wa">
      <div className="lx-wa-msg">
        <strong>Studio Lumen</strong>
        <p>18 new photos from the reception are up. Tap to see yours.</p>
        <span className="lx-wa-link">bckup.net/e/ananya-rohan</span>
        <time>8:42 PM</time>
      </div>
      <div className="lx-wa-msg is-me">
        <p>These are beautiful 😍</p>
        <time>8:43 PM</time>
      </div>
    </div>
  );
}

const QR_ON = new Set([0, 1, 2, 7, 9, 14, 15, 16, 4, 5, 6, 11, 13, 18, 19, 20, 28, 29, 30, 35, 37, 42, 43, 44, 24, 26, 32, 33, 39, 40, 46, 48, 22, 38]);

function Links() {
  return (
    <div className="lx-links">
      <div className="lx-link-row">
        <span className="lx-tag">Public</span>
        <span className="url">bckup.net/e/ananya-rohan</span>
      </div>
      <div className="lx-link-row">
        <span className="lx-tag is-private">Private</span>
        <span className="url">bckup.net/p/•••••••</span>
      </div>
      <div className="lx-qr" aria-hidden="true">
        {Array.from({ length: 49 }, (_, i) => (
          <i key={i} className={QR_ON.has(i) ? "on" : ""} />
        ))}
      </div>
    </div>
  );
}

function Favourites() {
  return (
    <div className="lx-favs">
      {Array.from({ length: 6 }, (_, i) => (
        <span key={i} className="lx-fav">
          <Ph n={i + 2} />
          {i % 2 === 0 ? <b aria-hidden="true">♥</b> : null}
        </span>
      ))}
    </div>
  );
}

function Drives() {
  return (
    <div className="lx-drives" role="img" aria-label="The bckup Box with two drives: Drive 1 full, Drive 2 filling, and a cloud copy of recent work">
      <div className="lx-drives-head">
        <div className="lx-box-ico" aria-hidden="true"><i /></div>
        <div>
          <strong>bckup Box</strong>
          <span><i className="ok" />Online · Studio Lumen</span>
        </div>
      </div>
      <Drive name="Drive 1" size="2 TB" used={100} note="Full · in a drawer, still listed" />
      <Drive name="Drive 2" size="4 TB" used={38} note="Filling now" />
      <Drive name="Cloud copy" size="Mumbai" used={64} note="Recent work for fast galleries" cloud />
    </div>
  );
}

function Drive({ name, size, used, note, cloud = false }: { name: string; size: string; used: number; note: string; cloud?: boolean }) {
  return (
    <div className="lx-drive">
      <div className="lx-drive-top">
        <strong>{name}</strong>
        <span>{size}</span>
      </div>
      <div className="lx-bar">
        <i style={{ width: `${used}%` }} className={cloud ? "is-cloud" : ""} />
      </div>
      <p>{note}</p>
    </div>
  );
}
