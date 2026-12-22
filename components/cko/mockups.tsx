"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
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
  return (
    <div className="ck-pitch">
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
          <figure key={m.f} className="ck-board" data-state={state}>
            <img src={src(m.f)} alt={m.alt} draggable={false} />
            <figcaption>
              <span className="ck-board-num">0{i + 1}</span>
              <span className="ck-board-name">{m.n}</span>
              <span className="ck-board-note">{m.note}</span>
            </figcaption>
          </figure>
        );
      })}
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
  // x%, y%, width vw, rotation. The copy in the middle stays clear. The first
  // five (one of each sticker) land upright; after that anything goes.
  [41.9, -6.2, 17.6, -1], [0.9, 33.4, 17.7, 6], [-3.8, 70.0, 26.8, -4], [3.5, 21.3, 18.4, 6], [86.2, 1.8, 19.9, -1],
  [71.3, 83.0, 21.6, -89], [37.6, 7.3, 17.2, 154], [79.1, 39.2, 21.0, -106], [46.0, 84.6, 20.7, 10], [87.6, 34.5, 18.9, -20],
  [46.9, -3.4, 26.5, 99], [76.2, 62.9, 23.9, 83], [84.8, 49.9, 21.8, -25], [30.1, 83.8, 21.0, -105], [4.2, -8.6, 22.5, -82],
  [9.4, 71.4, 26.9, 95], [65.3, 0.3, 22.6, -87], [4.4, 1.5, 25.4, 87], [73.8, 4.7, 24.8, -84], [85.2, 71.7, 21.9, 176],
  [67.0, 71.1, 24.6, -94], [76.0, -3.2, 17.8, 90], [-4.0, 58.7, 23.2, 88], [88.6, 89.8, 18.4, -84], [85.2, 21.1, 19.4, 150],
  [17.8, -5.6, 26.1, 98], [-0.2, 84.2, 19.0, -84], [-6.0, -7.0, 25.7, 10], [68.2, -9.9, 17.9, 184], [-7.9, 41.1, 24.9, 167],
  [11.3, 85.0, 22.0, 87], [35.7, 75.6, 26.0, -22], [58.1, 83.9, 25.8, -82], [23.6, 6.8, 20.7, -25], [61.2, 10.0, 17.9, -88],
  [32.5, 73.4, 17.3, 13], [-6.9, 23.0, 19.0, -104], [52.9, 73.8, 26.4, 83], [18.4, 76.6, 26.7, 155], [-5.2, 3.3, 24.0, 82],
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
          style={{ left: `${x}%`, top: `${y}%`, width: `${w}vw`, ["--r" as string]: `${r}deg`, animationDelay: `${d + i * 0.11}s` }}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Years inflating behind the storyteller's head                        */
/* ------------------------------------------------------------------ */

// Every year inflates in the same spot (where Ryker placed 2008), one at a
// time and digit by digit, like the logo. The last one stays.
const YEARS = ["year-2008.svg", "year-2010.webp", "year-2017.webp", "year-2020.webp", "year-2025.webp", "year-2026.webp"];
const DIGIT_CUTS = [0, 26, 50, 74, 100];

export function HeadYears() {
  const { active } = useSection();
  const [i, setI] = useState(-1);
  useEffect(() => {
    if (!active) {
      const id = setTimeout(() => setI(-1), 0);
      return () => clearTimeout(id);
    }
    let k = -1;
    const tick = () => {
      k += 1;
      setI(k);
      if (k < YEARS.length - 1) id = setTimeout(tick, k === -1 ? 700 : 2300);
    };
    let id = setTimeout(tick, 700);
    return () => clearTimeout(id);
  }, [active]);
  return (
    <div className="ck-head-years">
      <img className="ck-hy-scene" src={src("hype-scene.webp")} alt="The storyteller reading from a book on the set" draggable={false} />
      <div className="ck-hy-spot" aria-live="off">
        {YEARS.map((f, k) => (
          <div key={f} className="ck-hy-year" data-on={k === i ? "" : undefined} data-gone={k < i ? "" : undefined}>
            {DIGIT_CUTS.slice(0, 4).map((left, n) => {
              const right = 100 - DIGIT_CUTS[n + 1];
              return (
                <img
                  key={n}
                  src={src(f)}
                  alt={n === 0 && k === i ? `${f.slice(5, 9)} in bubble letters` : ""}
                  draggable={false}
                  style={{
                    clipPath: `inset(-20% ${n === 3 ? -20 : right}% -20% ${n === 0 ? -20 : left}%)`,
                    transformOrigin: `${(left + DIGIT_CUTS[n + 1]) / 2}% 60%`,
                    animationDelay: `${n * 0.12}s`,
                  }}
                />
              );
            })}
          </div>
        ))}
      </div>
      <img className="ck-hy-cutout" src={src("hype-cutout.webp")} alt="" draggable={false} />
    </div>
  );
}

/* ------------------------------------------------------------------ */

// The sweatshirt is wrapped around an elliptical "body": the front photo on the
// near half, the back photo on the far half, in thin vertical strips. Strip
// edges sit at x = sin(t) so the straight-on view matches the photo exactly,
// and turning it shows real depth instead of a flat card.
const SHIRT_STRIPS = 30;
const SHIRT_A = 50; // half width, in container units (cqw)
const SHIRT_B = 22; // half depth

