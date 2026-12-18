import Image from "next/image";
import Link from "next/link";
import DemoModal, { BookDemoButton } from "@/components/BookDemo";
import FlutedGlass from "@/components/FlutedGlass";
import StorageCalculator from "@/components/StorageCalculator";
import "./home.css";

/**
 * Home page, lavender "studio" design (2026-12-18), after the owner's
 * references: a light lavender hero with a chrome sculpture, a bento grid of
 * the event, a fluted-glass Find my photos section, and a footer with a big
 * photo-filled wordmark. Everything is scoped under `.lv` in home.css.
 *
 * Images in public/home/ are AI-generated (ElevenLabs) stand-ins, not real
 * customer photos: swap them for a real photographer's work when there is one
 * with permission. Names and numbers in the UI cards are illustrative.
 *
 * Claims to keep true: no pricing on the site (the user, 2026-12-16/17/18);
 * the cloud copy is on Oracle in Mumbai; Studio is a web app; the selfie is
 * never stored and the face pattern is deleted two days after the last
 * search; WhatsApp updates at most one per 15 minutes.
 */
const STUDIO = process.env.NEXT_PUBLIC_STUDIO_URL?.replace(/\/+$/, "");
const PHOTO = "/home/wedding.jpg";

export default function Home() {
  return (
    <div className="lv">
      {/* ── hero ───────────────────────────────────────────────────── */}
      <section className="lv-panel lv-hero">
        <Nav />
        <div className="lv-hero-art" aria-hidden="true">
          <Image src="/home/chrome.webp" alt="" width={1024} height={1024} preload className="lv-chrome" />
          <span className="lv-chrome-shadow" />
        </div>
        <div className="lv-hero-copy">
          <h1 className="lv-h1">
            Photos that find
            <br />
            their people.
          </h1>
          <p className="lv-lede">
            bckup is the platform for wedding and event photographers. Live
            galleries, client sharing and guest photo search in one place, with
            every original kept on drives you own.
          </p>
          <div className="lv-actions">
            <BookDemoButton source="hero" className="lv-btn lv-btn-dark">
              Book a demo
            </BookDemoButton>
            <a href="#event" className="lv-btn lv-btn-light">
              See how it works
            </a>
          </div>
        </div>
      </section>

      {/* ── bento ──────────────────────────────────────────────────── */}
      <section id="event" className="lv-panel lv-bento-panel">
        <div className="lv-section-head">
          <h2 className="lv-h2">
            The whole event
            <br />
            <span>on one page.</span>
          </h2>
          <p>
            From the first frame to the final album, everything you and your
            clients need lives in one place.
          </p>
        </div>

        <div className="lv-bento">
          <PhotoCard className="b-a" label="Live gallery" pos="22% 30%" />
          <div className="lv-card lv-card-white b-b">
            <span className="lv-card-k">Your Box</span>
            <strong className="lv-big">38%</strong>
            <div className="lv-meter"><i style={{ width: "38%" }} /></div>
            <span className="lv-card-note">Drive 2 of 2 · no fee per drive</span>
          </div>
          <PhotoCard className="b-c" label="Favourites" pos="70% 25%" heart />

          <PhotoCard className="b-d" label="Ceremony" pos="50% 78%" wide />

          <div className="lv-card lv-card-dark b-e">
            <span className="lv-card-k">Today · Live</span>
            <strong className="lv-clock">1,284</strong>
            <span className="lv-card-sub">photos delivered to 312 guests</span>
            <ul className="lv-timeline">
              <li><time>09:00</time>Haldi<span>212</span></li>
              <li><time>11:30</time>Baraat<span>348</span></li>
              <li className="is-now"><time>13:00</time>Ceremony<span>Live</span></li>
              <li><time>19:00</time>Reception<span>Soon</span></li>
            </ul>
          </div>

          <div className="lv-card lv-card-white b-f">
            <span className="lv-card-k">Your branding</span>
            <div className="lv-swatches" aria-hidden="true">
              <i style={{ background: "#e2492f" }} />
              <i style={{ background: "#f3c98b" }} />
              <i style={{ background: "#26408b" }} />
              <i style={{ background: "#e9e4dc" }} />
              <i style={{ background: "#17131f" }} />
            </div>
            <span className="lv-card-note">On every link and QR code</span>
          </div>
          <div className="lv-card lv-card-white b-g">
            <span className="lv-card-k">WhatsApp</span>
            <p className="lv-wa">18 new photos from the reception are up. Tap to see yours.</p>
            <span className="lv-card-note">At most one update every 15 minutes</span>
          </div>
          <PhotoCard className="b-h" label="Private link" pos="88% 40%" />
        </div>
      </section>

      {/* ── find my photos (fluted glass) ──────────────────────────── */}
      <section id="guests" className="lv-panel lv-fg-panel">
        <div className="lv-fg-copy">
          <p className="lv-kicker">Find my photos · Private by design</p>
          <h2 className="lv-h2">
            Every guest sees
            <br />
            <span>only their shots.</span>
          </h2>
          <p>
            A guest takes a quick selfie and the gallery comes into focus around
            them. The selfie is never stored, and the face pattern is deleted
            two days after the last search.
          </p>
          <p className="lv-hint">Move across the photo.</p>
        </div>
        <FlutedGlass src={PHOTO} alt="A wedding photo behind fluted glass that turns clear as you move across it" />
      </section>

      {/* ── workflow + archive ─────────────────────────────────────── */}
      <section id="archive" className="lv-panel lv-plain">
        <div className="lv-split">
          <div>
            <p className="lv-kicker">One link</p>
            <h2 className="lv-h2">
              First look to
              <br />
              <span>final album.</span>
            </h2>
            <ol className="lv-steps">
              <li><b>01</b><strong>Shoot</strong>Photos reach the gallery live from the camera.</li>
              <li><b>02</b><strong>Share</strong>Guests and family open their links. No app.</li>
              <li><b>03</b><strong>Select</strong>The couple hearts favourites. You edit from them.</li>
              <li><b>04</b><strong>Deliver</strong>Finals land in the same album. The link updates.</li>
            </ol>
          </div>
          <div>
            <p className="lv-kicker">Your archive</p>
            <h2 className="lv-h2">
              Every original,
              <br />
              <span>on drives you own.</span>
            </h2>
            <ul className="lv-checks">
              <li>The bckup Box keeps every photo on your own hard drives. When one fills up, plug in another.</li>
              <li>New and favourite photos get a second copy once you add a second drive.</li>
              <li>A cloud copy of recent work in Mumbai keeps guest galleries fast.</li>
              <li>Drives open on any Mac or PC. No lock-in, ever.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── storage calculator ─────────────────────────────────────── */}
      <section id="calculator" className="lv-panel lv-calc-panel">
        <div className="lv-section-head">
          <h2 className="lv-h2">
            How much do you
            <br />
            <span>keep today?</span>
          </h2>
          <p>
            Move the sliders to see what your archive costs in a cloud plan,
            and what it costs on drives you own.
          </p>
        </div>
        <StorageCalculator />
      </section>

      {/* ── footer ─────────────────────────────────────────────────── */}
      <footer className="lv-panel lv-footer">
        <div className="lv-footer-top">
          <div className="lv-footer-cta">
            <h2 className="lv-h2">
              Your next event,
              <br />
              <span>on bckup.</span>
            </h2>
            <p>A short call, and we set everything up for you.</p>
            <div className="lv-pill-form">
              <a href="mailto:support@bckup.net">support@bckup.net</a>
              <BookDemoButton source="footer" className="lv-btn lv-btn-dark lv-btn-sm">
                Book a demo
              </BookDemoButton>
            </div>
          </div>
          <nav className="lv-footer-cols" aria-label="Footer">
            <div>
              <h3>Platform</h3>
              <a href="#event">Events <em>New</em></a>
              <a href="#guests">Find my photos</a>
              <a href="#archive">Archive</a>
              <a href="#calculator">Storage calculator</a>
              <Link href="/compare">Compare</Link>
            </div>
            <div>
              <h3>Company</h3>
              <a href="mailto:support@bckup.net">Contact</a>
              {STUDIO ? <a href={`${STUDIO}/signin`}>Sign in</a> : null}
            </div>
            <div>
              <h3>Legal</h3>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
            </div>
          </nav>
        </div>

        <p className="lv-wordmark" style={{ backgroundImage: `url(${PHOTO})` }} aria-hidden="true">
          bckup
        </p>

        <div className="lv-footer-base">
          <span>© 2026 bckup</span>
          <span className="lv-footer-legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </span>
          <a href="#top" className="lv-up" aria-label="Back to top">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </a>
        </div>
      </footer>

      <DemoModal />
    </div>
  );
}

