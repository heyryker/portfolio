"use client";

/* eslint-disable @next/next/no-img-element -- slides sit on a fixed
   1920×1080 stage that is scaled as a whole, so plain images are simpler
   than next/image here, and only nearby slides are mounted at all. */

import { useEffect, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Deck, Step, Todo, useReached, useStep } from "./Deck";
import type { Anim, SlideDef, Theme } from "./Deck";

const img = (name: string) => `/cko/${name}`;

/* ------------------------------------------------------------------ */
/* Small helpers                                                       */
/* ------------------------------------------------------------------ */

function Abs({ x, y, w, h, children, style }: { x: number; y: number; w?: number; h?: number; children: ReactNode; style?: CSSProperties }) {
  return <div style={{ position: "absolute", left: x, top: y, width: w, height: h, ...style }}>{children}</div>;
}

function Pic({ src, alt, className = "", style }: { src: string; alt: string; className?: string; style?: CSSProperties }) {
  return <img src={img(src)} alt={alt} draggable={false} className={`cko-img ${className}`} style={style} decoding="async" />;
}

function Stamp({ n, kind, children, style }: { n: number; kind: "cut" | "picked"; children: ReactNode; style?: CSSProperties }) {
  return (
    <Step n={n} anim="stamp" style={{ position: "absolute", zIndex: 6, ...style }}>
      <span className="cko-stamp" data-kind={kind}>{children}</span>
    </Step>
  );
}

/** Section divider in the style of the CKO slide templates. */
function divider({
  id,
  num,
  title,
  sub,
  theme,
  minutes = 0.5,
  notes,
  mark = "cko",
}: {
  id: string;
  num: string;
  title: string;
  sub?: string;
  theme: Theme;
  minutes?: number;
  notes?: ReactNode;
  mark?: "cko" | "rev" | "none";
}): SlideDef {
  const dark = theme === "charcoal";
  // Size the title so its longest word fits beside the floating mark.
  const longest = Math.max(...title.split(" ").map((w) => w.length));
  const size = Math.min(150, Math.floor(1080 / (longest * 0.95)));
  return {
    id,
    section: title,
    title: `${num}. ${title}`,
    theme,
    grid: true,
    minutes,
    notes,
    content: (
      <>
        <Step anim="rise" style={{ position: "absolute", left: 120, top: 250 }}>
          <div className="cko-wide" style={{ fontSize: 300, color: dark ? "#fff" : "var(--ink)", opacity: 0.14 }}>{num}</div>
        </Step>
        <Step anim="up" delay={0.15} style={{ position: "absolute", left: 120, top: 480, width: 1150 }}>
          <h2 className="cko-wide" style={{ margin: 0, fontSize: size, color: dark ? "#fff" : "var(--ink)" }}>{title}</h2>
        </Step>
        {sub && (
          <Step anim="up" delay={0.35} style={{ position: "absolute", left: 124, top: 800, width: 1100 }}>
            <p className="cko-body" style={{ margin: 0, color: dark ? "#dfe3ea" : "var(--ink)" }}>{sub}</p>
          </Step>
        )}
        {mark !== "none" && (
          <Step anim="pop" delay={0.5} style={{ position: "absolute", right: 110, top: 380, width: 480 }}>
            <div className="cko-float">
              <Pic src={mark === "rev" ? "logo-rev.svg" : "logo-cko.svg"} alt="" />
            </div>
          </Step>
        )}
      </>
    ),
  };
}

