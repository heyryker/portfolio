"use client";

/*
 * The /cko interview deck: full-screen slides that read like a normal
 * presentation, one keypress at a time. Down (or right, space, page down, a
 * clicker) reveals the next part of a slide, then moves to the next slide.
 *
 * Every slide is drawn on a fixed 1920×1080 stage and scaled to fit the
 * window, so it looks the same on a laptop, a projector or a shared screen.
 * Only the slides near the current one are mounted, which keeps it light.
 *
 * Keys: ↓ → space next · ↑ ← back · N speaker notes · G overview ·
 * F full screen · T hide TODO notes · Home/End first/last.
 */

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

export type Theme = "white" | "charcoal" | "blue" | "lightblue" | "pink" | "orange" | "green" | "cream";

export type SlideDef = {
  id: string;
  /** Section label shown in the corner. */
  section: string;
  title: string;
  /** How many extra reveals the slide has after it appears. */
  steps?: number;
  /** Rough talk time, for the notes timer. */
  minutes: number;
  theme?: Theme;
  grid?: boolean;
  /** Hide the corner chrome (section label, number). */
  bare?: boolean;
  notes?: ReactNode;
  content: ReactNode;
};

type StepState = { step: number; active: boolean };
const StepContext = createContext<StepState>({ step: 0, active: false });
export const useStep = () => useContext(StepContext);

const MOUNT_WINDOW = 2;

