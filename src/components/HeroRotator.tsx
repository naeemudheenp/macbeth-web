"use client";

import { useEffect, useState } from "react";

/**
 * Hero headline: "We help you" over a 3D word drum (the owner's reference,
 * 2026-12-18). The drum turns one line at a time; the lines before and after
 * stay visible, faded, above and below the active one. The drum only ever
 * turns forward: `step` keeps counting and five neighbouring faces are drawn,
 * so there is no jump when the list wraps. All lines are in the heading for
 * screen readers; the drum itself is hidden from them.
 */
const LINES = [
  "turn your drives into a cloud.",
  "run your whole studio.",
  "share with every client.",
];

const ANGLE = 32; // degrees between faces

export default function HeroRotator() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => setStep((n) => n + 1), 2800);
    return () => window.clearInterval(t);
  }, []);

  const faces = [];
  for (let k = step - 2; k <= step + 2; k++) {
    const d = Math.abs(k - step);
    faces.push(
      <span
        key={k}
        className={d === 0 ? "lv-drum-face is-on" : "lv-drum-face"}
        style={{
          transform: `rotateX(${-k * ANGLE}deg) translateZ(var(--drum-r))`,
          opacity: d === 0 ? 1 : d === 1 ? 0.28 : 0,
        }}
      >
        {LINES[((k % LINES.length) + LINES.length) % LINES.length]}
      </span>,
    );
  }

  return (
    <h1 className="lv-h1 lv-hero-h1">
      <span className="lv-sr">We help you {LINES.join(" ")}</span>
      <span aria-hidden="true">We help you</span>
      <span className="lv-drum" aria-hidden="true">
        <span className="lv-drum-wheel" style={{ transform: `translateZ(calc(-1 * var(--drum-r))) rotateX(${step * ANGLE}deg)` }}>
          {faces}
        </span>
      </span>
    </h1>
  );
}
