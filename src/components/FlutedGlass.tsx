"use client";

import { useRef, useState } from "react";

/**
 * A photo behind fluted (reeded) glass. The glass is a row of vertical strips,
 * each showing the same photo slightly enlarged and shifted, which reads as
 * refraction. Moving the pointer (or dragging the handle) slides a clear pane
 * across, so the photo "comes into focus" — the Find my photos idea: a guest
 * only sees clearly the shots they are in. Pure CSS, no WebGL.
 */
const STRIPS = 26;

export default function FlutedGlass({ src, alt }: { src: string; alt: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [split, setSplit] = useState(38); // % of width that is clear glass

  function move(clientX: number) {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    const p = ((clientX - r.left) / r.width) * 100;
    setSplit(Math.max(6, Math.min(94, p)));
  }

  return (
    <div
      ref={box}
      className="fg"
      role="img"
      aria-label={alt}
      onPointerMove={(e) => move(e.clientX)}
      onPointerDown={(e) => move(e.clientX)}
    >
      <div className="fg-photo" style={{ backgroundImage: `url(${src})` }} />
      <div className="fg-glass" style={{ clipPath: `inset(0 0 0 ${split}%)` }} aria-hidden="true">
        {Array.from({ length: STRIPS }, (_, i) => {
          const left = (i / STRIPS) * 100;
          // Each reed magnifies a little and pulls the image toward its centre.
          // Where this strip's slice sits in an image 1.12× the box, centred,
          // as a background-position %, then nudged so neighbours disagree.
          const base = ((i / STRIPS + 0.06) / (1.12 - 1 / STRIPS)) * 100;
          const shift = (i % 2 === 0 ? 1.6 : -1.6) + Math.sin(i * 1.7) * 1.2;
          const pos = (base + shift).toFixed(2);
          return (
            <span
              key={i}
              style={{
                left: `${left}%`,
                width: `${100 / STRIPS + 0.05}%`,
                backgroundImage: `url(${src})`,
                backgroundSize: `${STRIPS * 100 * 1.12}% 112%`,
                backgroundPosition: `${pos}% 46%`,
              }}
            />
          );
        })}
      </div>
      <div className="fg-handle" style={{ left: `${split}%` }} aria-hidden="true">
        <i />
      </div>
    </div>
  );
}