function Nav() {
  return (
    <header className="lv-nav" id="top">
      <Link href="/" className="lv-logo">bckup</Link>
      <nav aria-label="Main" className="lv-nav-links">
        <a href="#event">Platform</a>
        <a href="#guests">Guests</a>
        <a href="#calculator">Calculator</a>
        {STUDIO ? <a href={`${STUDIO}/signin`}>Sign in</a> : null}
        <BookDemoButton source="header" className="lv-btn lv-btn-dark lv-btn-xs">
          Book a demo
        </BookDemoButton>
      </nav>
    </header>
  );
}

function PhotoCard({
  className,
  label,
  pos,
  heart = false,
  wide = false,
}: {
  className: string;
  label: string;
  pos: string;
  heart?: boolean;
  wide?: boolean;
}) {
  return (
    <div className={`lv-card lv-photo ${className}`}>
      <Image
        src={PHOTO}
        alt=""
        fill
        sizes={wide ? "(max-width: 760px) 100vw, 50vw" : "(max-width: 760px) 50vw, 25vw"}
        style={{ objectFit: "cover", objectPosition: pos, transform: wide ? undefined : "scale(1.6)", transformOrigin: pos }}
      />
      {heart ? <b className="lv-heart" aria-hidden="true">♥</b> : null}
      <span className="lv-label">{label}</span>
    </div>
  );
}
