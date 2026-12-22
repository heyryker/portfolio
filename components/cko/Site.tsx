"use client";

/*
 * /cko engine: a long, white, Apple-style page made of full-screen sections.
 * It scrolls like a website, but the down arrow (or space, or a click) moves
 * one beat at a time: first through a section's steps, then to the next
 * section. Scrolling by hand works too; a section reached by scrolling shows
 * all of its steps at once.
 *
 * Keys: Down/Space/PageDown/Right next, Up/PageUp previous section, Home/End,
 * N presenter notes with a timer, T hides the TODO notes, F full screen.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

export type SectionDef = {
  id: string;
  label: string;
  /** Extra beats inside the section, revealed one per down press. */
  steps?: number;
  minutes?: number;
  notes?: ReactNode;
  /** dark sections flip the chrome to white */
  dark?: boolean;
  content: ReactNode;
};

type Ctx = { step: number; active: boolean; seen: boolean; index: number };
const SectionCtx = createContext<Ctx>({ step: 0, active: false, seen: false, index: 0 });

export const useSection = () => useContext(SectionCtx);

/** True once the section has been reached and its step is at least `at`. */
export function useOn(at = 0) {
  const { step, seen } = useSection();
  return seen && step >= at;
}

export type Anim = "up" | "fade" | "zoom" | "left" | "right" | "blur" | "pop" | "drop";

export function R({
  at = 0,
  a = "up",
  d = 0,
  className = "",
  style,
  children,
  as: Tag = "div",
}: {
  at?: number;
  a?: Anim;
  d?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  as?: "div" | "span" | "li" | "p" | "h1" | "h2" | "h3" | "figure";
}) {
  const on = useOn(at);
  return (
    <Tag
      className={`r r-${a} ${className}`}
      data-on={on ? "" : undefined}
      style={{ ...style, transitionDelay: on ? `${d}s` : "0s" }}
    >
      {children}
    </Tag>
  );
}

/** A note for Ryker to fill in. Hidden with T. */
export function Todo({ children }: { children: ReactNode }) {
  return <span className="ck-todo">TODO(ryker): {children}</span>;
}

