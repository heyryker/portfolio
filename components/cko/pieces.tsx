"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useOn, useSection } from "./Site";

export const src = (f: string) => `/cko/${f}`;

/* eslint-disable @next/next/no-img-element -- static assets in a fixed-size presentation; next/image adds nothing here */

/** The bubble-letter mark, inflating like a balloon when its beat arrives. */
export function Inflate({
  at = 0,
  d = 0,
  file = "logo-cko.svg",
  alt,
  style,
  className = "",
}: {
  at?: number;
  d?: number;
  file?: string;
  alt: string;
  style?: CSSProperties;
  className?: string;
}) {
  const on = useOn(at);
  return (
    <div className={`ck-inflate ${className}`} data-on={on ? "" : undefined} style={{ ...style, animationDelay: `${d}s` }}>
      <img src={src(file)} alt={alt} draggable={false} style={{ animationDelay: `${d}s` }} />
    </div>
  );
}

/** Tertiary mark: the CKO inflates, then a blue scribble loops around it. */
export function Tertiary({ at = 0, d = 0, style }: { at?: number; d?: number; style?: CSSProperties }) {
  const on = useOn(at);
  return (
    <div className="ck-tertiary" data-on={on ? "" : undefined} style={style}>
      <svg viewBox="0 0 458 252" aria-hidden className="ck-scribble">
        <path
          pathLength={1}
          style={{ animationDelay: `${d + 1.15}s` }}
          d="M108 246 C60 240 14 214 12 168 C9 104 92 46 196 22 C292 0 404 -2 438 38 C470 76 440 150 368 192 C300 232 196 246 128 238 C96 234 70 222 56 206"
        />
      </svg>
      <div className="ck-inflate" data-on={on ? "" : undefined} style={{ position: "absolute", inset: "9% 6%" }}>
        <img src={src("logo-cko.svg")} alt="Tertiary mark: CKO with a hand-drawn blue circle" style={{ animationDelay: `${d}s` }} />
      </div>
    </div>
  );
}

/** Cross-fades through images while its section is on screen. */
export function Cycle({
  files,
  alt,
  every = 2600,
  fit = "cover",
  kenburns = false,
}: {
  files: string[];
  alt: string[];
  every?: number;
  fit?: "cover" | "contain";
  kenburns?: boolean;
}) {
  const { active } = useSection();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setI((v) => (v + 1) % files.length), every);
    return () => clearInterval(id);
  }, [active, every, files.length]);
  return (
    <div className="ck-cycle" data-kb={kenburns ? "" : undefined}>
      {files.map((f, k) => (
        <img
          key={f}
          src={src(f)}
          alt={alt[k] ?? ""}
          data-on={k === i ? "" : undefined}
          style={{ objectFit: fit }}
          loading="lazy"
          draggable={false}
        />
      ))}
    </div>
  );
}

export function Laptop({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div className="ck-laptop" style={style}>
      <div className="ck-laptop-lid">
        <div className="ck-laptop-screen">{children}</div>
      </div>
      <div className="ck-laptop-base" />
    </div>
  );
}

export function Phone({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div className="ck-phone" style={style}>
      <div className="ck-phone-screen">{children}</div>
      <div className="ck-phone-island" />
    </div>
  );
}

