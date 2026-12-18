"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";

/**
 * A tour of bckup Studio (app.bckup.net): pick a feature on the left, and a
 * simple mock of that screen shows in the app window on the right. Features
 * are the ones Studio has today (bckup-memory business.md); names and
 * numbers in the mocks are illustrative.
 */
const W = "/home/wedding.jpg";
const H = "/home/henna.jpg";

function Thumbs({ items, cols = 4, heart = false }: { items: [string, string][]; cols?: number; heart?: boolean }) {
  return (
    <div className="st-grid" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {items.map(([src, pos], i) => (
        <span key={i}>
          <Image
            src={src}
            alt=""
            fill
            sizes="140px"
            style={{ objectFit: "cover", objectPosition: pos, transform: "scale(2)", transformOrigin: pos }}
          />
          {heart && i % 3 !== 2 ? <b>♥</b> : null}
        </span>
      ))}
    </div>
  );
}

const SET: [string, string][] = [
  [W, "25% 25%"], [W, "80% 20%"], [H, "60% 55%"], [W, "50% 80%"],
  [W, "10% 60%"], [W, "90% 70%"], [H, "20% 20%"], [W, "60% 35%"],
];

type Feature = { key: string; title: string; body: string; screen: ReactNode };

const FEATURES: Feature[] = [
  {
    key: "events",
    title: "Events",
    body: "One place per wedding, with an album for every function.",
    screen: (
      <>
        <div className="st-head">
          <strong>Sharma wedding</strong>
          <span>26 Dec · 4 functions</span>
        </div>
        <div className="st-pills">
          <span>Mehendi · 214</span>
          <span>Haldi · 212</span>
          <span className="is-on">Wedding · 1,284</span>
          <span>Reception</span>
        </div>
        <Thumbs items={SET} />
      </>
    ),
  },
  {
    key: "camera",
    title: "Live from the camera",
    body: "Photos reach the gallery while you shoot.",
    screen: (
      <>
        <div className="st-head">
          <strong>Camera</strong>
          <span className="st-live">● Live · sending to Wedding</span>
        </div>
        <p className="st-big">1,284</p>
        <p className="st-sub">photos today · 18 in the last minute</p>
        <Thumbs items={SET.slice(0, 4)} />
      </>
    ),
  },
  {
    key: "links",
    title: "Guest and family links",
    body: "A link and QR code for guests, a private one for family.",
    screen: (
      <>
        <div className="st-head">
          <strong>Sharing</strong>
          <span>No app, no sign-up</span>
        </div>
        <div className="st-rows">
          <div>
            <i className="st-qr" />
            <p>
              <strong>Guest link</strong>
              <span>Invitation, then the photos</span>
            </p>
            <em>Copy</em>
          </div>
          <div>
            <i className="st-qr" />
            <p>
              <strong>Family link</strong>
              <span>Every photo of every function</span>
            </p>
            <em>Copy</em>
          </div>
        </div>
      </>
    ),
  },
  {
    key: "find",
    title: "Find my photos",
    body: "A guest takes a selfie and sees only their photos.",
    screen: (
      <>
        <div className="st-head">
          <strong>Find my photos</strong>
          <span>The selfie is never stored</span>
        </div>
        <div className="st-find">
          <span className="st-selfie">
            <Image src={W} alt="" fill sizes="96px" style={{ objectFit: "cover", objectPosition: "30% 25%" }} />
          </span>
          <p>
            <strong>24 photos of you</strong>
            <span>from 1,284 at the wedding</span>
          </p>
        </div>
        <Thumbs items={SET.slice(0, 4)} />
      </>
    ),
  },
  {
    key: "favourites",
    title: "Favourites",
    body: "The couple hearts their picks. You edit from those.",
    screen: (
      <>
        <div className="st-head">
          <strong>Favourites</strong>
          <span>♥ 86 from the couple</span>
        </div>
        <Thumbs items={SET} heart />
      </>
    ),
  },
  {
    key: "whatsapp",
    title: "WhatsApp updates",
    body: "Guests get a message when new photos are up.",
    screen: (
      <>
        <div className="st-head">
          <strong>WhatsApp</strong>
          <span>At most one message every 15 minutes</span>
        </div>
        <div className="st-chat">
          <p>18 new photos from the reception are up. Tap to see yours.</p>
          <p>Your photos from the Haldi are ready 🌼</p>
        </div>
      </>
    ),
  },
  {
    key: "branding",
    title: "Your branding",
    body: "Your logo, colours and contact buttons on every gallery.",
    screen: (
      <>
        <div className="st-head">
          <strong>Branding</strong>
          <span>Set once, used everywhere</span>
        </div>
        <div className="st-brand">
          <span className="st-logo">Aurora Studio</span>
          <div className="st-swatch">
            <i style={{ background: "#0e0e14" }} />
            <i style={{ background: "#3b46a8" }} />
            <i style={{ background: "#e9b872" }} />
            <i style={{ background: "#f3f3f8" }} />
          </div>
          <div className="st-btns">
            <em>WhatsApp</em>
            <em>Call</em>
            <em>Instagram</em>
          </div>
        </div>
      </>
    ),
  },
  {
    key: "library",
    title: "Library and search",
    body: "Every photo you own, found in seconds.",
    screen: (
      <>
        <div className="st-search">⌕ haldi 2025</div>
        <Thumbs items={SET} />
      </>
    ),
  },
];

export default function StudioTour() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setActive((i) => (i + 1) % FEATURES.length), 4500);
    return () => window.clearInterval(t);
  }, [paused]);

  const f = FEATURES[active];

  return (
    <div className="st">
      <ul className="st-list">
        {FEATURES.map((x, i) => (
          <li key={x.key}>
            <button
              type="button"
              className={i === active ? "is-active" : undefined}
              aria-pressed={i === active}
              onClick={() => {
                setActive(i);
                setPaused(true);
              }}
            >
              <span className="st-t">{x.title}</span>
              <span className="st-b">{x.body}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="st-window" aria-hidden="true">
        <div className="st-bar">
          <i />
          <i />
          <i />
          <span>app.bckup.net</span>
        </div>
        <div className="st-body">
          <nav className="st-side">
            <b>bckup</b>
            {FEATURES.map((x, i) => (
              <span key={x.key} className={i === active ? "is-on" : undefined}>
                {x.title}
              </span>
            ))}
          </nav>
          <div key={f.key} className="st-screen">
            {f.screen}
          </div>
        </div>
      </div>
    </div>
  );
}
