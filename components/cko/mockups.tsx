"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { YEAR_ART } from "./years";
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
  const { step, seen, active } = useSection();
  const s = seen ? step : -1;
  // Left/right or the numbers flip between boards without leaving the slide.
  // A pick only holds for the step it was made on, so the down arrow carries on as before.
  const [pick, setPick] = useState<{ at: number; v: number } | null>(null);
  const shown = pick && pick.at === s ? pick.v : s;
  const flipTo = (v: number) => setPick({ at: s, v: Math.max(1, Math.min(MOODS.length, v)) });
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const cur = Math.max(1, shown);
      setPick({ at: s, v: Math.max(1, Math.min(MOODS.length, cur + (e.key === "ArrowRight" ? 1 : -1))) });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, s, shown]);
  return (
    <div className="ck-pitch" data-claims-arrows="">
      <div className="ck-pitch-intro" data-off={shown >= 1 ? "" : undefined}>
        <p className="ck-eyebrow">The pitch</p>
        <h2 className="ck-display">
          Four directions
          <br />
          went to the C-suite.
        </h2>
      </div>
      {MOODS.map((m, i) => {
        const state = shown < i + 1 ? "next" : shown === i + 1 ? "on" : "past";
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
      <nav className="ck-pitch-nav" data-noadvance="" aria-label="Pitch boards" data-show={s >= 1 ? "" : undefined}>
        {MOODS.map((m, i) => (
          <button
            key={m.f}
            type="button"
            aria-label={`Board ${i + 1}: ${m.n}`}
            aria-current={shown === i + 1 ? "true" : undefined}
            tabIndex={s >= 1 ? 0 : -1}
            onClick={() => flipTo(i + 1)}
          >
            0{i + 1}
          </button>
        ))}
      </nav>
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
// time and digit by digit, like the logo. The last one stays. The art is the
// vector mock-ups from the Figma file (components/cko/years.ts).
const YEARS = ["2008", "2010", "2017", "2020", "2025", "2026"];

function Year({ y, state }: { y: string; state: "on" | "gone" | "off" }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const art = YEAR_ART[y];
  const paint = art.parts.map((html, i) => ({ html: html.replaceAll("_40000001_48456", `_${uid}`), i, z: art.paint[i] })).sort((a, b) => a.z - b.z);
  return (
    <svg
      viewBox={art.viewBox}
      className="ck-hy-year"
      data-on={state === "on" ? "" : undefined}
      data-gone={state === "gone" ? "" : undefined}
      role="img"
      aria-label={state === "on" ? `${y} in bubble letters` : undefined}
      aria-hidden={state === "on" ? undefined : true}
      overflow="visible"
      fill="none"
    >
      {paint.map((p) => (
        <g key={p.i} className="ck-hy-d" style={{ animationDelay: `${0.4 + p.i * 0.13}s` }} dangerouslySetInnerHTML={{ __html: p.html }} />
      ))}
    </svg>
  );
}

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
      if (k < YEARS.length - 1) id = setTimeout(tick, 2300);
    };
    let id = setTimeout(tick, 700);
    return () => clearTimeout(id);
  }, [active]);
  return (
    <div className="ck-head-years">
      <img className="ck-hy-scene" src={src("hype-scene.webp")} alt="The storyteller reading from a book on the set" draggable={false} />
      <div className="ck-hy-spot">
        {YEARS.map((y, k) => (
          <Year key={y} y={y} state={k === i ? "on" : k < i ? "gone" : "off"} />
        ))}
      </div>
      <img className="ck-hy-cutout" src={src("hype-cutout.webp")} alt="" draggable={false} />
    </div>
  );
}

/* ------------------------------------------------------------------ */


/* ------------------------------------------------------------------ */
/* The six crayons that came with the activity book                    */
/* ------------------------------------------------------------------ */

const CRAYONS = ["#2888FA", "#FC8432", "#54C45E", "#FF80DF", "#FFCA73", "#282C33"];
const CRAYON_NAMES = ["blue", "orange", "green", "pink", "yellow", "charcoal"];

/**
 * The six crayons that came with the book, standing in their cardboard box.
 * Pick one up and it works like a pen tool: scribble anywhere on the slide.
 * Click it again (or press Escape) to put it back. Leaving the slide clears it.
 */