type Strip = { x: number; z: number; w: number; phi: number; from: number; k: number; shade: number };

function shirtStrips(back: boolean): Strip[] {
  return Array.from({ length: SHIRT_STRIPS }, (_, i) => {
    const t0 = -Math.PI / 2 + (i / SHIRT_STRIPS) * Math.PI + (back ? Math.PI : 0);
    const t1 = t0 + Math.PI / SHIRT_STRIPS;
    const ax = SHIRT_A * Math.sin(t0), az = SHIRT_B * Math.cos(t0);
    const bx = SHIRT_A * Math.sin(t1), bz = SHIRT_B * Math.cos(t1);
    const tx = bx - ax, tz = bz - az;
    const tm = (t0 + t1) / 2;
    const from = back ? (1 - Math.sin(t0)) / 2 : (Math.sin(t0) + 1) / 2;
    return {
      x: (ax + bx) / 2,
      z: (az + bz) / 2,
      w: Math.hypot(tx, tz),
      phi: (Math.atan2(-tz, tx) * 180) / Math.PI,
      from,
      // the strip is tilted, so stretch its slice of the photo to fill it
      k: Math.hypot(tx, tz) / Math.abs(tx),
      shade: 1 - 0.38 * Math.abs(Math.sin(tm)) ** 2,
    };
  });
}

const FRONT = shirtStrips(false);
const BACK = shirtStrips(true);

export function Shirt() {
  const face = (f: string, strips: Strip[]) =>
    strips.map((st, i) => (
      <span
        key={f + i}
        className="ck-shirt-strip"
        style={{
          width: `${st.w + 0.9}cqw`,
          marginLeft: `${-(st.w + 0.9) / 2}cqw`,
          transform: `translate3d(${st.x}cqw, 0, ${st.z}cqw) rotateY(${st.phi}deg)`,
          backgroundImage: `url(${src(f)})`,
          backgroundSize: `${100 * st.k}cqw 100%`,
          backgroundPosition: `${-st.from * 100 * st.k}cqw 0`,
          filter: `brightness(${st.shade})`,
        }}
      />
    ));
  return (
    <div className="ck-shirt" role="img" aria-label="Black Lucid crewneck sweatshirt with a woven tag on the left chest, turning slowly">
      <div className="ck-shirt-spin">
        {face("shirt-front.webp", FRONT)}
        {face("shirt-back.webp", BACK)}
      </div>
      <div className="ck-shirt-shadow" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The six crayons that came with the activity book                    */
/* ------------------------------------------------------------------ */

const CRAYONS = ["#2888FA", "#FC8432", "#54C45E", "#FF80DF", "#FFCA73", "#282C33"];

export function Crayons({ d = 1.2 }: { d?: number }) {
  const on = useOn(0);
  return (
    <div className="ck-crayons" data-on={on ? "" : undefined} aria-label="Six crayons in the CKO colors came with the book" role="img">
      {CRAYONS.map((c, i) => (
        <svg key={c} viewBox="0 0 40 260" className="ck-crayon" style={{ ["--i" as string]: i, ["--d" as string]: `${d + i * 0.14}s` }} aria-hidden>
          <path d="M20 2 L33 46 H7 Z" fill={c} />
          <path d="M20 2 L24 16 H16 Z" fill="#000" opacity="0.18" />
          <rect x="5" y="44" width="30" height="212" rx="6" fill={c} />
          <rect x="5" y="70" width="30" height="150" fill="#fff" opacity="0.92" />
          <rect x="5" y="70" width="30" height="150" fill={c} opacity="0.22" />
          <rect x="5" y="78" width="30" height="5" fill={c} />
          <rect x="5" y="207" width="30" height="5" fill={c} />
          <text x="20" y="146" fill={c} fontSize="13" fontWeight="800" textAnchor="middle" transform="rotate(-90 20 146)" fontFamily="var(--wide), sans-serif">CKO</text>
          <rect x="5" y="44" width="8" height="212" rx="4" fill="#fff" opacity="0.18" />
        </svg>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The real hype video: plays from the top when the section opens       */
/* ------------------------------------------------------------------ */

export function HypeVideo() {
  const { active } = useSection();
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (active) {
      v.currentTime = 0;
      v.play().catch(() => {});
    } else {
      v.pause();
      v.muted = true;
      const id = setTimeout(() => setMuted(true), 0);
      return () => clearTimeout(id);
    }
  }, [active]);
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "m" || e.metaKey || e.ctrlKey) return;
      setMuted((m) => !m);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);
  useEffect(() => {
    if (ref.current) ref.current.muted = muted;
  }, [muted]);
  return (
    <div className="ck-hype">
      <video
        ref={ref}
        src={src("hype-video.mp4")}
        poster={src("hype-poster.webp")}
        muted
        playsInline
        loop
        preload={active ? "auto" : "metadata"}
        aria-label="The CKO FY27 hype video: a storyteller reads Lucid's history like a bedtime story"
      />
      <button type="button" className="ck-hype-sound" onClick={() => setMuted((m) => !m)} aria-pressed={!muted}>
        {muted ? "Sound off · M" : "Sound on · M"}
      </button>
    </div>
  );
}