function parseHash(slides: SlideDef[]): [number, number] {
  const count = slides.length;
  if (typeof window === "undefined") return [0, 0];
  const m = window.location.hash.match(/^#(\d+)(?:\.(\d+))?$/);
  if (!m) return [0, 0];
  const s = Math.min(Math.max(parseInt(m[1], 10) - 1, 0), count - 1);
  return [s, Math.min(m[2] ? parseInt(m[2], 10) : 0, slides[s].steps ?? 0)];
}

function formatTime(ms: number) {
  const t = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
}

export function Deck({ slides }: { slides: SlideDef[] }) {
  const [pos, setPos] = useState<[number, number]>([0, 0]);
  const [scale, setScale] = useState(0);
  const [notes, setNotes] = useState(false);
  const [overview, setOverview] = useState(false);
  const [hideTodos, setHideTodos] = useState(false);
  const [hint, setHint] = useState(true);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  // Flips on after the first paint so the opening slide animates in too.
  const [ready, setReady] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  // Don't write the URL until it has been read once on load.
  const restored = useRef(false);
  const [index, step] = pos;
  const slide = slides[index];

  // Restore the position from the URL, so a reload keeps your place.
  useEffect(() => {
    const onHash = () => {
      restored.current = true;
      setPos(parseHash(slides));
    };
    const r = requestAnimationFrame(onHash);
    window.addEventListener("hashchange", onHash);
    return () => {
      cancelAnimationFrame(r);
      window.removeEventListener("hashchange", onHash);
    };
  }, [slides]);

  useEffect(() => {
    if (!restored.current) return;
    const h = `#${index + 1}${step ? `.${step}` : ""}`;
    if (window.location.hash !== h) history.replaceState(null, "", h);
  }, [index, step]);

  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / 1920, window.innerHeight / 1080));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  useEffect(() => {
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)));
    return () => cancelAnimationFrame(r);
  }, []);

  useEffect(() => {
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)));
    return () => cancelAnimationFrame(r);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setHint(false), 6000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!notes) return;
    const tick = () => setNow(Date.now());
    const r = requestAnimationFrame(tick);
    const t = setInterval(tick, 1000);
    return () => {
      cancelAnimationFrame(r);
      clearInterval(t);
    };
  }, [notes]);

  const go = useCallback(
    (dir: 1 | -1) => {
      setHint(false);
      setStartedAt((s) => s ?? Date.now());
      setPos(([i, s]) => {
        const max = slides[i].steps ?? 0;
        if (dir === 1) {
          if (s < max) return [i, s + 1];
          if (i < slides.length - 1) return [i + 1, 0];
          return [i, s];
        }
        if (s > 0) return [i, s - 1];
        if (i > 0) return [i - 1, slides[i - 1].steps ?? 0];
        return [i, s];
      });
    },
    [slides],
  );

  const jump = useCallback((i: number) => {
    setPos([Math.min(Math.max(i, 0), slides.length - 1), 0]);
    setOverview(false);
  }, [slides.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key;
      if (["ArrowDown", "ArrowRight", " ", "PageDown", "Enter"].includes(k)) {
        e.preventDefault();
        go(1);
      } else if (["ArrowUp", "ArrowLeft", "PageUp", "Backspace"].includes(k)) {
        e.preventDefault();
        go(-1);
      } else if (k === "Home") jump(0);
      else if (k === "End") jump(slides.length - 1);
      else if (k === "n" || k === "N") setNotes((v) => !v);
      else if (k === "g" || k === "G" || k === "o" || k === "O") setOverview((v) => !v);
      else if (k === "t" || k === "T") setHideTodos((v) => !v);
      else if (k === "r" || k === "R") setStartedAt(null);
      else if (k === "Escape") {
        setOverview(false);
        setNotes(false);
      } else if (k === "f" || k === "F") {
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen?.();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, jump, slides.length]);

  // Minutes planned up to the start of this slide, for the notes timer.
  const plannedBefore = useMemo(
    () => slides.slice(0, index).reduce((n, s) => n + s.minutes, 0),
    [slides, index],
  );
  const plannedTotal = useMemo(() => slides.reduce((n, s) => n + s.minutes, 0), [slides]);

  const sectionStarts = useMemo(() => {
    const out: { section: string; index: number }[] = [];
    slides.forEach((s, i) => {
      if (!out.length || out[out.length - 1].section !== s.section) out.push({ section: s.section, index: i });
    });
    return out;
  }, [slides]);

  return (
    <div
      className="cko-root"
      data-theme={slide.theme ?? "white"}
      data-hide-todos={hideTodos || undefined}
      onClick={(e) => {
        const el = e.target as HTMLElement;
        if (el.closest("a,button,video,[data-noadvance]")) return;
        go(e.clientX < window.innerWidth * 0.2 ? -1 : 1);
      }}
      onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
      onTouchEnd={(e) => {
        const t = touch.current;
        if (!t) return;
        const dx = e.changedTouches[0].clientX - t.x;
        const dy = e.changedTouches[0].clientY - t.y;
        if (Math.max(Math.abs(dx), Math.abs(dy)) > 40) go(dx < -40 || dy < -40 ? 1 : -1);
        touch.current = null;
      }}
    >
      <div
        className="cko-stage"
        style={{ transform: `translate(-50%, -50%) scale(${scale || 0.0001})`, opacity: scale ? 1 : 0 }}
      >
        {slides.map((s, i) => {
          if (Math.abs(i - index) > MOUNT_WINDOW) return null;
          const state = i < index ? "past" : i > index ? "future" : "active";
          return (
            <section
              key={s.id}
              className="cko-slide"
              data-state={state === "active" && !ready ? "future" : state}
              data-theme={s.theme ?? "white"}
              data-grid={s.grid || undefined}
              aria-hidden={state !== "active"}
              aria-label={s.title}
            >
              <StepContext.Provider value={{ step: i === index ? step : i < index ? 99 : 0, active: i === index && ready }}>
                {s.content}
              </StepContext.Provider>
              {!s.bare && (
                <div className="cko-chrome">
                  <span className="cko-chrome-section">{s.section}</span>
                  <span className="cko-chrome-count">
                    {String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
                  </span>
                </div>
              )}
            </section>
          );
        })}
      </div>

      <div className="cko-progress" aria-hidden>
        <span style={{ width: `${((index + (step + 1) / ((slide.steps ?? 0) + 1)) / slides.length) * 100}%` }} />
      </div>

      <div className="cko-hint" data-on={hint || undefined} aria-hidden>
        ↓ next · ↑ back · N notes · G overview · F full screen
      </div>

      {notes && (
        <aside className="cko-notes" data-noadvance onClick={(e) => e.stopPropagation()}>
          <div className="cko-notes-head">
            <strong>
              {index + 1}. {slide.title}
            </strong>
            <span>
              step {step}/{slide.steps ?? 0} · ~{slide.minutes} min
            </span>
          </div>
          <div className="cko-notes-timer">
            <span>Elapsed {startedAt ? formatTime(now - startedAt) : "0:00"}</span>
            <span>Planned here {formatTime(plannedBefore * 60000)}</span>
            <span>Total {Math.round(plannedTotal)} min</span>
          </div>
          <div className="cko-notes-body">{slide.notes ?? <em>No notes yet.</em>}</div>
          {slides[index + 1] && <div className="cko-notes-next">Next: {slides[index + 1].title}</div>}
          <div className="cko-notes-keys">N hide · R reset timer · T hide TODOs</div>
        </aside>
      )}

      {overview && (
        <div className="cko-overview" data-noadvance onClick={(e) => e.stopPropagation()}>
          {sectionStarts.map((sec, si) => {
            const end = sectionStarts[si + 1]?.index ?? slides.length;
            return (
              <div key={sec.section + sec.index} className="cko-overview-section">
                <h3>{sec.section}</h3>
                <ol start={sec.index + 1}>
                  {slides.slice(sec.index, end).map((s, k) => {
                    const i = sec.index + k;
                    return (
                      <li key={s.id}>
                        <button type="button" data-current={i === index || undefined} onClick={() => jump(i)}>
                          <span className="cko-dot" data-theme={s.theme ?? "white"} />
                          {s.title}
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Building blocks for slides                                          */
/* ------------------------------------------------------------------ */

export type Anim =
  | "up"
  | "down"
  | "left"
  | "right"
  | "fade"
  | "pop"
  | "wipe"
  | "drop"
  | "stamp"
  | "zoom"
  | "tilt"
  | "rise";

/**
 * Something that appears at reveal `n` (0 = when the slide arrives).
 * `delay` staggers items that share a reveal, in seconds.
 */
export function Step({
  n = 0,
  anim = "up",
  delay = 0,
  className = "",
  style,
  as: Tag = "div",
  children,
}: {
  n?: number;
  anim?: Anim;
  delay?: number;
  className?: string;
  style?: CSSProperties;
  as?: "div" | "span" | "li" | "p" | "h1" | "h2" | "h3" | "figure";
  children?: ReactNode;
}) {
  const { step, active } = useStep();
  const on = step >= n && (active || step === 99);
  return (
    <Tag
      className={`s s-${anim} ${className}`}
      data-on={on || undefined}
      style={{ ...style, ["--d" as string]: `${delay}s` }}
    >
      {children}
    </Tag>
  );
}

/** True once the slide has reached reveal `n`. */
export function useReached(n: number) {
  const { step, active } = useStep();
  return step >= n && (active || step === 99);
}

/** A visible note for Ryker to fill in. T hides them all. */
export function Todo({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`cko-todo ${className}`}>TODO(ryker): {children}</span>;
}