/** One of the four theme concepts from the exec pitch. */
function concept({
  id,
  num,
  name,
  taglines,
  revx,
  note,
  story,
  image,
  imageAlt,
  verdict,
  why,
  theme,
}: {
  id: string;
  num: number;
  name: string;
  taglines: string[];
  revx: string[];
  note: string;
  story: string;
  image: string;
  imageAlt: string;
  verdict: "cut" | "picked";
  /** Why it won or lost, in Ryker's words. Leave out until he gives it. */
  why?: string;
  theme: Theme;
}): SlideDef {
  const picked = verdict === "picked";
  return {
    id,
    section: "Four themes",
    title: `Concept ${num}: ${name}`,
    theme,
    steps: 2,
    minutes: picked ? 2.5 : 1.5,
    notes: (
      <>
        <p>{story}</p>
        <p>Design note from the pitch: {note}</p>
        {picked ? (
          <p>Then the reveal: this is the one leadership picked. {why ?? <Todo>why they picked it, in your words</Todo>}</p>
        ) : (
          <p>Why it was cut: {why ?? <Todo>reason concept {num} lost</Todo>}</p>
        )}
      </>
    ),
    content: (
      <>
        <Step anim="tilt" style={{ position: "absolute", left: 90, top: 150, width: 990, height: 835 }}>
          <div className="cko-frame cko-shadow" style={{ width: "100%", height: "100%" }}>
            <Pic src={image} alt={imageAlt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </Step>
        <Abs x={1160} y={170} w={680}>
          <Step anim="left" delay={0.1}>
            <span className="cko-tag">Concept 0{num}</span>
          </Step>
          <Step anim="up" delay={0.2}>
            <h2 className="cko-wide cko-h3" style={{ margin: "28px 0 30px" }}>{name}</h2>
          </Step>
          <Step anim="up" delay={0.35} style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            {taglines.map((t) => (
              <span key={t} className="cko-chip">{t}</span>
            ))}
          </Step>
          <Step anim="up" delay={0.5}>
            <p className="cko-small" style={{ margin: "30px 0 8px" }}>
              <strong>Design note:</strong> {note}
            </p>
            <p className="cko-caption" style={{ margin: 0, color: "inherit", opacity: 0.7 }}>
              RevX lines: {revx.join(" · ")}
            </p>
          </Step>
          <Step n={1} anim="up" style={{ marginTop: 40 }}>
            <div className="cko-why">
              <h4 className="cko-kicker">{picked ? "Why it won" : "Why it didn’t make the cut"}</h4>
              {why ? (
                <p className="cko-small" style={{ margin: 0 }}>{why}</p>
              ) : (
                <Todo>{picked ? "why leadership chose this one" : `one or two lines on why concept ${num} lost`}</Todo>
              )}
            </div>
          </Step>
        </Abs>
        <Stamp n={2} kind={verdict} style={{ left: 700, top: 820 }}>
          {picked ? "Picked" : "Cut"}
        </Stamp>
      </>
    ),
  };
}

/** Flips through the activity book while the slide is up. */
function Book({ pages: all, skip = [], interval = 1600 }: { pages: number; skip?: number[]; interval?: number }) {
  const list = Array.from({ length: all }, (_, i) => i + 1).filter((n) => !skip.includes(n));
  const pages = list.length;
  const { active } = useStep();
  const [page, setPage] = useState(0);
  useEffect(() => {
    if (!active) return;
    const t = setInterval(() => setPage((p) => (p + 1) % pages), interval);
    return () => clearInterval(t);
  }, [active, pages, interval]);
  return (
    <div className="cko-book" style={{ width: "100%", height: "100%" }}>
      {list.map((num, i) => (
        <img
          key={num}
          src={img(`book/page-${String(num).padStart(2, "0")}.webp`)}
          alt={i === page ? `Activity book page ${num} of ${all}` : ""}
          draggable={false}
          data-state={i < page ? "past" : i > page ? "future" : "active"}
          style={{ zIndex: pages - Math.abs(i - page) }}
        />
      ))}
    </div>
  );
}

/** A row of items that appear one after another at a single reveal. */
function Stagger({ n = 0, anim = "pop", gap = 0.12, items }: { n?: number; anim?: Anim; gap?: number; items: { key: string; node: ReactNode; style?: CSSProperties }[] }) {
  return (
    <>
      {items.map((it, i) => (
        <Step key={it.key} n={n} anim={anim} delay={i * gap} style={it.style}>
          {it.node}
        </Step>
      ))}
    </>
  );
}

function Typed({ n = 0, text, speed = 18 }: { n?: number; text: string; speed?: number }) {
  const on = useReached(n);
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!on) return;
    let i = 0;
    const t = setInterval(() => {
      i += 2;
      setCount(Math.min(i, text.length));
      if (i >= text.length) clearInterval(t);
    }, speed);
    return () => {
      clearInterval(t);
      setCount(0);
    };
  }, [on, text, speed]);
  return (
    <span>
      {on ? text.slice(0, count) : ""}
      <span style={{ opacity: on && count < text.length ? 1 : 0 }}>▍</span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* The deck                                                            */
/* ------------------------------------------------------------------ */

const SLIDES: SlideDef[] = [
  /* ---------------- Opening ---------------- */
  {
    id: "title",
    section: "CKO + RevX FY27",
    title: "Strong past, strong future",
    theme: "blue",
    grid: true,
    bare: true,
    steps: 1,
    minutes: 1,
    notes: (
      <>
        <p>Open on the work. One sentence: this is the identity for Lucid’s two biggest internal events of the year, and today I’ll show how it got here, including the ideas that didn’t.</p>
        <p>Press down once to bring in the name line.</p>
      </>
    ),
    content: (
      <>
        <Step anim="down" style={{ position: "absolute", left: 0, right: 0, top: 90, textAlign: "center" }}>
          <div className="cko-wide" style={{ fontSize: 132 }}>Strong past</div>
        </Step>
        <Step anim="pop" delay={0.3} style={{ position: "absolute", left: 510, top: 250, width: 900 }}>
          <div className="cko-float">
            <Pic src="logo-cko.svg" alt="CKO in bubble letters" />
          </div>
        </Step>
        <Step anim="up" delay={0.5} style={{ position: "absolute", left: 0, right: 0, top: 770, textAlign: "center" }}>
          <div className="cko-wide" style={{ fontSize: 132 }}>Strong future</div>
        </Step>
        <Step n={1} anim="up" style={{ position: "absolute", left: 0, right: 0, bottom: 50, textAlign: "center" }}>
          <span className="cko-tag" style={{ background: "#fff", color: "var(--ink)" }}>
            Lucid CKO + RevX FY27 · Ryker Marble, Senior Brand Designer
          </span>
        </Step>
      </>
    ),
  },
  {
    id: "me",
    section: "Hello",
    title: "Who I am and what I did here",
    theme: "white",
    steps: 3,
    minutes: 2,
    notes: (
      <>
        <p>Keep this short. Name, role, how long at Lucid, and the one line of what I owned on this project.</p>
        <p>Each down press adds one responsibility.</p>
      </>
    ),
    content: (
      <>
        <Abs x={120} y={190} w={900}>
          <Step anim="up">
            <h2 className="cko-wide cko-h2" style={{ margin: 0 }}>Hi, I’m Ryker</h2>
          </Step>
          <Step anim="up" delay={0.15}>
            <p className="cko-body" style={{ margin: "34px 0 0" }}>
              Senior brand designer on Lucid’s internal creative team. For FY27 I led the creative direction for our company kick-off and revenue kick-off.
            </p>
          </Step>
          <Step anim="fade" delay={0.3} style={{ marginTop: 24 }}>
            <Todo>confirm title, years at Lucid, and who else was on the team</Todo>
          </Step>
        </Abs>
        <Abs x={1100} y={200} w={700}>
          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 26 }}>
            {[
              ["Pitched", "four theme directions to the C-suite"],
              ["Designed", "the identity: logos, color, type, graphics"],
              ["Art directed", "the exec hype video, booth and signage"],
              ["Built", "the toolkit so other teams could make their own assets"],
            ].map(([verb, rest], i) => (
              <Step key={verb} as="li" n={i === 0 ? 0 : i} anim="right" delay={i === 0 ? 0.4 : 0}>
                <div style={{ display: "flex", gap: 22, alignItems: "baseline" }}>
                  <span className="cko-wide cko-h4" style={{ color: "var(--blue)", minWidth: 70 }}>0{i + 1}</span>
                  <span className="cko-small"><strong>{verb}</strong> {rest}</span>
                </div>
              </Step>
            ))}
          </ol>
        </Abs>
      </>
    ),
  },
  {
    id: "agenda",
    section: "Agenda",
    title: "What we’ll cover",
    theme: "charcoal",
    grid: true,
    minutes: 0.5,
    notes: <p>Point out that sections 2 and 4 are mostly ideas that didn’t make it. That’s on purpose, since that’s what you asked to see.</p>,
    content: (
      <Abs x={120} y={190} w={1680}>
        <Step anim="up">
          <h2 className="cko-wide cko-h2" style={{ margin: "0 0 60px", color: "#fff" }}>The plan</h2>
        </Step>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "34px 80px" }}>
          {[
            ["01", "The ask", "var(--lightblue)"],
            ["02", "Four themes, one winner", "var(--orange-light)"],
            ["03", "Finding the look", "var(--pink)"],
            ["04", "Illustration that didn’t make it", "var(--green-light)"],
            ["05", "Bringing it to life", "var(--blue)"],
            ["06", "What I learned", "#fff"],
          ].map(([n, t, c], i) => (
            <Step key={n} anim="left" delay={0.15 + i * 0.1}>
              <div style={{ display: "flex", gap: 30, alignItems: "center", borderTop: `4px solid ${c}`, paddingTop: 22 }}>
                <span className="cko-wide cko-h3" style={{ color: c }}>{n}</span>
                <span className="cko-body" style={{ color: "#fff", fontWeight: 600 }}>{t}</span>
              </div>
            </Step>
          ))}
        </div>
      </Abs>
    ),
  },

  /* ---------------- 01 The ask ---------------- */
  divider({
    id: "d1",
    num: "01",
    title: "The ask",
    sub: "Two internal events, one theme, and a fiscal year to kick off.",
    theme: "lightblue",
  }),
  {
    id: "events",
    section: "The ask",
    title: "Two events, one system",
    theme: "white",
    steps: 2,
    minutes: 2,
    notes: (
      <>
        <p>CKO is the company kick-off: the whole company, once a year, looking back at the year and lining up behind the next one. RevX is the revenue kick-off for the go-to-market teams.</p>
        <p>The challenge: one theme that works for both, with two marks that feel related but can stand alone.</p>
        <Todo>confirm what RevX stands for and who attends each</Todo>
      </>
    ),
    content: (
      <>
        <Abs x={120} y={170} w={1700}>
          <Step anim="up">
            <h2 className="cko-wide cko-h2" style={{ margin: 0 }}>Two events, one system</h2>
          </Step>
        </Abs>
        <Step anim="left" delay={0.2} style={{ position: "absolute", left: 120, top: 380, width: 800 }}>
          <div style={{ background: "var(--blue)", padding: "50px 54px", height: 520 }}>
            <div style={{ width: 380 }}><Pic src="logo-cko.svg" alt="CKO mark" /></div>
            <h3 className="cko-wide cko-h4" style={{ margin: "40px 0 14px" }}>Company kick-off</h3>
            <p className="cko-small" style={{ margin: 0 }}>Everyone at Lucid. A look back at the year and a rally for the next one.</p>
          </div>
        </Step>
        <Step n={1} anim="right" style={{ position: "absolute", left: 1000, top: 380, width: 800 }}>
          <div style={{ background: "var(--pink)", padding: "50px 54px", height: 520 }}>
            <div style={{ width: 420 }}><Pic src="logo-rev.svg" alt="RevX mark" /></div>
            <h3 className="cko-wide cko-h4" style={{ margin: "40px 0 14px" }}>Revenue kick-off</h3>
            <p className="cko-small" style={{ margin: 0 }}>
              The sales and customer teams. Awards, playbooks and targets. <Todo>confirm</Todo>
            </p>
          </div>
        </Step>
        <Step n={2} anim="pop" style={{ position: "absolute", left: 870, top: 560 }}>
          <div className="cko-wide" style={{ fontSize: 120, color: "var(--ink)", background: "#fff", borderRadius: 999, width: 180, height: 180, display: "grid", placeItems: "center", boxShadow: "0 20px 50px rgb(0 0 0 / .2)" }}>+</div>
        </Step>
      </>
    ),
  },
  {
    id: "objectives",
    section: "The ask",
    title: "What leadership wanted to feel",
    theme: "cream",
    steps: 4,
    minutes: 2,
    notes: (
      <>
        <p>These four objectives came first, before any visuals. Every concept in the pitch had to answer all four.</p>
        <p>The one to linger on is “building on the past”. It ends up deciding the winner.</p>
        <Todo>who set these objectives: leadership, events team, you?</Todo>
      </>
    ),
    content: (
      <>
        <Abs x={120} y={170} w={1700}>
          <Step anim="up">
            <span className="cko-kicker">The objectives</span>
          </Step>
          <Step anim="up" delay={0.1}>
            <h2 className="cko-wide cko-h2" style={{ margin: "20px 0 0" }}>What it had to say</h2>
          </Step>
        </Abs>
        <div style={{ position: "absolute", left: 120, top: 470, right: 120, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 30 }}>
          {[
            ["Ability to execute and drive success", "var(--blue)"],
            ["Optimism grounded in reality", "var(--orange)"],
            ["Progress and momentum", "var(--green)"],
            ["Building on the past", "var(--pink)"],
          ].map(([t, c], i) => (
            <Step key={t} n={i + 1} anim="rise">
              <div style={{ background: c, height: 420, padding: 36, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <span className="cko-wide" style={{ fontSize: 80 }}>0{i + 1}</span>
                <span className="cko-wide cko-h4" style={{ fontSize: 40, lineHeight: 1.02 }}>{t}</span>
              </div>
            </Step>
          ))}
        </div>
      </>
    ),
  },
  {
    id: "constraints",
    section: "The ask",
    title: "Who it had to work for",
    theme: "white",
    steps: 2,
    minutes: 1.5,
    notes: (
      <>
        <p>The constraint that shaped everything: a kick-off audience has seen a lot of kick-offs. It has to work in a room, on a stream, and in a slide someone in sales makes without me.</p>
      </>
    ),
    content: (
      <>
        <Abs x={120} y={170} w={1700}>
          <Step anim="up">
            <h2 className="cko-wide cko-h2" style={{ margin: 0 }}>The identity had to</h2>
          </Step>
        </Abs>
        {[
          ["Align", "global teams around one message, in person and on screen."],
          ["Energize", "people who’ve sat through a lot of all-hands."],
          ["Scale", "to dozens of teams making their own slides and signage."],
        ].map(([h, t], i) => (
          <Step key={h} n={i === 0 ? 0 : i} anim="up" delay={i === 0 ? 0.2 : 0} style={{ position: "absolute", left: 120 + i * 570, top: 420, width: 520 }}>
            <div style={{ borderTop: "6px solid var(--ink)", paddingTop: 30 }}>
              <h3 className="cko-wide cko-h3" style={{ margin: "0 0 20px" }}>{h}</h3>
              <p className="cko-body" style={{ margin: 0 }}>{t}</p>
            </div>
          </Step>
        ))}
        <Step n={2} anim="fade" style={{ position: "absolute", left: 120, bottom: 120 }}>
          <p className="cko-quote" style={{ margin: 0, maxWidth: 1500 }}>
            Corporate events tend to look like corporate events. I wanted this one to look like something people would put on their laptop.
          </p>
        </Step>
      </>
    ),
  },

  /* ---------------- 02 Four themes ---------------- */
  divider({
    id: "d2",
    num: "02",
    title: "Four themes",
    sub: "I pitched four directions to the C-suite. Three didn’t make it.",
    theme: "orange",
    mark: "none",
    minutes: 0.5,
  }),
  {
    id: "four",
    section: "Four themes",
    title: "The pitch: four directions",
    theme: "charcoal",
    steps: 1,
    minutes: 1.5,
    notes: (
      <>
        <p>Each concept was a full package: a name, a CKO line, two RevX lines, a moodboard and a design note. I wanted leadership choosing between feelings, not fonts.</p>
        <Todo>how long did you have to build the pitch, and who was in the room?</Todo>
      </>
    ),
    content: (
      <>
        <Abs x={120} y={160} w={1700}>
          <Step anim="up">
            <h2 className="cko-wide cko-h2" style={{ margin: 0, color: "#fff" }}>Four directions</h2>
          </Step>
        </Abs>
        <Stagger
          anim="rise"
          gap={0.12}
          items={[
            ["concept-1-foundation.webp", "Building on a strong foundation", "Blue and white, clean grids"],
            ["concept-2-growth.webp", "Cultivating growth", "Technical drawings meet organic"],
            ["concept-3-looking-back.webp", "Looking back, moving forward", "Illustrative, colorful, weird"],
            ["concept-4-ground-running.webp", "Hitting the ground running", "Black and white, photo-led"],
          ].map(([src, t, d], i) => ({
            key: src,
            style: { position: "absolute", left: 120 + i * 430, top: 340, width: 400 },
            node: (
              <div>
                <div className="cko-frame" style={{ height: 420 }}>
                  <Pic src={src} alt={`Moodboard for ${t}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div className="cko-kicker" style={{ color: "var(--orange-light)", margin: "26px 0 12px" }}>Concept 0{i + 1}</div>
                <div className="cko-small" style={{ color: "#fff", fontWeight: 700, lineHeight: 1.2 }}>{t}</div>
                <div className="cko-caption" style={{ marginTop: 8 }}>{d}</div>
              </div>
            ),
          }))}
        />
        <Step n={1} anim="fade" style={{ position: "absolute", left: 120, bottom: 70 }}>
          <span className="cko-small" style={{ color: "#fff" }}>Every concept answered the same four objectives. Let’s walk through why three lost.</span>
        </Step>
      </>
    ),
  },
  concept({
    id: "c1",
    num: 1,
    name: "Building on a strong foundation",
    taglines: ["Keep building", "Building up"],
    revx: ["Raise the roof", "Architecting success"],
    note: "Blue and white with clean grids. A focus on unique data visualization, and a lot of white space to show room for expansion.",
    story: "Lucid was built from the ground up to fill a gap in visual collaboration. With a new category, airfocus, and AI tools, this is our year to keep building.",
    image: "concept-1-foundation.webp",
    imageAlt: "Moodboard of blueprints, architectural photos, grids and blue data visualizations.",
    verdict: "cut",
    theme: "white",
  }),
  concept({
    id: "c2",
    num: 2,
    name: "Cultivating growth",
    taglines: ["Built to grow", "Growing together"],
    revx: ["Seeding success", "Groundwork to growth"],
    note: "Technical drawings mixed with organic elements. Earth tones and topographic lines to show growth.",
    story: "In 2010 Lucid planted the seed for visual collaboration. With work acceleration and AI, there’s more room to grow in the year ahead.",
    image: "concept-2-growth.webp",
    imageAlt: "Moodboard of topographic maps, plant drawings, greenery and technical line art.",
    verdict: "cut",
    theme: "cream",
  }),
  concept({
    id: "c4",
    num: 4,
    name: "Hitting the ground running",
    taglines: ["Go one more", "The Lucid mile"],
    revx: ["Accelerating growth", "Next horizon"],
    note: "Black and white, simple and clean. Photography and video first, meant to feel classy and elegant.",
    story: "Every year we line up at CKO for another winning lap. At the FY27 starting line, we choose growth and keep accelerating.",
    image: "concept-4-ground-running.webp",
    imageAlt: "Moodboard of black and white sports photography, serif type and elegant editorial layouts.",
    verdict: "cut",
    theme: "white",
  }),
  concept({
    id: "c3",
    num: 3,
    name: "Looking back, moving forward",
    taglines: ["Big picture", "Strong past, strong future"],
    revx: ["Blueprint for success", "Proven playbook"],
    note: "Highly illustrative, colorful and animated. Let’s get weird and quirky with it.",
    story: "The earliest collaborators shared ideas on cave walls, clay tablets and paper. Today they use an infinite canvas in Lucid. Our wins this year were built on 15 years of wins before it.",
    image: "concept-3-looking-back.webp",
    imageAlt: "Moodboard of bright, quirky illustration: patterned characters, maps, collage and bold color.",
    verdict: "picked",
    why: "The C-suite loved its energy. They wanted to put our past successes front and center, and use them to show our momentum.",
    theme: "lightblue",
  }),
  {
    id: "why3",
    section: "Four themes",
    title: "Why “Strong past, strong future” fit",
    theme: "blue",
    grid: true,
    steps: 2,
    minutes: 1.5,
    notes: (
      <>
        <p>The C-suite loved the energy of this one. They wanted to focus on our past successes and use them to show momentum.</p>
        <p>That lines up with the objectives: “building on the past” and “progress and momentum” in one sentence.</p>
      </>
    ),
    content: (
      <>
        <Abs x={120} y={170} w={1100}>
          <Step anim="up">
            <h2 className="cko-wide cko-h2" style={{ margin: 0 }}>One line, both directions</h2>
          </Step>
          <Step n={1} anim="up">
            <p className="cko-body" style={{ margin: "40px 0 0" }}>
              The C-suite loved the energy. They wanted to put 15 years of wins front and center, and use them to show our momentum going into FY27.
            </p>
          </Step>
          <Step n={2} anim="up" style={{ marginTop: 40, display: "flex", gap: 14, flexWrap: "wrap" }}>
            <span className="cko-chip" style={{ background: "var(--pink)", borderColor: "var(--ink)" }}>Building on the past</span>
            <span className="cko-chip" style={{ background: "var(--green)", borderColor: "var(--ink)" }}>Progress and momentum</span>
          </Step>
        </Abs>
        <Step anim="pop" delay={0.3} style={{ position: "absolute", right: 120, top: 210, width: 560 }}>
          <div className="cko-float-slow">
            <Pic src="logo-lockup.svg" alt="Strong past, CKO, strong future lockup" />
          </div>
        </Step>
      </>
    ),
  },

  /* ---------------- 03 Finding the look ---------------- */
  divider({
    id: "d3",
    num: "03",
    title: "Finding the look",
    sub: "From a written direction to a mark people would want to wear.",
    theme: "pink",
    mark: "rev",
  }),
  {
    id: "written",
    section: "Finding the look",
    title: "Writing the direction first",
    theme: "white",
    steps: 1,
    minutes: 1.5,
    notes: (
      <>
        <p>Before I drew anything, I wrote the direction down. This is the paragraph from my working file, unedited.</p>
        <p>Note the line was still “stronger future” here. It changed later.</p>
      </>
    ),
    content: (
      <>
        <Abs x={120} y={170} w={600}>
          <Step anim="up">
            <span className="cko-kicker">From my working file</span>
          </Step>
          <Step anim="up" delay={0.1}>
            <h2 className="cko-wide cko-h3" style={{ margin: "20px 0 0" }}>Words before pictures</h2>
          </Step>
        </Abs>
        <Abs x={800} y={170} w={1000}>
          <p className="cko-small" style={{ margin: 0, fontFamily: "ui-monospace, Menlo, monospace", fontSize: 25, lineHeight: 1.55 }}>
            <Typed text="The overall concept for CKO and REVx for FY27 will be “Strong past, stronger future”. This is intended to be a high energy reflection on those that have built Lucid, as well as an enthusiastic look at the future of Lucid. Vibrant colors and bubbly accents mixed with bold Graphik wide typography ties in the fun and bold concept. Colors will be rather broad, with variations of orange, pink, blue, white, and black. Illustration will also have a tie of bubbly with bold and straightforward." />
          </p>
        </Abs>
        <Step n={1} anim="pop" style={{ position: "absolute", left: 130, top: 440, width: 420 }}>
          <div className="cko-shadow" style={{ rotate: "-3deg", height: 560, overflow: "hidden" }}>
            <Pic src="rough-direction-board.webp" alt="The rough direction board: early poster, palette strip and illustration references." style={{ width: "100%" }} />
          </div>
        </Step>
      </>
    ),
  },
  {
    id: "stickies",
    section: "Finding the look",
    title: "Notes from the exploration board",
    theme: "cream",
    steps: 3,
    minutes: 2,
    notes: (
      <>
        <p>These are the sticky notes I left myself while collecting references. They’re the thinking that the final system grew out of: one color per element, building blocks from our own product, a grid and framing.</p>
        <Todo>anything from the Lucidspark brainstorm board to add here?</Todo>
      </>
    ),
    content: (
      <>
        <Abs x={120} y={170} w={1700}>
          <Step anim="up">
            <h2 className="cko-wide cko-h2" style={{ margin: 0 }}>Thinking out loud</h2>
          </Step>
        </Abs>
        {[
          ["there is something nice about the one color approach, feels like an extension of the brand but in a more colorful and bold way. Each element being one color is interesting.", "#fff38a", -4, 120, 400],
          ["building blocks / design visual language. What are the little elements that make up our products that can be isolated and treated with color?", "var(--pink-light)", 3, 540, 440],
          ["this feels like something: grid, color, framing, etc.", "var(--lightblue)", -2, 960, 390],
          ["timeline and picture wall type thing, fits a couple of the theme aspects", "var(--green-light)", 4, 1380, 430],
        ].map(([t, c, r, x, y], i) => (
          <Step key={i} n={i === 0 ? 0 : i} anim="drop" delay={i === 0 ? 0.2 : 0} style={{ position: "absolute", left: x as number, top: y as number }}>
            <div className="cko-sticky" style={{ background: c as string, rotate: `${r}deg` }}>{t as string}</div>
          </Step>
        ))}
      </>
    ),
  },
  {
    id: "logo-round1",
    section: "Finding the look",
    title: "Logo round one: cut",
    theme: "charcoal",
    steps: 3,
    minutes: 2,
    notes: (
      <>
        <p>My first logo explorations were “CKO ’26” as frosted glass type, plus straight serif and wide sans lockups for CKO and RevX together.</p>
        <p>Why I moved on: <Todo>reason, e.g. felt like a tech conference, not ours, too cold for “weird and quirky”</Todo></p>
      </>
    ),
    content: (
      <>
        <Abs x={120} y={160} w={1700}>
          <Step anim="up">
            <h2 className="cko-wide cko-h2" style={{ margin: 0, color: "#fff" }}>Round one</h2>
          </Step>
        </Abs>
        <Step anim="zoom" delay={0.2} style={{ position: "absolute", left: 120, top: 330, width: 1000 }}>
          <div className="cko-frame"><Pic src="early-glass-cko26.webp" alt="Early logo: CKO ’26 in frosted glass type on a dark blue gradient." style={{ width: "100%" }} /></div>
        </Step>
        <Step n={1} anim="right" style={{ position: "absolute", left: 1180, top: 330, width: 620 }}>
          <div className="cko-frame"><Pic src="early-type-lockups.webp" alt="Early lockups: CKO ’26 and REVx ’26 in serif italic and wide sans." style={{ width: "100%" }} /></div>
        </Step>
        <Step n={1} anim="right" delay={0.15} style={{ position: "absolute", left: 1180, top: 700, width: 620 }}>
          <div className="cko-frame"><Pic src="early-glass-lockups.webp" alt="Early lockups: stacked glass CKO ’26 and REVx." style={{ width: "100%" }} /></div>
        </Step>
        <Stamp n={2} kind="cut" style={{ left: 760, top: 760 }}>Cut</Stamp>
        <Step n={3} anim="up" style={{ position: "absolute", left: 120, top: 920, width: 1000 }}>
          <div className="cko-why" style={{ color: "#fff" }}>
            <Todo>why the glass and type-only marks didn’t work</Todo>
          </div>
        </Step>
      </>
    ),
  },
  {
    id: "poster-round1",
    section: "Finding the look",
    title: "The first poster",
    theme: "white",
    steps: 2,
    minutes: 1.5,
    notes: (
      <>
        <p>The first poster had the energy (scribbles, stars, the Lucid cursor) but the type was doing all the work and there was no mark. It also still said “stronger future”.</p>
        <Todo>why “stronger” became “strong”</Todo>
      </>
    ),
    content: (
      <>
        <Step anim="tilt" style={{ position: "absolute", left: 140, top: 150, width: 560 }}>
          <div className="cko-shadow" style={{ rotate: "-3deg" }}>
            <Pic src="early-poster.webp" alt="First poster: Strong past stronger future in blue type on cream with scribbles and a cursor." style={{ width: "100%" }} />
          </div>
        </Step>
        <Abs x={860} y={190} w={940}>
          <Step anim="up" delay={0.2}>
            <h2 className="cko-wide cko-h2" style={{ margin: 0 }}>Right energy, no hero</h2>
          </Step>
          <Step n={1} anim="up">
            <p className="cko-body" style={{ margin: "40px 0 0" }}>
              Scribbles, stars and our own cursor gave it life. But the words carried everything, and nothing on it was ownable.
            </p>
          </Step>
          <Step n={2} anim="up" style={{ marginTop: 50 }}>
            <div className="cko-wide" style={{ fontSize: 76, lineHeight: 1 }}>
              Strong past
              <br />
              <span style={{ position: "relative" }}>
                strong<span style={{ textDecoration: "line-through", textDecorationThickness: 10, textDecorationColor: "#d93a1e" }}>er</span>
              </span>{" "}
              future
            </div>
          </Step>
          <Step n={2} anim="fade" delay={0.3} style={{ marginTop: 26 }}>
            <Todo>why the line changed</Todo>
          </Step>
        </Abs>
      </>
    ),
  },
  {
    id: "bubble",
    section: "Finding the look",
    title: "The mark: bubble letters",
    theme: "lightblue",
    grid: true,
    steps: 2,
    minutes: 2.5,
    notes: (
      <>
        <p>The answer was bubble letters. Three letters squished together like they’re all trying to fit in the same photo. Loud, a little goofy, and impossible to read as just another all-hands.</p>
        <p>It also nods to the past: graffiti and sticker culture, hand-made, human. And it builds RevX out of the same alphabet.</p>
        <Todo>did you draw these by hand first? any sketches to show?</Todo>
      </>
    ),
    content: (
      <>
        <Abs x={120} y={160} w={1700}>
          <Step anim="up">
            <h2 className="cko-wide cko-h2" style={{ margin: 0 }}>Round two: bubble letters</h2>
          </Step>
        </Abs>
        <Step anim="pop" delay={0.25} style={{ position: "absolute", left: 140, top: 380, width: 780 }}>
          <div className="cko-float"><Pic src="logo-cko.svg" alt="CKO bubble letter mark" /></div>
        </Step>
        <Step n={1} anim="pop" style={{ position: "absolute", left: 1000, top: 400, width: 800 }}>
          <div className="cko-float-slow"><Pic src="logo-rev.svg" alt="REV: bubble letter mark for RevX" /></div>
        </Step>
        <Step n={2} anim="up" style={{ position: "absolute", left: 120, bottom: 90, width: 1680 }}>
          <p className="cko-quote" style={{ margin: 0 }}>
            Loud, a little goofy, and impossible to mistake for another all-hands. And one alphabet makes both events.
          </p>
        </Step>
      </>
    ),
  },
  {
    id: "lockups",
    section: "Finding the look",
    title: "The logo system",
    theme: "white",
    steps: 2,
    minutes: 1.5,
    notes: <p>Three levels: the primary mark, the full lockup with the rally cry, and a small tertiary mark in a circle for avatars, stickers and corners of slides.</p>,
    content: (
      <>
        <Abs x={120} y={160} w={1700}>
          <Step anim="up">
            <h2 className="cko-wide cko-h2" style={{ margin: 0 }}>One mark, three sizes</h2>
          </Step>
        </Abs>
        <Step anim="up" delay={0.2} style={{ position: "absolute", left: 120, top: 380, width: 560, textAlign: "center" }}>
          <div style={{ height: 420, display: "grid", placeItems: "center", background: "#f3f4f6" }}>
            <div style={{ width: 440 }}><Pic src="logo-cko.svg" alt="Primary CKO mark" /></div>
          </div>
          <div className="cko-kicker" style={{ marginTop: 22 }}>Primary</div>
        </Step>
        <Step n={1} anim="up" style={{ position: "absolute", left: 680 + 40, top: 380, width: 560, textAlign: "center" }}>
          <div style={{ height: 420, display: "grid", placeItems: "center", background: "#f3f4f6" }}>
            <div style={{ width: 340 }}><Pic src="logo-lockup.svg" alt="Full lockup with Strong past, strong future" /></div>
          </div>
          <div className="cko-kicker" style={{ marginTop: 22 }}>Full lockup</div>
        </Step>
        <Step n={2} anim="up" style={{ position: "absolute", left: 1320, top: 380, width: 480, textAlign: "center" }}>
          <div style={{ height: 420, display: "grid", placeItems: "center", background: "#f3f4f6" }}>
            <div style={{ width: 300, height: 300, borderRadius: 999, background: "var(--blue)", display: "grid", placeItems: "center" }}>
              <div style={{ width: 230 }}><Pic src="logo-cko.svg" alt="Tertiary CKO mark in a circle" /></div>
            </div>
          </div>
          <div className="cko-kicker" style={{ marginTop: 22 }}>Tertiary</div>
        </Step>
      </>
    ),
  },
  {
    id: "color",
    section: "Finding the look",
    title: "Color",
    theme: "white",
    steps: 1,
    minutes: 1.5,
    notes: (
      <>
        <p>A broad palette on purpose: orange, cream, blue, charcoal, pink and green, each with a light tint. The rule from my sticky note held: every element gets one color.</p>
        <p>Blue keeps it Lucid. The rest give it range.</p>
      </>
    ),
    content: (
      <>
        <Abs x={120} y={160} w={600}>
          <Step anim="up">
            <h2 className="cko-wide cko-h2" style={{ margin: 0 }}>Color</h2>
          </Step>
          <Step n={1} anim="up">
            <p className="cko-body" style={{ margin: "40px 0 0" }}>Broad on purpose. One color per element, never a gradient.</p>
          </Step>
        </Abs>
        <div className="cko-bars" style={{ position: "absolute", left: 800, top: 160, width: 1000 }}>
          {[
            ["Orange", "var(--orange)", "var(--orange-light)", "#1b1e23"],
            ["Cream", "#fff6e3", "#fffaf0", "#1b1e23"],
            ["Blue", "var(--blue-deep)", "var(--lightblue)", "#fff"],
            ["Charcoal", "var(--charcoal)", "#c9ccd2", "#fff"],
            ["Pink", "var(--pink)", "var(--pink-light)", "#1b1e23"],
            ["Green", "var(--green)", "var(--green-light)", "#1b1e23"],
          ].map(([name, c, light, fg], i) => (
            <Step key={name} anim="wipe" delay={0.1 + i * 0.12}>
              <div style={{ background: `linear-gradient(to right, ${c} 82%, ${light} 82%)`, color: fg, border: name === "Cream" ? "2px solid #eee4cf" : undefined }}>
                <span>{name}</span>
              </div>
            </Step>
          ))}
        </div>
      </>
    ),
  },
  {
    id: "type",
    section: "Finding the look",
    title: "Type",
    theme: "charcoal",
    steps: 1,
    minutes: 1,
    notes: <p>Graphik Wide Black for headlines, Graphik Regular for everything else. The wide black type is the “strong” in the rally cry. It holds the bubble letters down so the whole thing reads as confident first and playful second.</p>,
    content: (
      <>
        <Step anim="left" style={{ position: "absolute", left: 120, top: 220 }}>
          <div className="cko-wide" style={{ fontSize: 210, color: "#fff" }}>Graphik<br />wide black</div>
        </Step>
        <Step n={1} anim="left" style={{ position: "absolute", left: 124, top: 720 }}>
          <div style={{ fontSize: 120, fontWeight: 400, color: "#fff", letterSpacing: "-0.02em" }}>Graphik regular</div>
        </Step>
        <Step n={1} anim="fade" delay={0.3} style={{ position: "absolute", left: 124, bottom: 80 }}>
          <span className="cko-caption">Shown here in Archivo Expanded as a web stand-in.</span>
        </Step>
      </>
    ),
  },

  /* ---------------- 04 Illustration ---------------- */
  divider({
    id: "d4",
    num: "04",
    title: "Illustration",
    sub: "The part of the system that changed the most, and what I cut along the way.",
    theme: "green",
    mark: "none",
  }),
  {
    id: "illus-refs",
    section: "Illustration",
    title: "Where illustration started",
    theme: "white",
    steps: 1,
    minutes: 1.5,
    notes: (
      <>
        <p>The pitch promised “highly illustrative, colorful and animated”, so illustration was the big open question. My notes on the references: hands could show a lot of concepts; I liked character illustration; and the scene-style pieces could tell bigger story points or show locations.</p>
      </>
    ),
    content: (
      <>
        <Abs x={120} y={160} w={1700}>
          <Step anim="up">
            <h2 className="cko-wide cko-h2" style={{ margin: 0 }}>Hands, characters, places</h2>
          </Step>
        </Abs>
        <Step anim="zoom" delay={0.2} style={{ position: "absolute", left: 100, top: 330, width: 1140 }}>
          <Pic src="illus-hands-refs.webp" alt="References and first sketches: Take a break computer, cartoon face, character and hand." style={{ width: "100%" }} />
        </Step>
        <Step n={1} anim="right" style={{ position: "absolute", left: 1260, top: 340, width: 540 }}>
          <ul className="cko-small" style={{ margin: 0, paddingLeft: 28, display: "grid", gap: 20 }}>
            <li>“Hands could be cool to show a lot of concepts.”</li>
            <li>“I also like this form of character illustration.”</li>
            <li>“The last two could tell bigger story points, or show locations.”</li>
          </ul>
          <p className="cko-caption" style={{ marginTop: 20 }}>My notes on the reference board.</p>
        </Step>
      </>
    ),
  },
  {
    id: "characters",
    section: "Illustration",
    title: "Characters I explored",
    theme: "cream",
    steps: 2,
    minutes: 2,
    notes: (
      <>
        <p>Three character directions. A mascot with a Lucid cap. Inflatable tube men, because they’re the most kick-off thing that exists and they animate beautifully. And hands.</p>
        <p>My notes while animating: secondary motion is cool (blinking, head nods); comic-style framing could help; organic shapes are kind of a pain.</p>
      </>
    ),
    content: (
      <>
        <Abs x={120} y={160} w={1700}>
          <Step anim="up">
            <h2 className="cko-wide cko-h2" style={{ margin: 0 }}>Three characters</h2>
          </Step>
        </Abs>
        <Step anim="up" delay={0.2} style={{ position: "absolute", left: 120, top: 320, width: 620 }}>
          <div className="cko-frame"><Pic src="illus-character.webp" alt="Mascot character in a Lucid cap, blue shirt and orange pants." style={{ width: "100%" }} /></div>
          <div className="cko-kicker" style={{ marginTop: 18 }}>The mascot</div>
        </Step>
        <Step n={1} anim="up" style={{ position: "absolute", left: 800, top: 320, width: 840 }}>
          <div className="cko-frame"><Pic src="streamyard-countdown.webp" alt="Tube men dancing beside a 10:00 countdown on a light blue CKO stream screen." style={{ width: "100%" }} /></div>
          <div className="cko-kicker" style={{ marginTop: 18 }}>Tube men</div>
        </Step>
        <Step n={2} anim="rise" style={{ position: "absolute", left: 0, right: 0, bottom: 34 }}>
          <div className="cko-marquee">
            <div className="cko-marquee-track">
              {[0, 1].map((k) => (
                <img key={k} src={img("illus-tube-men.webp")} alt={k ? "" : "Animation frames of a blue tube man."} draggable={false} style={{ height: 120, marginRight: 60 }} />
              ))}
            </div>
          </div>
        </Step>
      </>
    ),
  },
  {
    id: "too-wild",
    section: "Illustration",
    title: "Too wild: cut",
    theme: "white",
    steps: 2,
    minutes: 2,
    notes: (
      <>
        <p>This is where I pushed the illustration furthest: faces, hands and the tube men together. In my file this frame is literally labeled “it didn’t work, too wild”.</p>
        <p>Why: <Todo>your reason, e.g. competed with the logo, too hard for other teams to reuse, too much to animate</Todo></p>
        <p>What replaced it: the bubble letters became the illustration. Values, years and words, all in the same alphabet.</p>
      </>
    ),
    content: (
      <>
        <Step anim="tilt" style={{ position: "absolute", left: 120, top: 150, width: 800 }}>
          <div className="cko-frame cko-shadow"><Pic src="illus-too-wild.webp" alt="Illustration exploration: a pink face in a blue cap, an orange hand and three dancing tube men." style={{ width: "100%" }} /></div>
        </Step>
        <Stamp n={1} kind="cut" style={{ left: 560, top: 780 }}>Too wild</Stamp>
        <Abs x={1000} y={200} w={800}>
          <Step anim="up" delay={0.2}>
            <h2 className="cko-wide cko-h2" style={{ margin: 0 }}>“It didn’t work. Too wild.”</h2>
          </Step>
          <Step anim="up" delay={0.35}>
            <p className="cko-caption" style={{ marginTop: 16 }}>The label I gave this frame in my file.</p>
          </Step>
          <Step n={2} anim="up" style={{ marginTop: 50 }}>
            <div className="cko-why">
              <h4 className="cko-kicker">Why it didn’t make the cut</h4>
              <Todo>reason</Todo>
            </div>
          </Step>
        </Abs>
      </>
    ),
  },
  {
    id: "letters-as-illus",
    section: "Illustration",
    title: "The letters became the illustration",
    theme: "lightblue",
    grid: true,
    steps: 1,
    minutes: 2,
    notes: (
      <>
        <p>The fix was to stop adding characters and let the lettering carry personality. The bubble alphabet spells our values (ownership, teamwork, innovation, passion) and any year we want to tell a story about.</p>
        <Todo>confirm these four are Lucid’s values</Todo>
      </>
    ),
    content: (
      <>
        <Abs x={120} y={160} w={1700}>
          <Step anim="up">
            <h2 className="cko-wide cko-h2" style={{ margin: 0 }}>The letters became the art</h2>
          </Step>
        </Abs>
        <Stagger
          anim="pop"
          gap={0.15}
          items={[
            ["sticker-ownership.svg", "Ownership", 130, 380, 520, -6],
            ["sticker-teamwork.svg", "Teamwork", 700, 340, 470, 4],
            ["sticker-innovation.svg", "Innovation", 1220, 380, 560, -3],
            ["sticker-passion.svg", "Passion", 320, 660, 300, 5],
          ].map(([src, alt, x, y, w, r]) => ({
            key: src as string,
            style: { position: "absolute", left: x as number, top: y as number, width: w as number },
            node: <div className="cko-float" style={{ rotate: `${r}deg`, animationDelay: `${(x as number) / 900}s` }}><Pic src={src as string} alt={`${alt} in bubble letters`} /></div>,
          }))}
        />
        <Step n={1} anim="rise" style={{ position: "absolute", left: 760, top: 720, width: 1040 }}>
          <Pic src="video-years.webp" alt="Years 2010, 2017, 2020, 2025 and 2026 in bubble letters." style={{ width: "100%" }} />
        </Step>
      </>
    ),
  },

  /* ---------------- 05 Bringing it to life ---------------- */
  divider({
    id: "d5",
    num: "05",
    title: "Bringing it to life",
    sub: "Slides, streams, a hype video, a room full of people and a lot of stickers.",
    theme: "charcoal",
    minutes: 0.5,
  }),
  {
    id: "templates",
    section: "Bringing it to life",
    title: "Slide templates",
    theme: "white",
    steps: 2,
    minutes: 2,
    notes: (
      <>
        <p>Every presenter at both events used these. Same layouts, two skins: CKO leads with blue, RevX with pink. The grid panels give speakers a place to put content without breaking the look.</p>
      </>
    ),
    content: (
      <>
        <Abs x={120} y={160} w={1700}>
          <Step anim="up">
            <h2 className="cko-wide cko-h2" style={{ margin: 0 }}>Same layouts, two skins</h2>
          </Step>
        </Abs>
        <Step anim="left" delay={0.2} style={{ position: "absolute", left: 120, top: 330, width: 820 }}>
          <Pic src="templates-cko.webp" alt="Twelve CKO slide templates in blue, orange, green and charcoal." style={{ width: "100%" }} />
          <div className="cko-kicker" style={{ marginTop: 16 }}>CKO</div>
        </Step>
        <Step n={1} anim="right" style={{ position: "absolute", left: 980, top: 330, width: 820 }}>
          <Pic src="templates-revx.webp" alt="Twelve RevX slide templates in pink, light blue, green and charcoal." style={{ width: "100%" }} />
          <div className="cko-kicker" style={{ marginTop: 16 }}>RevX</div>
        </Step>
        <Step n={2} anim="fade" style={{ position: "absolute", left: 120, bottom: 60 }}>
          <Todo>how many presenters or decks used them?</Todo>
        </Step>
      </>
    ),
  },
  {
    id: "awards",
    section: "Bringing it to life",
    title: "Awards and photo slides",
    theme: "charcoal",
    steps: 1,
    minutes: 1,
    notes: (
      <>
        <p>A quieter black and white set for awards, thank-yous and raffles, with the scribbles carried over.</p>
        <Todo>what were these used for, and why black and white here?</Todo>
      </>
    ),
    content: (
      <>
        <Abs x={120} y={160} w={1700}>
          <Step anim="up">
            <h2 className="cko-wide cko-h2" style={{ margin: 0, color: "#fff" }}>A quieter gear</h2>
          </Step>
        </Abs>
        <Step anim="zoom" delay={0.2} style={{ position: "absolute", left: 310, top: 320, width: 1300 }}>
          <Pic src="templates-awards-mono.webp" alt="Black and white photo slides with Sales awards, CX awards, Thank you and Raffle prize titles." style={{ width: "100%" }} />
        </Step>
        <Step n={1} anim="fade" style={{ position: "absolute", left: 120, bottom: 50 }}>
          <Todo>context for this set</Todo>
        </Step>
      </>
    ),
  },
  {
    id: "stream",
    section: "Bringing it to life",
    title: "On stream",
    theme: "blue",
    grid: true,
    steps: 1,
    minutes: 1.5,
    notes: (
      <>
        <p>Half the company watched remotely, so the stream graphics mattered as much as the room. Holding screens, lower thirds and vertical versions for both events.</p>
        <Todo>confirm the remote split and what ran on Streamyard</Todo>
      </>
    ),
    content: (
      <>
        <Abs x={120} y={160} w={1700}>
          <Step anim="up">
            <h2 className="cko-wide cko-h2" style={{ margin: 0 }}>On stream</h2>
          </Step>
        </Abs>
        <Step anim="up" delay={0.2} style={{ position: "absolute", left: 120, top: 330, width: 1200 }}>
          <div className="cko-shadow"><Pic src="streamyard-screens.webp" alt="Four stream holding screens: CKO in blue and charcoal, RevX in pink and charcoal." style={{ width: "100%" }} /></div>
        </Step>
        <Step n={1} anim="right" style={{ position: "absolute", left: 1400, top: 300, width: 400 }}>
          <div className="cko-shadow"><Pic src="streamyard-vertical.webp" alt="Vertical versions of the stream screens." style={{ width: "100%" }} /></div>
        </Step>
      </>
    ),
  },
  {
    id: "video",
    section: "Bringing it to life",
    title: "The hype video",
    theme: "charcoal",
    steps: 3,
    minutes: 3,
    notes: (
      <>
        <p>I concepted and art directed the exec hype video. The idea: a storyteller reading Lucid’s history from a book, with years popping up in the bubble alphabet. That’s “strong past” told literally.</p>
        <p>The set (grid wall, purple sofa, warm lamps) was built out of the palette so the graphics sit naturally on top of real footage.</p>
        <Todo>who is the storyteller, who shot it, and can we embed the final video here?</Todo>
      </>
    ),
    content: (
      <>
        <Step anim="zoom" style={{ position: "absolute", inset: 0 }}>
          <Pic src="video-still-wide.webp" alt="The storyteller on a purple sofa in a warm set with a grid wall and plants." style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </Step>
        <Step n={1} anim="fade" style={{ position: "absolute", inset: 0 }}>
          <Pic src="video-year-2008.webp" alt="Video frame: the storyteller reading a book with 2008 in orange bubble letters beside him." style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </Step>
        <Step n={2} anim="fade" style={{ position: "absolute", inset: 0 }}>
          <Pic src="video-title-card.webp" alt="Video frame: Strong past, CKO, strong future over the storyteller on the sofa." style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </Step>
        <Step n={3} anim="up" style={{ position: "absolute", left: 80, bottom: 70, width: 900 }}>
          <div style={{ background: "rgb(20 22 26 / .82)", padding: "28px 34px", color: "#fff" }}>
            <h3 className="cko-wide cko-h4" style={{ margin: "0 0 12px" }}>“Strong past”, told literally</h3>
            <p className="cko-small" style={{ margin: 0 }}>A storyteller reads Lucid’s history while the years pop up in the bubble alphabet.</p>
          </div>
        </Step>
      </>
    ),
  },
  {
    id: "room",
    section: "Bringing it to life",
    title: "In the room",
    theme: "charcoal",
    steps: 1,
    minutes: 1.5,
    notes: (
      <>
        <p>The stage: a giant grid wall with our cursor and arrow, flanked by the CKO lockup and the stream on screen.</p>
        <Todo>where was it, and how many people were there?</Todo>
      </>
    ),
    content: (
      <>
        <Step anim="zoom" style={{ position: "absolute", left: 0, top: 0, width: 1120, height: 1080 }}>
          <Pic src="event-stage-wide.webp" alt="The CKO room: rows of seats, cameras and the stage with the grid wall and CKO screens." style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </Step>
        <Step n={1} anim="right" style={{ position: "absolute", right: 0, top: 0, width: 800, height: 1080 }}>
          <Pic src="event-stage-close.webp" alt="A speaker on stage in front of the grid wall, with the CKO Strong future banner beside him." style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </Step>
      </>
    ),
  },
  {
    id: "swag",
    section: "Bringing it to life",
    title: "Swag",
    theme: "white",
    steps: 2,
    minutes: 2,
    notes: (
      <>
        <p>Swag is what people take home, so it has to be something they want. The sweatshirt went quiet on purpose: black with a small Lucid patch, a good sweatshirt first. The stickers are where the letters got loud again.</p>
      </>
    ),
    content: (
      <>
        <Abs x={120} y={160} w={1700}>
          <Step anim="up">
            <h2 className="cko-wide cko-h2" style={{ margin: 0 }}>Quiet shirt, loud stickers</h2>
          </Step>
        </Abs>
        <Step anim="left" delay={0.2} style={{ position: "absolute", left: 120, top: 330, width: 820 }}>
          <div className="cko-frame cko-shadow"><Pic src="swag-sweatshirts.webp" alt="Black crewneck sweatshirts with a small Lucid patch." style={{ width: "100%" }} /></div>
        </Step>
        <Step n={1} anim="right" style={{ position: "absolute", left: 980, top: 330, width: 820 }}>
          <div className="cko-frame cko-shadow"><Pic src="swag-sticker-wall.webp" alt="A wall of bubble letter stickers in every palette color." style={{ width: "100%" }} /></div>
        </Step>
        <Step n={2} anim="pop" style={{ position: "absolute", left: 1300, top: 790, width: 480 }}>
          <div className="cko-shadow" style={{ rotate: "4deg" }}><Pic src="poster-hallway.webp" alt="A blue CKO poster framed in a sunny office hallway." style={{ width: "100%" }} /></div>
        </Step>
      </>
    ),
  },
  {
    id: "book",
    section: "Bringing it to life",
    title: "The activity book",
    theme: "orange",
    grid: true,
    steps: 1,
    minutes: 2,
    notes: (
      <>
        <p>A 24-page activity book: connect the dots, hidden emoji reactions, current vs future state spot-the-difference, a crossword, word search, sticker pages, a maze and a Mad Libs style storyboard. All of it about Lucid and our products.</p>
        <Todo>who was it for, and how was it handed out?</Todo>
      </>
    ),
    content: (
      <>
        <Abs x={120} y={160} w={820}>
          <Step anim="up">
            <h2 className="cko-wide cko-h2" style={{ margin: 0 }}>A Lucid activity book</h2>
          </Step>
          <Step anim="up" delay={0.15}>
            <p className="cko-body" style={{ margin: "40px 0 0" }}>
              24 pages of puzzles built from our own product: current vs. future state, hidden emoji reactions, a crossword and a maze.
            </p>
          </Step>
          <Step n={1} anim="fade" style={{ marginTop: 30 }}>
            <Todo>who got it and how</Todo>
          </Step>
        </Abs>
        <Step anim="rise" delay={0.25} style={{ position: "absolute", left: 1040, top: 130, width: 600, height: 840 }}>
          <div className="cko-shadow" style={{ width: "100%", height: "100%" }}>
            <Book pages={24} skip={[2]} />
          </div>
        </Step>
      </>
    ),
  },
  {
    id: "toolkit",
    section: "Bringing it to life",
    title: "The toolkit",
    theme: "white",
    steps: 2,
    minutes: 1.5,
    notes: (
      <>
        <p>The least glamorous piece and maybe the most important. Not every team goes through a designer, so I packaged slide frameworks, digital signage and promo graphics for anyone to use.</p>
        <Todo>where did it live, and who used it?</Todo>
      </>
    ),
    content: (
      <>
        <Abs x={120} y={160} w={1700}>
          <Step anim="up">
            <h2 className="cko-wide cko-h2" style={{ margin: 0 }}>Built to be used without me</h2>
          </Step>
        </Abs>
        {[
          ["Slide frameworks", "for every presenter at both events", "var(--blue)"],
          ["Digital signage", "for screens around the offices", "var(--orange)"],
          ["Promo graphics", "for internal channels before the event", "var(--pink)"],
        ].map(([h, t, c], i) => (
          <Step key={h} n={i === 0 ? 0 : i} anim="rise" delay={i === 0 ? 0.2 : 0} style={{ position: "absolute", left: 120 + i * 570, top: 400, width: 530 }}>
            <div style={{ background: c, height: 460, padding: 40, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
              <h3 className="cko-wide cko-h3" style={{ margin: "0 0 18px", fontSize: 44 }}>{h}</h3>
              <p className="cko-small" style={{ margin: 0 }}>{t}</p>
            </div>
          </Step>
        ))}
      </>
    ),
  },

  /* ---------------- 06 Reflection ---------------- */
  divider({
    id: "d6",
    num: "06",
    title: "What I learned",
    theme: "pink",
    mark: "rev",
    minutes: 0.5,
  }),
  {
    id: "results",
    section: "What I learned",
    title: "How it landed",
    theme: "white",
    steps: 1,
    minutes: 2,
    notes: (
      <>
        <p>Only real numbers here. If there aren’t any, use what people did: wore the sweatshirt, stuck the stickers on laptops, reused the toolkit.</p>
      </>
    ),
    content: (
      <>
        <Abs x={120} y={160} w={1700}>
          <Step anim="up">
            <h2 className="cko-wide cko-h2" style={{ margin: 0 }}>How it landed</h2>
          </Step>
        </Abs>
        <Abs x={120} y={380} w={1680}>
          <Step anim="up" delay={0.2}>
            <Todo>attendance, stream viewers, survey scores, swag gone, anything real</Todo>
          </Step>
          <Step n={1} anim="up" style={{ marginTop: 40 }}>
            <Todo>one thing someone said about it</Todo>
          </Step>
        </Abs>
      </>
    ),
  },
  {
    id: "learned",
    section: "What I learned",
    title: "What I’d do differently",
    theme: "cream",
    steps: 2,
    minutes: 2.5,
    notes: (
      <>
        <p>Pick two or three honest lessons. Ideas from the file you could use: cut illustration earlier instead of building three character systems; the one-color-per-element rule was the thing that made the system scale; lock the tagline before the logo.</p>
      </>
    ),
    content: (
      <>
        <Abs x={120} y={160} w={1700}>
          <Step anim="up">
            <h2 className="cko-wide cko-h2" style={{ margin: 0 }}>What I’d keep, what I’d change</h2>
          </Step>
        </Abs>
        <Step n={0} anim="left" delay={0.2} style={{ position: "absolute", left: 120, top: 400, width: 800 }}>
          <div className="cko-why" style={{ borderColor: "var(--green)" }}>
            <h4 className="cko-kicker">Keep</h4>
            <Todo>lesson to keep</Todo>
          </div>
        </Step>
        <Step n={1} anim="right" style={{ position: "absolute", left: 1000, top: 400, width: 800 }}>
          <div className="cko-why" style={{ borderColor: "#d93a1e" }}>
            <h4 className="cko-kicker">Change</h4>
            <Todo>lesson to change</Todo>
          </div>
        </Step>
        <Step n={2} anim="up" style={{ position: "absolute", left: 120, bottom: 120, width: 1680 }}>
          <p className="cko-quote" style={{ margin: 0 }}>
            <Todo>one-line takeaway about how you work</Todo>
          </p>
        </Step>
      </>
    ),
  },
  {
    id: "thanks",
    section: "Thank you",
    title: "Thank you",
    theme: "blue",
    grid: true,
    bare: true,
    steps: 1,
    minutes: 0.5,
    notes: <p>Thank them, then open it up for questions. Press G if someone asks to go back to a slide.</p>,
    content: (
      <>
        <Step anim="up" style={{ position: "absolute", left: 120, top: 200 }}>
          <h2 className="cko-wide" style={{ fontSize: 220, margin: 0 }}>Thank<br />you</h2>
        </Step>
        <Step anim="pop" delay={0.3} style={{ position: "absolute", right: 120, top: 330, width: 560 }}>
          <div className="cko-float"><Pic src="logo-cko.svg" alt="CKO mark" /></div>
        </Step>
        <Step n={1} anim="up" style={{ position: "absolute", left: 124, bottom: 120 }}>
          <span className="cko-tag" style={{ background: "#fff", color: "var(--ink)", fontSize: 26 }}>Questions?</span>
          <span className="cko-small" style={{ marginLeft: 30, fontWeight: 600 }}>Ryker Marble · heyryker.com</span>
        </Step>
      </>
    ),
  },
];

export function CkoDeck() {
  return <Deck slides={SLIDES} />;
}
