"use client";

import { useId, type CSSProperties } from "react";
import { LOGOS } from "./logos";
import { useOn } from "./Site";

type LogoName = keyof typeof LOGOS;

// Which beat each part comes in on. Letters read left to right (C, K, O)
// even though they are painted O, K, C so each one overlaps its neighbor.
const ORDER: Record<string, number> = { "strong-past": 0, c: 1, k: 2, o: 3, "strong-future": 4 };
const PAINT = ["strong-past", "strong-future", "o", "k", "c"];

function useArt(logo: LogoName) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const art = LOGOS[logo];
  const fix = (s: string) => s.replaceAll("_40000001_48456", `_${uid}`);
  return { art, fix };
}

/** The CKO mark, inflating letter by letter. */
export function Letters({
  logo = "primary",
  at = 0,
  d = 0,
  gap = 0.16,
  alt,
  className = "",
  style,
}: {
  logo?: LogoName;
  at?: number;
  d?: number;
  gap?: number;
  alt: string;
  className?: string;
  style?: CSSProperties;
}) {
  const on = useOn(at);
  const { art, fix } = useArt(logo);
  const parts = PAINT.filter((p) => art.parts[p]);
  const first = Math.min(...parts.map((p) => ORDER[p]));
  const last = Math.max(...parts.map((p) => ORDER[p]));
  return (
    <svg
      viewBox={art.viewBox}
      role="img"
      aria-label={alt}
      className={`ck-letters ${className}`}
      data-on={on ? "" : undefined}
      style={style}
      overflow="visible"
      fill="none"
    >
      {art.ring && (
        <path
          className="ck-ring"
          d={art.ring}
          pathLength={1}
          style={{ animationDelay: `${d + (last - first + 1) * gap + 0.55}s` }}
        />
      )}
      {parts.map((p) => (
        <g
          key={p}
          className={`ck-l ck-l-${p}`}
          style={{ animationDelay: `${d + (ORDER[p] - first) * gap}s` }}
          dangerouslySetInnerHTML={{ __html: fix(art.parts[p]) }}
        />
      ))}
    </svg>
  );
}

/**
 * The mark being drawn with Lucid's pen tool: outlines trace in like a
 * marker, then the fills come in.
 */
export function PenDraw({
  at = 0,
  d = 0.3,
  bare = false,
  fill,
  line,
}: {
  at?: number;
  d?: number;
  /** Lift the mark off the canvas: the canvas fades away and the letters settle as the logo. */
  bare?: boolean;
  fill?: string;
  line?: string;
}) {
  const on = useOn(at);
  const { art, fix } = useArt("lockup");
  const stroke = (s: string) => fix(s).replaceAll("<path ", '<path pathLength="1" ');
  return (
    <div
      className="ck-pen"
      data-on={on ? "" : undefined}
      data-bare={bare ? "" : undefined}
      style={{ ...(fill ? { ["--pen-f" as string]: fill } : {}), ...(line ? { ["--pen-s" as string]: line } : {}) }}
    >
      <svg viewBox="0 100 650 410" fill="none" className="ck-pen-art" role="img" aria-label="The CKO letters being drawn with a marker-like pen" overflow="visible">
        {["o", "k", "c"].map((p) => (
          <g
            key={p}
            className="ck-pen-l"
            style={{ ["--d" as string]: `${d + (ORDER[p] - 1) * 0.95}s` }}
            dangerouslySetInnerHTML={{ __html: stroke(art.parts[p]) }}
          />
        ))}
      </svg>
    </div>
  );
}
