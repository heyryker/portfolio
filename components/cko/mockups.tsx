"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { useOn, useSection } from "./Site";
import { src } from "./pieces";

/* eslint-disable @next/next/no-img-element -- see pieces.tsx */

/* ------------------------------------------------------------------ */
/* iMac                                                                */
/* ------------------------------------------------------------------ */

export function IMac({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div className="ck-imac" style={style}>
      <div className="ck-imac-body">
        <div className="ck-imac-screen">{children}</div>
        <div className="ck-imac-chin" />
      </div>
      <div className="ck-imac-neck" />
      <div className="ck-imac-foot" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The pitch: each moodboard full screen, one per beat                 */
/* ------------------------------------------------------------------ */

export const MOODS = [
  {
    f: "concept-1-foundation.webp",
    n: "Building on a strong foundation",
    note: "Blue and white, clean grids, unique data visualization, and white space that shows room to grow.",
    alt: "Moodboard: blueprints, architecture and blue data visualization",
  },
  {
    f: "concept-2-growth.webp",
    n: "Cultivating growth",
    note: "Technical drawings mixed with organic elements. Earth tones and topographic lines.",
    alt: "Moodboard: topographic maps, plant drawings and earth tones",
  },
  {
    f: "concept-3-looking-back.webp",
    n: "Looking back, moving forward",
    note: "Highly illustrative, colorful and animated. Let’s get weird and quirky with it.",
    alt: "Moodboard: bright, quirky illustration, maps and collage",
  },
  {
    f: "concept-4-ground-running.webp",
    n: "Hitting the ground running",
    note: "Black and white, simple and clean. Photo and video first, classy and elegant.",
    alt: "Moodboard: black and white sports photography and serif type",
  },
];

export function Pitch() {
  const { step, seen } = useSection();
  const s = seen ? step : -1;
  const overview = s >= 5;
  return (
    <div className="ck-pitch" data-overview={overview ? "" : undefined}>
      <div className="ck-pitch-intro" data-off={s >= 1 ? "" : undefined}>
        <p className="ck-eyebrow">The pitch</p>
        <h2 className="ck-display">
          Four directions
          <br />
          went to the C-suite.
        </h2>
      </div>
      {MOODS.map((m, i) => {
        const state = s < i + 1 ? "next" : s === i + 1 ? "on" : "past";
        return (
          <figure key={m.f} className="ck-board" data-state={overview ? "past" : state}>
            <img src={src(m.f)} alt={m.alt} draggable={false} />
            <figcaption>
              <span className="ck-board-num">0{i + 1}</span>
              <span className="ck-board-name">{m.n}</span>
              <span className="ck-board-note">{m.note}</span>
            </figcaption>
          </figure>
        );
      })}
      <div className="ck-pitch-grid" aria-hidden={!overview}>
        {MOODS.map((m, i) => (
          <figure key={m.f} data-win={i === 2 ? "" : undefined} style={{ ["--i" as string]: i }}>
            <img src={src(m.f)} alt="" draggable={false} />
            <figcaption>
              <span>0{i + 1}</span> {m.n}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Collage: images pop in one after another on their own               */
/* ------------------------------------------------------------------ */

export type CollageItem = { f: string; alt: string; x: number; y: number; w: number; r?: number; z?: number };

export function Collage({ items, d = 0.3, gap = 0.22, className = "" }: { items: CollageItem[]; d?: number; gap?: number; className?: string }) {
  const on = useOn(0);
  return (
    <div className={`ck-collage ${className}`} data-on={on ? "" : undefined}>
      {items.map((it, i) => (
        <img
          key={it.f + i}
          src={src(it.f)}
          alt={it.alt}
          draggable={false}
          style={{
            left: `${it.x}%`,
            top: `${it.y}%`,
            width: `${it.w}%`,
            zIndex: it.z ?? i,
            ["--r" as string]: `${it.r ?? 0}deg`,
            animationDelay: `${d + i * gap}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Sticker storm: layered stickers until they cover the screen          */
/* ------------------------------------------------------------------ */

const STICKERS = ["sticker-ownership.svg", "sticker-teamwork.svg", "sticker-innovation.svg", "sticker-passion.svg", "logo-cko.svg"];

// Fixed layout (no randomness at render, so server and client agree).
const STORM: [number, number, number, number][] = [
  // x%, y%, width vw, rotation
  [8, 10, 30, -8], [58, 6, 32, 6], [30, 38, 34, -3], [-4, 52, 32, 10], [66, 48, 30, -10],
  [40, -6, 28, 12], [18, 70, 30, -6], [72, 74, 28, 8], [46, 64, 30, 4], [-6, 22, 26, -14],
  [84, 22, 26, 14], [26, 12, 26, 5], [54, 30, 30, -9], [2, 82, 28, 6], [80, -4, 24, -6],
  [36, 86, 26, -12], [62, 88, 26, 10], [12, 40, 26, 3], [90, 56, 24, -4], [44, 44, 32, 8],
];

export function StickerStorm({ d = 0.9 }: { d?: number }) {
  const on = useOn(0);
  return (
    <div className="ck-storm" data-on={on ? "" : undefined} aria-hidden>
      {STORM.map(([x, y, w, r], i) => (
        <img
          key={i}
          src={src(STICKERS[i % STICKERS.length])}
          alt=""
          draggable={false}
          style={{ left: `${x}%`, top: `${y}%`, width: `${w}vw`, ["--r" as string]: `${r}deg`, animationDelay: `${d + i * 0.17}s` }}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Years inflating behind the storyteller's head                        */
/* ------------------------------------------------------------------ */

const YEARS: { f: string; x: number; y: number; w: number; r: number }[] = [
  { f: "year-2008.svg", x: 5, y: 23, w: 44, r: -4 },
  { f: "year-2010.webp", x: 66, y: 4, w: 26, r: 6 },
  { f: "year-2017.webp", x: 10, y: 16, w: 30, r: -6 },
  { f: "year-2020.webp", x: 64, y: 18, w: 30, r: 5 },
  { f: "year-2025.webp", x: 12, y: 30, w: 30, r: -3 },
  { f: "year-2026.webp", x: 62, y: 10, w: 32, r: 4 },
];

export function HeadYears() {
  const { active } = useSection();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setI((v) => (v + 1) % YEARS.length), 2400);
    return () => clearInterval(id);
  }, [active]);
  return (
    <div className="ck-head-years">
      <img className="ck-hy-scene" src={src("hype-scene.webp")} alt="The storyteller reading from a book on the set" draggable={false} />
      {YEARS.map((y, k) => (
        <img
          key={y.f}
          className="ck-hy-year"
          data-on={active && k === i ? "" : undefined}
          src={src(y.f)}
          alt={k === i ? `${y.f.slice(5, 9)} in bubble letters` : ""}
          draggable={false}
          style={{ left: `${y.x}%`, top: `${y.y}%`, width: `${y.w}%`, ["--r" as string]: `${y.r}deg` }}
        />
      ))}
      <img className="ck-hy-cutout" src={src("hype-cutout.webp")} alt="" draggable={false} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Sweatshirt on a turntable                                            */
/* ------------------------------------------------------------------ */

export function Shirt() {
  return (
    <div className="ck-shirt">
      <div className="ck-shirt-spin">
        <img
          src={src("shirt-front.webp")}
          alt="Black Lucid crewneck sweatshirt with a woven tag on the left chest"
          className="ck-shirt-front"
          draggable={false}
        />
        <img src={src("shirt-back.webp")} alt="" className="ck-shirt-back" draggable={false} />
      </div>
      <div className="ck-shirt-shadow" />
    </div>
  );
}
