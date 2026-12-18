import Image from "next/image";
import Link from "next/link";
import DemoModal, { BookDemoButton } from "@/components/BookDemo";
import BoxProduct from "@/components/BoxProduct";
import FlutedGlass from "@/components/FlutedGlass";
import StorageCalculator from "@/components/StorageCalculator";
import "./home.css";

/**
 * Home page (2026-12-18), after the owner's references: a warm sand hero
 * with a chrome sculpture, a bento grid of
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
            Your whole studio,
            <br />
            in one place.
          </h1>
          <p className="lv-lede">
            bckup is studio management for wedding and event photographers.
            Every client, every event and every photo, from the first frame to
            the final album. And the bckup Box keeps your archive on drives you
            own.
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
            Run every event
            <br />
            <span>from one dashboard.</span>
          </h2>
          <p>
            Clients, galleries, guests, branding and storage. Everything your
            studio runs on, in one place instead of five tools.
          </p>
        </div>

        <div className="lv-bento">
          <PhotoCard className="b-a" label="Live gallery" pos="22% 30%" />
          <div className="lv-card lv-card-white b-b">
            <span className="lv-card-k">Studio storage</span>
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
              <i style={{ background: "#c9361b" }} />
              <i style={{ background: "#e9b872" }} />
              <i style={{ background: "#2f4a3a" }} />
              <i style={{ background: "#efe6da" }} />
              <i style={{ background: "#1b1612" }} />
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
          <p className="lv-kicker">Guest experience · Private by design</p>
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

      {/* ── the bckup Box ───────────────────────────────────────────── */}
      <section id="box" className="lv-panel lv-box-panel">
        <div className="lv-box-stage" aria-hidden="true">
          <span className="lv-box-glow" />
          <BoxProduct className="lv-box-svg" light="#f0a24a" decorative />
        </div>
        <div className="lv-box-copy">
          <p className="lv-kicker">Our device · The bckup Box</p>
          <h2 className="lv-h2">
            Meet the bckup Box.
            <br />
            <span>Your studio&apos;s own cloud.</span>
          </h2>
          <p className="lv-box-lede">
            A small box for your studio that turns the hard drives you already
            own into a private cloud. Every photo from your camera and from
            Studio lands on your drives, and stays there.
          </p>
          <ul className="lv-box-specs">
            <li><strong>Bring your own drives</strong>Plug in any USB hard drive. When it fills up, plug in the next. No fee per drive.</li>
            <li><strong>Set up for you</strong>We set up your Box and link it to your studio on the demo call.</li>
            <li><strong>Two copies</strong>New and favourite photos are kept on two drives once you add a second.</li>
            <li><strong>Never lose a photo</strong>Deleting is switched off. Each drive carries its own index and opens on any Mac or PC.</li>
          </ul>
          <p className="lv-box-note">Recent work also has a cloud copy in Mumbai, so guest galleries stay fast even when the Box is offline.</p>
        </div>
      </section>

      {/* ── client workflow ─────────────────────────────────────────── */}
      <section id="workflow" className="lv-panel lv-plain">
        <div className="lv-section-head">
          <h2 className="lv-h2">
            From first frame
            <br />
            <span>to final album.</span>
          </h2>
          <p>One link carries each client from the first look to the finished delivery.</p>
        </div>
        <ol className="lv-flow">
          <li><b>01</b><strong>Shoot</strong>Photos reach the event gallery live, straight from the camera.</li>
          <li><b>02</b><strong>Share</strong>Guests and family open their links. No app, no sign-up.</li>
          <li><b>03</b><strong>Select</strong>The couple hearts favourites. You edit from their picks.</li>
          <li><b>04</b><strong>Deliver</strong>Finals land in the same album. The link simply updates.</li>
        </ol>
      </section>

      {/* ── storage calculator ─────────────────────────────────────── */}
      <section id="calculator" className="lv-panel lv-calc-panel">
        <div className="lv-section-head">
          <h2 className="lv-h2">
            What does your
            <br />
            <span>archive cost you?</span>
          </h2>
          <p>
            Tell us how much your studio keeps today and see what it costs in a
            cloud plan, and on drives you own.
          </p>
        </div>
        <StorageCalculator />
      </section>

      {/* ── footer ─────────────────────────────────────────────────── */}
      <footer className="lv-panel lv-footer">
        <div className="lv-footer-top">
          <div className="lv-footer-cta">
            <h2 className="lv-h2">
              Run your studio
              <br />
              <span>on bckup.</span>
            </h2>
            <p>A short call, and we set up your studio for you.</p>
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
              <a href="#box">The bckup Box</a>
              <a href="#workflow">Client workflow</a>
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
        <a href="#box">The Box</a>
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
