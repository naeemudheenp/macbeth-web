import Image from "next/image";
import Link from "next/link";
import DemoModal, { BookDemoButton } from "@/components/BookDemo";
import BoxProduct from "@/components/BoxProduct";
import StorageCalculator from "@/components/StorageCalculator";
import "./home.css";

/**
 * Home page (2026-12-18), after the owner's references: a lavender hero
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

// Storage claims in the storage bento come from bckup-memory business.md
// ("Intelligent, optimised storage"). Keep them true when the Box changes.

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

      {/* ── the bckup Box, as a bento ─────────────────────────────── */}
      <section id="box" className="lv-panel lv-boxb-panel">
        <div className="lv-section-head">
          <div>
            <p className="lv-kicker">Our device · The bckup Box</p>
            <h2 className="lv-h2">
              Meet the bckup Box.
              <br />
              <span>Your studio&apos;s own cloud.</span>
            </h2>
          </div>
          <p>
            A small box for your studio that turns the hard drives you already
            own into a private cloud. Every photo from your camera and from
            Studio lands on your drives, and stays there.
          </p>
        </div>

        <div className="lv-boxb">
          <div className="lv-card lv-card-dark bb-box">
            <p className="lv-card-k">The bckup Box</p>
            <div className="lv-box-stage" aria-hidden="true">
              <span className="lv-box-glow" />
              <BoxProduct className="lv-box-svg" light="#9b8cff" decorative />
            </div>
            <p className="lv-bb-status">
              <i /> Online · photos landing on Drive 2
            </p>
          </div>

          <div className="lv-card lv-card-white bb-drv">
            <p className="lv-card-k">Bring your own drives</p>
            <ul className="lv-drives" aria-hidden="true">
              <li>
                <span>Drive 1</span>
                <div className="lv-meter"><i style={{ width: "100%" }} /></div>
                <em>Full · in the drawer, still listed</em>
              </li>
              <li>
                <span>Drive 2</span>
                <div className="lv-meter"><i style={{ width: "38%" }} /></div>
                <em>Filling now</em>
              </li>
            </ul>
            <p className="lv-bb-text">Plug in any USB hard drive. When it fills, plug in the next. No fee per drive.</p>
          </div>

          <div className="lv-card lv-card-white bb-two">
            <p className="lv-card-k">Two copies</p>
            <p className="lv-big">×2</p>
            <p className="lv-bb-text">New and favourite photos are kept on two drives once you add a second.</p>
          </div>

          <div className="lv-card lv-card-white bb-del">
            <p className="lv-card-k">Never lose a photo</p>
            <div className="lv-toggle" aria-hidden="true">
              <span>Delete</span>
              <b>Off</b>
            </div>
            <p className="lv-bb-text">Deleting is switched off on the Box.</p>
          </div>

          <div className="lv-card lv-card-white bb-set">
            <p className="lv-card-k">Set up for you</p>
            <p className="lv-bb-head">On the demo call</p>
            <p className="lv-bb-text">We set up your Box and link it to your studio.</p>
          </div>

          <div className="lv-card lv-card-accent bb-cld">
            <p className="lv-card-k">Cloud copy · Mumbai</p>
            <p className="lv-bb-head">Guest galleries stay fast, even when the Box is offline.</p>
            <p className="lv-bb-text">Recent work also has a cloud copy, and nothing leaves the cloud before your Box has it.</p>
          </div>

          <div className="lv-card lv-card-white bb-any">
            <p className="lv-card-k">Take your drive and leave</p>
            <p className="lv-bb-head">Opens on any Mac or PC</p>
            <p className="lv-bb-text">Each drive carries its own index.</p>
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

      {/* ── intelligent storage, as a bento ────────────────────────── */}
      <section id="storage" className="lv-panel lv-bento-panel">
        <div className="lv-section-head">
          <h2 className="lv-h2">
            Storage that
            <br />
            <span>looks after itself.</span>
          </h2>
          <p>
            The upload you already do to share a wedding is also your backup.
            Every photo is kept in more than one place, without a second step.
          </p>
        </div>

        <div className="lv-sbento">
          <div className="lv-card lv-photo sb-a">
            <Image src="/home/henna.jpg" alt="" fill sizes="(max-width: 760px) 100vw, 50vw" style={{ objectFit: "cover" }} />
            <span className="lv-sb-shade" aria-hidden="true" />
            <div className="lv-sb-copies">
              <p className="lv-sb-file">DSC_4821.jpg</p>
              <p><i className="lv-tick" /> Cloud copy <span>Mumbai</span></p>
              <p><i className="lv-tick" /> bckup Box <span>Drive 1</span></p>
              <p><i className="lv-tick" /> bckup Box <span>Drive 2 · new and favourites</span></p>
            </div>
            <span className="lv-label">In more than one place</span>
          </div>

          <div className="lv-card lv-card-dark sb-b">
            <p className="lv-card-k">Automatic backup</p>
            <p className="lv-clock">1,284</p>
            <p className="lv-card-sub">of 1,284 photos backed up as they uploaded</p>
            <div className="lv-meter lv-meter-dark"><i style={{ width: "100%" }} /></div>
          </div>

          <div className="lv-card lv-card-white sb-c">
            <p className="lv-card-k">Stored once</p>
            <p className="lv-bb-head">Same photo twice? Kept once.</p>
            <p className="lv-bb-text">bckup checks the contents, not the file name.</p>
          </div>

          <div className="lv-card lv-card-accent sb-d">
            <p className="lv-card-k">A smart cloud copy</p>
            <div className="lv-sb-grid" aria-hidden="true">
              {["20% 30%", "70% 40%", "45% 25%", "85% 30%"].map((pos) => (
                <span key={pos}>
                  <Image src={PHOTO} alt="" fill sizes="80px" style={{ objectFit: "cover", objectPosition: pos }} />
                </span>
              ))}
            </div>
            <p className="lv-bb-text">The photos guests view most stay in the cloud. Nothing leaves it before your Box has it.</p>
          </div>

          <div className="lv-card lv-card-white sb-e">
            <p className="lv-card-k">Recovery built in</p>
            <p className="lv-bb-head">Each drive carries its own index.</p>
            <p className="lv-bb-text">Opens on any Mac or PC, even without bckup.</p>
          </div>
        </div>
      </section>

      {/* ── client workflow ─────────────────────────────────────────── */}
      <section id="workflow" className="lv-panel lv-bento-panel">
        <div className="lv-section-head">
          <h2 className="lv-h2">
            From first frame
            <br />
            <span>to final album.</span>
          </h2>
          <p>One link carries each client from the first look to the finished delivery.</p>
        </div>

        <div className="lv-wf-link" aria-hidden="true">
          <span className="lv-wf-lock">bckup.net/g/</span>
          <strong>sharma-wedding-k3Rm8</strong>
          <em>One link · it never changes</em>
        </div>

        <ol className="lv-wf">
          <li className="lv-card lv-card-white">
            <div className="lv-wf-art">
              <Image src={PHOTO} alt="" fill sizes="(max-width: 760px) 100vw, 25vw" style={{ objectFit: "cover", objectPosition: "25% 30%" }} />
              <span className="lv-wf-chip lv-wf-chip-dark"><i className="lv-wf-live" /> Live from the camera</span>
              <span className="lv-wf-chip lv-wf-chip-br">+18 new</span>
            </div>
            <b>01</b>
            <strong>Shoot</strong>
            <p>Photos reach the event gallery live, straight from the camera.</p>
          </li>
          <li className="lv-card lv-card-white">
            <div className="lv-wf-art lv-wf-art-soft">
              <div className="lv-wf-phone">
                {["20% 30%", "70% 40%", "45% 25%", "85% 30%", "30% 60%", "60% 20%"].map((pos) => (
                  <span key={pos}>
                    <Image src={PHOTO} alt="" fill sizes="60px" style={{ objectFit: "cover", objectPosition: pos }} />
                  </span>
                ))}
              </div>
              <span className="lv-wf-chip lv-wf-chip-br">No app, no sign-up</span>
            </div>
            <b>02</b>
            <strong>Share</strong>
            <p>Guests and family open their links. No app, no sign-up.</p>
          </li>
          <li className="lv-card lv-card-white">
            <div className="lv-wf-art">
              <Image src="/home/henna.jpg" alt="" fill sizes="(max-width: 760px) 100vw, 25vw" style={{ objectFit: "cover" }} />
              <b className="lv-heart" aria-hidden="true">♥</b>
              <span className="lv-wf-chip lv-wf-chip-br">♥ 86 favourites</span>
            </div>
            <b>03</b>
            <strong>Select</strong>
            <p>The couple hearts favourites. You edit from their picks.</p>
          </li>
          <li className="lv-card lv-card-white">
            <div className="lv-wf-art lv-wf-art-soft">
              <div className="lv-wf-album">
                {["70% 40%", "45% 25%", "25% 30%"].map((pos) => (
                  <span key={pos}>
                    <Image src={PHOTO} alt="" fill sizes="160px" style={{ objectFit: "cover", objectPosition: pos }} />
                  </span>
                ))}
              </div>
              <span className="lv-wf-chip lv-wf-chip-dark"><i className="lv-tick lv-wf-tick" /> Finals delivered</span>
            </div>
            <b>04</b>
            <strong>Deliver</strong>
            <p>Finals land in the same album. The link simply updates.</p>
          </li>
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
              <a href="#storage">Intelligent storage</a>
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
        <a href="#box">The Box</a>
        <a href="#event">Platform</a>
        <a href="#storage">Storage</a>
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
