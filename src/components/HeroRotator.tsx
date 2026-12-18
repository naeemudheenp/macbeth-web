"use client";

import { useEffect, useState } from "react";

/**
 * Hero headline: "We help you" and then one line at a time, flipping to the
 * next every few seconds (the owner's idea, 2026-12-18). All lines are in the
 * heading for screen readers; the flipping copy is hidden from them.
 */
const LINES = [
  "turn your drives into a cloud.",
  "run your whole studio.",
  "share with every client.",
];

export default function HeroRotator() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => setI((n) => (n + 1) % LINES.length), 2800);
    return () => window.clearInterval(t);
  }, []);

  return (
    <h1 className="lv-h1 lv-hero-h1">
      <span className="lv-sr">We help you {LINES.join(" ")}</span>
      <span aria-hidden="true">We help you</span>
      <span className="lv-flip" aria-hidden="true">
        <span key={i} className="lv-flip-line">
          {LINES[i]}
        </span>
      </span>
    </h1>
  );
}
