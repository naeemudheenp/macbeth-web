"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/**
 * "You take the pictures. We handle the rest.": a short list of steps on the left and
 * one large photo on the right that changes with the active step. Steps
 * advance on their own every few seconds (not with reduced motion) and on
 * click. The link and numbers are illustrative.
 */
const STEPS = [
  {
    title: "Shoot",
    body: "Photos reach the event gallery live, straight from the camera.",
    chip: "Live from the camera · +18 new",
    src: "/home/wedding.jpg",
    pos: "25% 30%",
  },
  {
    title: "Share",
    body: "Guests and family open their link. No app, no sign-up.",
    chip: "Opened by 312 guests",
    src: "/home/wedding.jpg",
    pos: "75% 40%",
  },
  {
    title: "Select",
    body: "The couple hearts favourites. You edit from their picks.",
    chip: "♥ 86 favourites",
    src: "/home/henna.jpg",
    pos: "50% 50%",
  },
  {
    title: "Deliver",
    body: "Finals land in the same album. The link simply updates.",
    chip: "✓ Finals delivered",
    src: "/home/wedding.jpg",
    pos: "50% 75%",
  },
];

export default function Workflow() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setActive((i) => (i + 1) % STEPS.length), 4000);
    return () => window.clearInterval(t);
  }, [paused]);

  return (
    <div className="wf">
      <ol className="wf-steps">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <button
              type="button"
              className={i === active ? "is-active" : undefined}
              aria-pressed={i === active}
              onClick={() => {
                setActive(i);
                setPaused(true);
              }}
            >
              <span className="wf-n">0{i + 1}</span>
              <span className="wf-t">{s.title}</span>
              <span className="wf-b">{s.body}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className="wf-stage" aria-hidden="true">
        {STEPS.map((s, i) => (
          <div key={s.title} className={`wf-shot${i === active ? " is-active" : ""}`}>
            <Image
              src={s.src}
              alt=""
              fill
              sizes="(max-width: 900px) 100vw, 55vw"
              style={{ objectFit: "cover", objectPosition: s.pos }}
            />
          </div>
        ))}
        <div className="wf-url">
          <i />
          <span>
            bckup.net/g/<b>sharma-wedding-k3Rm8</b>
          </span>
        </div>
        <span key={active} className="wf-chip">
          {STEPS[active].chip}
        </span>
      </div>
    </div>
  );
}