export function Stamp({ kind = "cut", children }: { kind?: "cut" | "picked"; children: ReactNode }) {
  return (
    <span className="ck-stamp" data-kind={kind}>
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Color scale: the whole Lucid brand scale, then only the CKO picks.  */
/* ------------------------------------------------------------------ */

// The SVG is cropped to its content: viewBox 160 160 4280 1180.
const VX = 160, VY = 160, VW = 4280, VH = 1180;
const px = (x: number) => `${((x - VX) / VW) * 100}%`;
const py = (y: number) => `${((y - VY) / VH) * 100}%`;

// Swatch rectangles in brand-color-scale.svg (original 4480 × 1440) that
// match the CKO palette from the Figma file.
const PICKS: { x: number; y: number; hex: string; name: string }[] = [
  { x: 2921, y: 797, hex: "#2888FA", name: "Blue 50" },
  { x: 2922, y: 860, hex: "#1071E5", name: "Blue 60" },
  { x: 2921, y: 487, hex: "#B5D6FF", name: "Blue 20" },
  { x: 3671, y: 611, hex: "#FF80DF", name: "Pink 30" },
  { x: 3671, y: 487, hex: "#FEC1EF", name: "Pink 20" },
  { x: 1421, y: 611, hex: "#FC9432", name: "Orange 30" },
  { x: 1421, y: 487, hex: "#FFCA73", name: "Orange 20" },
  { x: 2421, y: 611, hex: "#54C45E", name: "Green 30" },
  { x: 2421, y: 487, hex: "#8EE895", name: "Green 20" },
  { x: 672, y: 1108, hex: "#282C33", name: "Cool Grey 90" },
];

export function ColorScale({ dimAt = 1, fillAt = 2 }: { dimAt?: number; fillAt?: number }) {
  const shown = useOn(0);
  const dim = useOn(dimAt);
  const fill = useOn(fillAt);
  const picks = useRef<(HTMLSpanElement | null)[]>([]);
  const bars = useRef<(HTMLDivElement | null)[]>([]);
  const root = useRef<HTMLDivElement>(null);

  // The ten picks grow out of their spots in the scale into full-height bars
  // (FLIP: start each bar on top of its swatch, then let it ease to its slot).
  useLayoutEffect(() => {
    const box = root.current?.closest("section")?.getBoundingClientRect();
    if (!box) return;
    bars.current.forEach((bar, i) => {
      const pick = picks.current[i];
      if (!bar || !pick) return;
      if (!fill) {
        bar.style.transition = "none";
        bar.style.opacity = "0";
        return;
      }
      const p = pick.getBoundingClientRect();
      const w = box.width / PICKS.length;
      const sx = p.width / w;
      const sy = p.height / box.height;
      bar.style.transition = "none";
      bar.style.opacity = "1";
      bar.style.transform = `translate(${p.left - box.left - i * w}px, ${p.top - box.top}px) scale(${sx}, ${sy})`;
      void bar.offsetWidth;
      bar.style.transition = `transform 1.1s cubic-bezier(0.7, 0, 0.2, 1) ${i * 0.05}s`;
      bar.style.transform = "none";
    });
  }, [fill]);

  return (
    <div ref={root} className="ck-scale" data-shown={shown ? "" : undefined} data-dim={dim ? "" : undefined} data-fill={fill ? "" : undefined}>
      <div className="ck-scale-art">
        <img src={src("brand-color-scale.svg")} alt="Lucid's full brand color scale: 13 color families, about 150 swatches" draggable={false} />
        {/* white curtains over each family column, pulled away one by one */}
        <div className="ck-scale-curtain ck-scale-curtain-labels" />
        {Array.from({ length: 13 }, (_, k) => (
          <div
            key={k}
            className="ck-scale-curtain"
            style={{ left: px(671 + k * 250), width: `${(252 / VW) * 100}%`, transitionDelay: shown ? `${0.3 + k * 0.07}s` : "0s" }}
          />
        ))}
        <div className="ck-scale-veil" />
        {PICKS.map((p, i) => (
          <span
            key={p.name}
            ref={(el) => {
              picks.current[i] = el;
            }}
            className="ck-scale-pick"
            style={{
              left: px(p.x),
              top: py(p.y),
              width: `${(250 / VW) * 100}%`,
              height: `${(62 / VH) * 100}%`,
              background: p.hex,
              transitionDelay: dim ? `${0.25 + i * 0.07}s` : "0s",
            }}
          />
        ))}
      </div>
      <div className="ck-scale-bars">
        {PICKS.map((p, i) => (
          <div
            key={p.name}
            ref={(el) => {
              bars.current[i] = el;
            }}
            style={{ background: p.hex, color: i === 9 || i === 1 || i === 0 ? "#fff" : "#1d1d1f" }}
          >
            <span style={{ transitionDelay: fill ? `${1 + i * 0.05}s` : "0s" }}>
              {p.name}
              <br />
              {p.hex}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Activity book: a real-feeling book whose leaves turn in 3D.         */
/* ------------------------------------------------------------------ */

export function Book({ pages }: { pages: number }) {
  const { active } = useSection();
  const leaves = Math.ceil(pages / 2);
  // 0 = closed (cover showing); n = n leaves turned.
  const [turned, setTurned] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active || !auto) return;
    const id = setInterval(() => setTurned((t) => (t >= leaves ? 0 : t + 1)), 1900);
    return () => clearInterval(id);
  }, [active, auto, leaves]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setAuto(false);
        setTurned((t) => Math.min(leaves, t + 1));
      } else if (e.key === "ArrowLeft") {
        setAuto(false);
        setTurned((t) => Math.max(0, t - 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, leaves]);

  const page = (n: number) => (n <= pages ? src(`book/page-${String(n).padStart(2, "0")}.webp`) : null);
  const state = turned === 0 ? "closed" : turned >= leaves ? "back" : "open";

  return (
    <div className="ck-book-wrap" data-claims-arrows data-noadvance>
      <div
        ref={ref}
        className="ck-book"
        data-state={state}
        onClick={(e) => {
          setAuto(false);
          const r = ref.current?.getBoundingClientRect();
          const left = r ? e.clientX < r.left + r.width / 2 : false;
          setTurned((t) => (left ? Math.max(0, t - 1) : Math.min(leaves, t + 1)));
        }}
      >
        <div className="ck-book-shadow" />
        {Array.from({ length: leaves }, (_, k) => {
          const flipped = k < turned;
          const front = page(k * 2 + 1);
          const back = page(k * 2 + 2);
          return (
            <div
              key={k}
              className="ck-leaf"
              data-flipped={flipped ? "" : undefined}
              data-cover={k === 0 ? "" : undefined}
              style={{ zIndex: flipped ? k + 1 : leaves - k, ["--k" as string]: k }}
            >
              <div className="ck-face ck-front">{front && <img src={front} alt={`Activity book page ${k * 2 + 1}`} draggable={false} />}</div>
              <div className="ck-face ck-back">{back && <img src={back} alt={`Activity book page ${k * 2 + 2}`} draggable={false} />}</div>
            </div>
          );
        })}
      </div>
      <p className="ck-book-hint">
        {auto ? "Click a page, or use ← →, to turn it yourself" : `Spread ${turned} of ${leaves}`}
      </p>
    </div>
  );
}
