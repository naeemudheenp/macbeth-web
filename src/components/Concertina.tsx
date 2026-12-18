import type { CSSProperties } from "react";

/**
 * Hero visual: a folded, slowly sliding row of panels that alternate a
 * wedding photo with one bckup feature (the owner's "concertina" reference,
 * 2026-12-18, drawn in bckup's own look). Pure CSS, so it needs no client JS:
 * the set is rendered twice and the track slides by exactly one set, which
 * loops without a jump. The set has an even number of panels so the fold
 * keeps alternating across the seam.
 *
 * Photos are crops of the AI stand-ins in public/home; swap in real wedding
 * photos when the owner sends them.
 */

type Photo = { kind: "photo"; src: string; pos: string; zoom: number };
type Card = { kind: "card"; no: string; tag: string; title: string; line: string };

const PANELS: (Photo | Card)[] = [
  { kind: "photo", src: "/home/wedding.jpg", pos: "50% 40%", zoom: 1.6 },
  {
    kind: "card",
    no: "01",
    tag: "Your own cloud",
    title: "Plug in & keep",
    line: "Plug in the hard drives you already own. They become your studio's private cloud.",
  },
  { kind: "photo", src: "/home/henna.jpg", pos: "35% 55%", zoom: 1.5 },
  {
    kind: "card",
    no: "02",
    tag: "Events",
    title: "Every function",
    line: "Haldi, mehndi, wedding, reception. Each one in its own place.",
  },
  { kind: "photo", src: "/home/wedding.jpg", pos: "20% 60%", zoom: 2.2 },
  {
    kind: "card",
    no: "03",
    tag: "On the day",
    title: "Live from the camera",
    line: "Photos reach the family while the wedding is still going.",
  },
  { kind: "photo", src: "/home/henna.jpg", pos: "70% 30%", zoom: 2 },
  {
    kind: "card",
    no: "04",
    tag: "For guests",
    title: "Find my photos",
    line: "One selfie and every guest sees only the photos they are in.",
  },
  { kind: "photo", src: "/home/wedding.jpg", pos: "80% 45%", zoom: 2.1 },
  {
    kind: "card",
    no: "05",
    tag: "Selection",
    title: "Favourites",
    line: "The couple picks their album photos, right in the gallery.",
  },
  { kind: "photo", src: "/home/henna.jpg", pos: "50% 80%", zoom: 1.8 },
  {
    kind: "card",
    no: "06",
    tag: "Your brand",
    title: "Your name on it",
    line: "Your logo and colours on every gallery you share.",
  },
];

function Panel({ p, hidden }: { p: Photo | Card; hidden?: boolean }) {
  if (p.kind === "photo") {
    const style = {
      backgroundImage: `url(${p.src})`,
      backgroundPosition: p.pos,
      backgroundSize: `auto ${p.zoom * 100}%`,
    } as CSSProperties;
    return <li className="cc-panel cc-photo" style={style} aria-hidden="true" />;
  }
  return (
    <li className="cc-panel cc-card" aria-hidden={hidden || undefined}>
      <p className="cc-no">
        No. {p.no} <span>·</span> {p.tag}
      </p>
      <p className="cc-title">{p.title}</p>
      <p className="cc-line">{p.line}</p>
    </li>
  );
}

export default function Concertina() {
  return (
    <div className="cc" role="region" aria-label="What bckup does">
      <div className="cc-stage">
        <ul className="cc-track">
          {PANELS.map((p, i) => (
            <Panel key={`a${i}`} p={p} />
          ))}
          {PANELS.map((p, i) => (
            <Panel key={`b${i}`} p={p} hidden />
          ))}
        </ul>
      </div>
      <span className="cc-floor" aria-hidden="true" />
    </div>
  );
}