export function Crayons({ d = 1.2 }: { d?: number }) {
  const on = useOn(0);
  const { active } = useSection();
  const [pen, setPen] = useState(-1);
  const canvas = useRef<HTMLCanvasElement>(null);

  // Size the canvas to the slide and clear it whenever the slide is left.
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const fit = () => {
      const r = c.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      c.width = Math.round(r.width * dpr);
      c.height = Math.round(r.height * dpr);
    };
    fit();
    if (!active) {
      const id = setTimeout(() => setPen(-1), 0);
      return () => clearTimeout(id);
    }
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [active]);

  useEffect(() => {
    if (pen < 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPen(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pen]);

  // Each stroke remembers when it was last drawn; it holds for 3 seconds, then fades out.
  const strokes = useRef<{ color: string; pts: { x: number; y: number }[]; t: number }[]>([]);
  const raf = useRef(0);
  const paint = (now: number) => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const dpr = window.devicePixelRatio || 1;
    strokes.current = strokes.current.filter((st) => now - st.t < 4200);
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (const st of strokes.current) {
      const age = now - st.t;
      const fade = age < 3000 ? 1 : 1 - (age - 3000) / 1200;
      ctx.strokeStyle = st.color;
      // two slightly offset passes give it a waxy, crayon-ish edge
      for (const [w, a, o] of [[9, 0.9, 0], [4, 0.5, 2.2]] as const) {
        ctx.globalAlpha = a * fade;
        ctx.lineWidth = w * dpr;
        ctx.beginPath();
        st.pts.forEach((pt, i) => (i ? ctx.lineTo(pt.x + o, pt.y - o) : ctx.moveTo(pt.x + o, pt.y - o)));
        if (st.pts.length === 1) ctx.lineTo(st.pts[0].x + o + 0.1, st.pts[0].y - o);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    raf.current = strokes.current.length ? requestAnimationFrame(paint) : 0;
  };
  const kick = () => {
    if (!raf.current) raf.current = requestAnimationFrame(paint);
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  useEffect(() => {
    if (!active) strokes.current = [];
  }, [active]);

  const point = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    return { x: (e.clientX - r.left) * dpr, y: (e.clientY - r.top) * dpr };
  };
  const drawing = useRef(false);

  return (
    <>
      <canvas
        ref={canvas}
        className="ck-scribble"
        data-noadvance=""
        data-pen={pen >= 0 ? "" : undefined}
        style={{ ["--pen" as string]: pen >= 0 ? CRAYONS[pen] : "transparent" }}
        aria-hidden
        onPointerDown={(e) => {
          if (pen < 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          drawing.current = true;
          strokes.current.push({ color: CRAYONS[pen], pts: [point(e)], t: performance.now() });
          kick();
        }}
        onPointerMove={(e) => {
          const st = strokes.current[strokes.current.length - 1];
          if (!drawing.current || !st) return;
          st.pts.push(point(e));
          st.t = performance.now();
          kick();
        }}
        onPointerUp={() => (drawing.current = false)}
        onPointerCancel={() => (drawing.current = false)}
      />
      <div className="ck-crayons" data-on={on ? "" : undefined}>
        <div className="ck-crayon-row">
          {CRAYONS.map((c, i) => (
            <button
              key={c}
              type="button"
              className="ck-crayon"
              data-picked={pen === i ? "" : undefined}
              aria-pressed={pen === i}
              aria-label={`${CRAYON_NAMES[i]} crayon${pen === i ? ", drawing. Click to put it back" : ". Click to draw on the slide"}`}
              style={{ ["--i" as string]: i, ["--d" as string]: `${d + i * 0.12}s` }}
              onClick={() => setPen((p) => (p === i ? -1 : i))}
            >
              <svg viewBox="0 0 40 260" aria-hidden>
                <path d="M20 2 L33 46 H7 Z" fill={c} />
                <path d="M20 2 L24 16 H16 Z" fill="#000" opacity="0.18" />
                <rect x="5" y="44" width="30" height="212" rx="6" fill={c} />
                <rect x="5" y="70" width="30" height="150" fill="#fff" opacity="0.92" />
                <rect x="5" y="70" width="30" height="150" fill={c} opacity="0.22" />
                <rect x="5" y="78" width="30" height="5" fill={c} />
                <rect x="5" y="207" width="30" height="5" fill={c} />
                <rect x="5" y="44" width="8" height="212" rx="4" fill="#fff" opacity="0.18" />
              </svg>
            </button>
          ))}
        </div>
        <div className="ck-crayon-box" aria-hidden>
          <span>CKO</span>
          <small>6 crayons</small>
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* The real hype video: plays from the top when the section opens       */
/* ------------------------------------------------------------------ */

export function HypeVideo() {
  const { active } = useSection();
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };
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
      if (e.metaKey || e.ctrlKey) return;
      const k = e.key.toLowerCase();
      if (k === "m") setMuted((m) => !m);
      if (k === "p") toggle();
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
        onClick={toggle}
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
      />
      <div className="ck-hype-controls">
        <button type="button" className="ck-hype-sound" onClick={toggle} aria-pressed={paused}>
          {paused ? "Play · P" : "Pause · P"}
        </button>
        <button type="button" className="ck-hype-sound" onClick={() => setMuted((m) => !m)} aria-pressed={!muted}>
          {muted ? "Sound off · M" : "Sound on · M"}
        </button>
      </div>
    </div>
  );
}