function fmt(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function Site({ sections }: { sections: SectionDef[] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [steps, setSteps] = useState<number[]>(() => sections.map((_, i) => (i === 0 ? 0 : -1)));
  const [seen, setSeen] = useState<boolean[]>(() => sections.map(() => false));
  const [notes, setNotes] = useState(false);
  const [hideTodos, setHideTodos] = useState(false);
  const [start, setStart] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  // Section the keyboard is moving to, so the scroll observer doesn't treat
  // that scroll as a manual one and reveal every step.
  const target = useRef<number | null>(null);
  const activeRef = useRef(0);
  const restored = useRef(false);
  const stepsRef = useRef(steps);
  useEffect(() => {
    stepsRef.current = steps;
    activeRef.current = active;
  }, [steps, active]);

  const max = useCallback((i: number) => sections[i]?.steps ?? 0, [sections]);

  // First paint: let the hero animate in, and honor a #section hash.
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const id = decodeURIComponent(location.hash.slice(1));
      const i = sections.findIndex((s) => s.id === id);
      if (i > 0) {
        target.current = i;
        setSteps((p) => p.map((v, k) => (k === i ? max(i) : v)));
        refs.current[i]?.scrollIntoView({ behavior: "instant" as ScrollBehavior });
        setActive(i);
      }
      setSeen((p) => p.map((v, k) => v || k === (i > 0 ? i : 0)));
      restored.current = true;
    });
    return () => cancelAnimationFrame(raf);
  }, [sections, max]);

  // Which section fills the screen.
  useEffect(() => {
    const root = scroller.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting || e.intersectionRatio < 0.6) continue;
          const i = refs.current.indexOf(e.target as HTMLElement);
          if (i < 0) continue;
          const keyed = target.current === i;
          if (keyed) target.current = null;
          setActive(i);
          setSeen((p) => (p[i] ? p : p.map((v, k) => v || k === i)));
          if (!keyed && stepsRef.current[i] < 0) {
            setSteps((p) => p.map((v, k) => (k === i ? max(i) : v)));
          }
        }
      },
      { root, threshold: [0.6] },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [max]);

  // Keep the hash in step with the section, for refreshes mid-talk.
  useEffect(() => {
    const id = sections[active]?.id;
    if (id && restored.current) history.replaceState(null, "", active === 0 ? location.pathname : `#${id}`);
  }, [active, sections]);

  const go = useCallback(
    (i: number, step: number) => {
      const n = Math.max(0, Math.min(sections.length - 1, i));
      target.current = n;
      setSteps((p) => p.map((v, k) => (k === n ? step : v)));
      setSeen((p) => p.map((v, k) => v || k === n));
      setActive(n);
      refs.current[n]?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [sections.length],
  );

  const next = useCallback(() => {
    const i = activeRef.current;
    const s = Math.max(0, stepsRef.current[i]);
    if (start === null) setStart(Date.now());
    if (s < max(i)) setSteps((p) => p.map((v, k) => (k === i ? s + 1 : v)));
    else if (i < sections.length - 1) go(i + 1, 0);
  }, [go, max, sections.length, start]);

  const prev = useCallback(() => {
    const i = activeRef.current;
    if (i > 0) go(i - 1, max(i - 1));
  }, [go, max]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement;
      if (t?.closest?.("input,textarea,[contenteditable]")) return;
      // A section can claim left/right (the activity book does).
      if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && refs.current[activeRef.current]?.querySelector("[data-claims-arrows]")) return;
      switch (e.key) {
        case "ArrowDown":
        case "ArrowRight":
        case "PageDown":
        case " ":
        case "Enter":
          e.preventDefault();
          next();
          break;
        case "ArrowUp":
        case "ArrowLeft":
        case "PageUp":
          e.preventDefault();
          prev();
          break;
        case "Home":
          e.preventDefault();
          go(0, 0);
          break;
        case "End":
          e.preventDefault();
          go(sections.length - 1, max(sections.length - 1));
          break;
        case "n":
        case "N":
          setNotes((v) => !v);
          break;
        case "t":
        case "T":
          setHideTodos((v) => !v);
          break;
        case "r":
        case "R":
          setStart(Date.now());
          break;
        case "f":
        case "F":
          if (document.fullscreenElement) document.exitFullscreen();
          else document.documentElement.requestFullscreen?.();
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, go, max, sections.length]);

  useEffect(() => {
    if (!notes) return;
    const id = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(id);
  }, [notes]);

  const planned = useMemo(() => {
    return sections.map((_, i) => sections.slice(0, i + 1).reduce((t, s) => t + (s.minutes ?? 1.5), 0));
  }, [sections]);

  const cur = sections[active];

  return (
    <div className="ck" data-hide-todos={hideTodos ? "" : undefined}>
      <div
        ref={scroller}
        className="ck-scroll"
        onClick={(e) => {
          const t = e.target as HTMLElement;
          if (t.closest("a,button,video,[data-noadvance]")) return;
          if (window.getSelection()?.toString()) return;
          next();
        }}
      >
        {sections.map((s, i) => (
          <section
            key={s.id}
            id={s.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className="ck-sec"
            data-dark={s.dark ? "" : undefined}
            data-active={i === active ? "" : undefined}
            aria-label={s.label}
          >
            <SectionCtx.Provider value={{ step: Math.max(0, steps[i]), active: i === active, seen: seen[i], index: i }}>
              {Math.abs(i - active) <= 3 || seen[i] ? s.content : null}
            </SectionCtx.Provider>
          </section>
        ))}
      </div>

      <nav className="ck-dots" data-dark={cur?.dark ? "" : undefined} aria-label="Sections">
        {sections.map((s, i) => (
          <button
            key={s.id}
            type="button"
            aria-label={s.label}
            aria-current={i === active ? "true" : undefined}
            onClick={() => go(i, max(i))}
          >
            <span>{s.label}</span>
          </button>
        ))}
      </nav>

      {notes && cur && (
        <aside className="ck-notes" data-noadvance>
          <div className="ck-notes-head">
            <strong>
              {active + 1}/{sections.length} · {cur.label}
              {max(active) > 0 ? ` · step ${Math.max(0, steps[active]) + 1}/${max(active) + 1}` : ""}
            </strong>
            <span>
              {start ? fmt(now - start) : "0:00"} elapsed · plan {Math.round(planned[active])} of {Math.round(planned[planned.length - 1])} min
            </span>
          </div>
          <div className="ck-notes-body">{cur.notes ?? <p>No notes.</p>}</div>
          <div className="ck-notes-keys">↓ next · ↑ back · N notes · T hide TODOs · R reset timer · F full screen</div>
        </aside>
      )}
    </div>
  );
}
