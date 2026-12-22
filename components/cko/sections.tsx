"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { R, Site, useOn, type SectionDef } from "./Site";
import { Book, ColorScale, Cycle, src } from "./pieces";
import { Letters, PenDraw } from "./marks";
import { Collage, Crayons, HeadYears, HypeVideo, IMac, Pitch, StickerStorm } from "./mockups";

/* eslint-disable @next/next/no-img-element -- see pieces.tsx */

function Img({ f, alt, className = "", style }: { f: string; alt: string; className?: string; style?: React.CSSProperties }) {
  return <img src={src(f)} alt={alt} className={className} style={style} draggable={false} loading="lazy" />;
}

/** Headline block, centered at the top of a section. */
function Head({ eyebrow, title, lede, at = 0 }: { eyebrow?: string; title: React.ReactNode; lede?: React.ReactNode; at?: number }) {
  return (
    <header className="ck-head">
      {eyebrow && (
        <R at={at} a="up" className="ck-eyebrow">
          {eyebrow}
        </R>
      )}
      <R at={at} a="up" d={0.08} as="h2" className="ck-title">
        {title}
      </R>
      {lede && (
        <R at={at} a="up" d={0.18} as="p" className="ck-lede">
          {lede}
        </R>
      )}
    </header>
  );
}

/** Lines that light up from gray to black, one per beat. */
function Lines({ lines }: { lines: React.ReactNode[] }) {
  return (
    <div className="ck-lines">
      {lines.map((l, i) => (
        <LitLine key={i} at={i}>
          {l}
        </LitLine>
      ))}
    </div>
  );
}
function LitLine({ at, children }: { at: number; children: React.ReactNode }) {
  const on = useOn(at);
  return (
    <p className="ck-line" data-lit={on ? "" : undefined}>
      {children}
    </p>
  );
}

/** “Strong past, stronger future” loses its “er”. */
function Stronger() {
  const cut = useOn(1);
  return (
    <div className="ck-stronger" data-cut={cut ? "" : undefined}>
      <R a="up" as="p" className="ck-display">
        Strong past,
        <br />
        strong<span className="ck-er">er</span> future
      </R>
    </div>
  );
}

/** Full-bleed photo with a caption in the lower left. */
function Bleed({ f, alt, eyebrow, title, children, hideAt }: { f: string; alt: string; eyebrow: string; title: string; children?: React.ReactNode; hideAt?: number }) {
  const hidden = useOn(hideAt ?? 99);
  return (
    <div className="ck-bleed" data-bare={hideAt !== undefined && hidden ? "" : undefined}>
      <R a="blur" className="ck-bleed-img">
        <Img f={f} alt={alt} />
      </R>
      <div className="ck-bleed-cap" data-dark>
        <R a="up" className="ck-eyebrow">
          {eyebrow}
        </R>
        <R a="up" d={0.1} as="h2" className="ck-title">
          {title}
        </R>
        {children}
      </div>
    </div>
  );
}

/** An idea that didn't make it: the pitch on step 0, the reason (and a strike) on step 1. */
function Cut({ f, alt, eyebrow = "Didn’t make it", title, why }: { f: string; alt: string; eyebrow?: string; title: React.ReactNode; why: React.ReactNode }) {
  const struck = useOn(1);
  return (
    <div className="ck-cut" data-struck={struck ? "" : undefined}>
      <div className="ck-cut-text">
        <R a="fade" className="ck-eyebrow">
          {eyebrow}
        </R>
        <R a="up" d={0.1} as="h2" className="ck-title ck-cut-title">
          <span>{title}</span>
        </R>
        <R at={1} a="up" d={0.5} as="p" className="ck-lede ck-cut-why">
          {why}
        </R>
      </div>
      <R a="zoom" d={0.15} className="ck-cut-img">
        <Img f={f} alt={alt} />
      </R>
    </div>
  );
}

function ShirtSection() {
  const zoom = useOn(1);
  return (
    <div className="ck-shirt-sec" data-zoom={zoom ? "" : undefined}>
      <div className="ck-shirt-text">
        <R a="fade" className="ck-eyebrow">
          Swag
        </R>
        <R a="up" d={0.1} as="h2" className="ck-title">
          The sweatshirt.
        </R>
        <R a="up" d={0.25} as="p" className="ck-lede">
          The hit of the event, because it was simple: a woven Lucid tag, sewn on the left chest.
        </R>
      </div>
      <R a="zoom" d={0.2} className="ck-shirt-stage">
        <Img f="shirt-front.webp" alt="Black Lucid crewneck sweatshirt with a woven tag on the left chest" className="ck-shirt-full" />
      </R>
      <div className="ck-shirt-zoom">
        <Img f="shirt-closeup.webp" alt="Close-up of the woven Lucid tag on the sweatshirt's left chest" />
      </div>
    </div>
  );
}

// The exec brainstorm board, "We want employees to feel...". Recreated as
// type from Ryker's screenshot, with the authors' names left off.
const FEEL: { t: string; c: string; key?: boolean }[] = [
  { t: "Clarity on what we are trying to accomplish and their part in it", c: "red" },
  { t: "Confident understanding of the company’s focus areas and strategy", c: "lav" },
  { t: "Confident in the future", c: "ind" },
  { t: "Optimism, but grounded in reality", c: "yel" },
  { t: "Inspired, excited and energized about the market opportunity", c: "ind" },
  { t: "Inspired by Lucid’s trajectory and market opportunity", c: "lav" },
  { t: "Energized by Lucid’s momentum, market leadership and bold growth trajectory", c: "ind" },
  { t: "Connected to one another", c: "lav" },
  { t: "Proud of the progress and wins across the team", c: "lav" },
  { t: "I think this year it will be important for it to feel like we are building on the past year, not shifting to something new", c: "yel", key: true },
  { t: "Urgency and ownership. This is our business.", c: "pur" },
  { t: "Progress, momentum, optimism", c: "red" },
  { t: "Ability and responsibility to go execute and drive success", c: "red" },
];
const TILT = [-2, 1.5, -1, 2, -1.5, 1, -2.5, 1.5, -1, 0, 2, -1.5, 1];

function FeelBoard() {
  const lit = useOn(1);
  return (
    <div className="ck-center">
      <R a="up" className="ck-eyebrow">
        Where it started
      </R>
      <R a="up" d={0.08} as="h2" className="ck-title">
        We want employees to feel…
      </R>
      <div className="ck-feel" data-lit={lit ? "" : undefined}>
        {FEEL.map((n, i) => (
          <R key={i} a="pop" d={0.35 + i * 0.12} className={`ck-sticky-wrap${n.key ? " ck-sticky-key" : ""}`}>
            <div className={`ck-sticky ck-sticky-${n.c}`} style={{ rotate: `${TILT[i]}deg` }}>
              {n.t}
            </div>
          </R>
        ))}
      </div>
    </div>
  );
}

// Past kick-off themes, from Ryker's board screenshot (RevX lockups left out).
const THEMES: { y: string; t: string; bg: string }[] = [
  { y: "2019", t: "Stronger together", bg: "#ffffff" },
  { y: "2022", t: "Go all in", bg: "#ffffff" },
  { y: "2023", t: "Our time", bg: "#2b2c30" },
  { y: "2024", t: "We are Lucid", bg: "#2b2c30" },
  { y: "2025", t: "Further faster", bg: "#2b2c30" },
];

function PastThemes() {
  const shown = useOn(1);
  return (
    <div className="ck-center">
      <R a="up" className="ck-eyebrow">
        Past kick-offs
      </R>
      <R a="up" d={0.08} as="h2" className="ck-title">
        Every year gets a theme.
      </R>
      <div className="ck-themes">
        {THEMES.map((th, i) => (
          <R key={th.y} a="up" d={0.3 + i * 0.18} className="ck-theme">
            <div className="ck-theme-year">{th.y}</div>
            <div className="ck-theme-card" style={{ background: th.bg }} data-bleed={th.bg !== "#ffffff" ? "" : undefined}>
              <Img f={`theme-${th.y}.webp`} alt={`${th.y} kick-off theme: ${th.t}`} />
            </div>
          </R>
        ))}
        <R a="up" d={0.3 + THEMES.length * 0.18} className="ck-theme">
          <div className="ck-theme-year">2026</div>
          <div className="ck-theme-card ck-theme-next" data-shown={shown ? "" : undefined}>
            <span className="ck-theme-q" aria-hidden={shown}>?</span>
            <Letters logo="lockup" alt="CKO lockup: Strong past, strong future" className="ck-theme-cko" at={1} d={0.1} gap={0.1} />
          </div>
        </R>
      </div>
    </div>
  );
}

// How much the drawn letters shrink as they settle into the mark (matches .ck-pen[data-bare]).
const SCALE = 0.74;

// Pairs for the mark's color pickers: fill, then outline.
const MARK_COLORS: { name: string; f: string; s: string }[] = [
  { name: "White", f: "#ffffff", s: "#282c33" },
  { name: "Blue", f: "#2888fa", s: "#b5d6ff" },
  { name: "Pink", f: "#ff80df", s: "#fec1ef" },
  { name: "Orange", f: "#fc9432", s: "#ffca73" },
  { name: "Green", f: "#54c45e", s: "#8ee895" },
  { name: "Charcoal", f: "#282c33", s: "#ffffff" },
];

/** The pen-tool reference, then the drawn letters lift off the canvas and settle as the white mark. */
function PenSection() {
  const bare = useOn(1);
  const [pick, setPick] = useState(0);
  const c = MARK_COLORS[pick];
  const root = useRef<HTMLDivElement>(null);
  // Once the heading fades, center the mark, caption and swatches as one group
  // in the slide. Measured, because the heading above sets where the canvas sits.
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const place = () => {
      const pen = el.querySelector<HTMLElement>(".ck-pen");
      const art = el.querySelector<SVGElement>(".ck-pen-art");
      const foot = el.querySelector<HTMLElement>(".ck-pensec-foot");
      const sec = el.closest("section");
      if (!pen || !art || !foot || !sec) return;
      const s = sec.getBoundingClientRect();
      const box = el.getBoundingClientRect();
      // layout positions, unaffected by the transform on .ck-pen
      let top = 0;
      for (let n: HTMLElement | null = pen; n && n !== el; n = n.offsetParent as HTMLElement | null) top += n.offsetTop;
      const penMid = box.top - s.top + top + pen.offsetHeight / 2;
      const logoH = pen.offsetHeight * 0.84 * SCALE;
      const gap = s.height * 0.035;
      const group = logoH + gap + foot.offsetHeight;
      const groupTop = (s.height - group) / 2;
      el.style.setProperty("--pen-dy", `${groupTop + logoH / 2 - penMid}px`);
      el.style.setProperty("--foot-top", `${groupTop + logoH + gap - (box.top - s.top)}px`);
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, []);
  return (
    <div ref={root} className="ck-pensec" data-bare={bare ? "" : undefined}>
      <div className="ck-pensec-head">
        <Head eyebrow="Inspiration" title="And our own pen tool." lede="Drawn like a marker on a Lucid canvas, so it feels made by hand." />
      </div>
      <R a="up" d={0.2} className="ck-pen-stage">
        <PenDraw d={0.9} bare={bare} fill={bare ? c.f : undefined} line={bare ? c.s : undefined} />
      </R>
      <div className="ck-pensec-foot" data-noadvance="">
        <p className="ck-lede">Bubble letters, full of air. Bold enough for a stage, friendly enough for a sticker.</p>
        <div className="ck-picks" role="group" aria-label="Logo color">
          {MARK_COLORS.map((m, i) => (
            <button
              key={m.name}
              type="button"
              className="ck-pick"
              aria-label={m.name}
              aria-pressed={pick === i}
              tabIndex={bare ? 0 : -1}
              style={{ background: m.f, boxShadow: `inset 0 0 0 4px ${m.s}` }}
              onClick={() => setPick(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const SCREENS = ["screen-blue.webp", "screen-charcoal.webp", ...Array.from({ length: 12 }, (_, i) => `slide-${String(i + 1).padStart(2, "0")}.webp`)];

const sections: SectionDef[] = [
  {
    id: "hello",
    label: "CKO FY27",
    minutes: 1.5,
    notes: (
      <>
        <p>Hi, I’m Ryker. Today I’m going deep on one project: Lucid’s FY27 company kick-off identity.</p>
        <p>Down arrow moves to the next beat. N opens these notes.</p>
      </>
    ),
    content: (
      <div className="ck-hero">
        <R a="fade" className="ck-eyebrow">
          Lucid company kick-off · FY27
        </R>
        <Letters alt="CKO in bubble letters" className="ck-hero-logo" d={0.25} />
        <R a="up" d={1.25} as="h1" className="ck-display ck-hero-line">
          Strong past, strong future.
        </R>
        <R a="fade" d={1.6} as="p" className="ck-hero-by">
          Ryker Marble · Senior Brand Designer
        </R>
      </div>
    ),
  },
  {
    id: "role",
    label: "My part",
    steps: 3,
    minutes: 2,
    notes: (
      <>
        <p>One line each. This is the map for the rest of the talk.</p>
      </>
    ),
    content: (
      <div className="ck-center">
        <R a="fade" className="ck-eyebrow">
          My part
        </R>
        <Lines
          lines={[
            "Pitched four themes to the C-suite.",
            "Designed the identity.",
            "Art directed the hype video.",
            "Built a toolkit every team could use.",
          ]}
        />
      </div>
    ),
  },
  {
    id: "brief",
    label: "The brief",
    minutes: 2,
    notes: <p>The constraint that shaped everything: it has to work in a room, on a stream, and in a slide someone in sales makes without me.</p>,
    content: (
      <div className="ck-center">
        <R a="fade" className="ck-eyebrow">
          The brief
        </R>
        <div className="ck-three">
          {[
            ["Align", "Global teams around one message, in the room and on screen."],
            ["Energize", "People who’ve sat through a lot of all-hands."],
            ["Scale", "Dozens of teams making their own slides and signage."],
          ].map(([h, t], i) => (
            <R key={h} a="up" d={0.25 + i * 0.45}>
              <h3 className="ck-big-word">{h}</h3>
              <p className="ck-lede">{t}</p>
            </R>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "feel",
    label: "The feeling",
    steps: 1,
    minutes: 2,
    notes: (
      <>
        <p>Before any design, the execs brainstormed on a Lucid board how they wanted employees to feel. Clarity, confidence, momentum, pride, connection.</p>
        <p>Next press pulls out one note: building on the past year, not shifting to something new. It lines up with what the C-suite picked later: past successes front and center, to show momentum.</p>
      </>
    ),
    content: <FeelBoard />,
  },
  {
    id: "themes",
    label: "Past themes",
    steps: 1,
    minutes: 1.5,
    notes: (
      <>
        <p>Every kick-off gets a theme: Stronger together, Go all in, Our time, We are Lucid, Further faster.</p>
        <p>Next press fills in 2026: Strong past, strong future.</p>
      </>
    ),
    content: <PastThemes />,
  },
  {
    id: "pitch",
    label: "The pitch",
    steps: 4,
    minutes: 6,
    notes: (
      <>
        <p>One board per press. Give each one its moment: the idea, the feeling, the tagline.</p>
        <p>Last press: the four side by side, and the one they picked. The C-suite loved the energy of concept 3: put our past successes front and center to show momentum.</p>
      </>
    ),
    content: <Pitch />,
  },
  {
    id: "picked",
    label: "Looking back",
    minutes: 2,
    notes: <p>Their words, nearly: lean into what we’ve already done, and use it to show momentum.</p>,
    content: (
      <div className="ck-split">
        <div className="ck-split-text">
          <R a="fade" className="ck-eyebrow ck-blue">
            Picked
          </R>
          <R a="up" d={0.1} as="h2" className="ck-title">
            Looking back, moving forward.
          </R>
          <R a="up" d={0.25} as="p" className="ck-lede">
            The C-suite loved its energy. They wanted our past successes front and center, as proof of our momentum.
          </R>
        </div>
        <R a="zoom" d={0.1} className="ck-split-img">
          <Img f="concept-3-looking-back.webp" alt="Concept 3 moodboard: bright, quirky illustration, maps and collage" />
        </R>
      </div>
    ),
  },
  {
    id: "glass",
    label: "Round one",
    dark: true,
    steps: 1,
    minutes: 2,
    notes: (
      <>
        <p>The first logo round: glass and chrome type.</p>
      </>
    ),
    content: (
      <Bleed f="early-glass-cko26.webp" alt="Early logo round: CKO '26 in glossy glass type" eyebrow="Round one" title="Glass type.">
        <R at={1} a="up" as="p" className="ck-lede">
          Cut.
        </R>
      </Bleed>
    ),
  },
  {
    id: "sandbox",
    label: "Sandbox",
    steps: 1,
    minutes: 1,
    notes: <p>Another type treatment that never left the sandbox. A soft, chunky serif. It read more like a soap brand than us, so it stayed in the sandbox.</p>,
    content: <Cut f="sandbox-type.svg" alt="CKO in a soft, chunky blue serif" eyebrow="Round one" title="A softer serif." why="Never left the sandbox. Not really our vibe." />,
  },
  {
    id: "line",
    label: "The line",
    steps: 1,
    minutes: 1.5,
    notes: (
      <>
        <p>The written direction said “Strong past, stronger future”. It shipped as “Strong past, strong future”.</p>
      </>
    ),
    content: (
      <div className="ck-center">
        <R a="fade" className="ck-eyebrow">
          The rally cry
        </R>
        <Stronger />
      </div>
    ),
  },
  {
    id: "inspo",
    label: "Inspiration",
    minutes: 1.5,
    notes: <p>The look started with bubble letters and graffiti: loud, hand-made and a little rebellious for a company event.</p>,
    content: (
      <>
        <Head eyebrow="Inspiration" title="Bubble letters and graffiti." />
        <Collage
          className="ck-inspo"
          items={[
            { f: "inspo-bubble-3.webp", alt: "Reference: Off-White in white bubble letters", x: 3, y: 4, w: 26, r: -4 },
            { f: "inspo-bubble-2.webp", alt: "Reference: Salt Lake Design Week bubble lettering on graph paper", x: 25, y: 34, w: 30, r: 3 },
            { f: "inspo-bubble-4.webp", alt: "Reference: Over in yellow bubble letters over a photo", x: 52, y: 0, w: 24, r: 5 },
            { f: "inspo-bubble-5.webp", alt: "Reference: Social Extrovert poster in blue bubble letters", x: 77, y: 8, w: 19, r: -3 },
            { f: "inspo-bubble-1.webp", alt: "Reference: Domo UX colorful bubble letters", x: 58, y: 52, w: 22, r: 2 },
          ]}
        />
      </>
    ),
  },
  {
    id: "pen",
    label: "The pen tool",
    steps: 1,
    minutes: 3,
    notes: (
      <>
        <p>The other reference was in our own product: Lucid’s freehand pen. Drawing the letters with it made the mark feel like a marker drew it, not a type tool.</p>
        <p>Next press lifts the letters off the canvas and they settle as the mark. Bubble letters: loud, friendly and a little weird, which is what concept 3 asked for.</p>
        <p>The swatches under it recolor the mark live, to show it holds up in every CKO color.</p>
      </>
    ),
    content: <PenSection />,
  },
  {
    id: "system",
    label: "Logo system",
    minutes: 2,
    notes: <p>Three levels: the primary mark, the lockup with the rally cry, and a tertiary mark with a hand-drawn circle for small spaces. They play in on their own.</p>,
    content: (
      <>
        <Head eyebrow="Logo system" title="One mark, three ways." />
        <div className="ck-system">
          {(
            [
              ["Primary", <Letters key="p" alt="Primary CKO mark" d={0.4} style={{ width: "86%" }} />],
              ["Lockup", <Letters key="l" logo="lockup" alt="Lockup: Strong past, CKO, strong future" d={1.5} gap={0.14} style={{ width: "62%" }} />],
              ["Tertiary", <Letters key="t" logo="tertiary" alt="Tertiary mark: CKO with a hand-drawn blue circle" d={2.7} style={{ width: "88%" }} />],
            ] as const
          ).map(([label, art], i) => (
            <figure key={label}>
              <R a="fade" d={0.2 + i * 1.15} className="ck-system-box">
                {art}
              </R>
              <R a="fade" d={0.6 + i * 1.15} as="p" className="ck-cap">
                {label}
              </R>
            </figure>
          ))}
        </div>
      </>
    ),
  },
  {
    id: "color",
    label: "Color",
    steps: 2,
    minutes: 2.5,
    notes: (
      <>
        <p>This is Lucid’s full brand scale. CKO pulls ten swatches from it: the 20s and 30s of orange, pink and green, two blues and charcoal.</p>
        <p>The rule from my sticky notes held: every element gets one color.</p>
      </>
    ),
    content: (
      <>
        <header className="ck-head">
          <R a="up" className="ck-eyebrow">
            Color
          </R>
          <R a="up" d={0.08} as="h2" className="ck-title">
            Lucid’s brand scale.
          </R>
          <div className="ck-swap">
            <R a="up" d={0.2} as="p" className="ck-lede ck-swap-a">
              13 families, about 150 swatches.
            </R>
            <R at={1} a="up" as="p" className="ck-lede ck-swap-b">
              CKO uses ten of them.
            </R>
          </div>
        </header>
        <ColorScale />
      </>
    ),
  },
  {
    id: "type",
    label: "Typography",
    steps: 1,
    minutes: 1.5,
    notes: (
      <>
        <p>Two cuts of Lucid’s typeface: Graphik Wide for headlines and the lockup, Graphik Regular for everything else.</p>
        <p>Graphik isn’t licensed for the web, so this page sets it in close stand-ins. In the real files it’s Graphik.</p>
      </>
    ),
    content: (
      <div className="ck-center">
        <R a="up" className="ck-eyebrow">
          Typography
        </R>
        <R a="up" d={0.08} as="h2" className="ck-title">
          Two cuts of Graphik.
        </R>
        <div className="ck-two ck-type">
          <R a="up" d={0.3} className="ck-type-col">
            <div className="ck-type-aa ck-type-wide">Aa</div>
            <h3 className="ck-type-name">Graphik Wide</h3>
            <p className="ck-type-sample ck-type-wide">
              Strong past,
              <br />
              strong future
            </p>
            <p className="ck-lede">Headlines and the lockup.</p>
          </R>
          <R at={1} a="up" className="ck-type-col">
            <div className="ck-type-aa ck-type-reg">Aa</div>
            <h3 className="ck-type-name">Graphik Regular</h3>
            <p className="ck-type-sample ck-type-reg">
              ABCDEFGHIJKLMNOPQRSTUVWXYZ
              <br />
              abcdefghijklmnopqrstuvwxyz 0123456789
            </p>
            <p className="ck-lede">Body copy, captions and slides.</p>
          </R>
        </div>
      </div>
    ),
  },
  {
    id: "sketches",
    label: "Characters",
    minutes: 2.5,
    notes: (
      <>
        <p>I explored a cast of characters to carry the “quirky” part of concept 3: a mascot, big expressive hands, tube men for the countdown.</p>
      </>
    ),
    content: (
      <>
        <Head eyebrow="Illustration" title="Exploring a cast of characters." />
        <Collage
          className="ck-sketches"
          gap={0.28}
          items={[
            { f: "illus-character.webp", alt: "Mascot sketches in a blue cap", x: 2, y: 2, w: 28, r: -2 },
            { f: "sketch-hand-orange.svg", alt: "Orange hand pinching a blue card", x: 32, y: 0, w: 17, r: 4 },
            { f: "sketch-head.svg", alt: "Pink character head in a blue cap", x: 52, y: 4, w: 14, r: -3 },
            { f: "sketch-poster.webp", alt: "Collaboration in a pinch poster with a pink hand", x: 70, y: 0, w: 14, r: 3 },
            { f: "sketch-tubemen.svg", alt: "Blue, orange and pink tube men dancing", x: 20, y: 50, w: 36, r: 0 },
            { f: "sketch-hand-pink.svg", alt: "Pink hand pinching a blue card", x: 58, y: 46, w: 15, r: -5 },
            { f: "sketch-hand-orange2.webp", alt: "Orange hand pressing a mouse button", x: 78, y: 40, w: 17, r: 4 },
          ]}
        />
      </>
    ),
  },
  {
    id: "linestyle",
    label: "Line style",
    minutes: 1.5,
    notes: <p>The single-line, stacked style. This is the one that made it into the activity book.</p>,
    content: (
      <>
        <Head eyebrow="Illustration" title="A single-line, stacked style." lede="This is the one that made it into the activity book." />
        <div className="ck-lines">
          {[
            [
              ["line-team.webp", "Line illustration: three coworkers around a laptop in a stacked office scene"],
              ["line-plants.webp", "Line illustration: a desk monitor overgrown with flowers and plants"],
            ],
            [
              ["line-home.webp", "Line illustration: a home office desk and chair"],
              ["line-office.webp", "Line illustration: an office corner with a monitor and a process board"],
              ["line-garden.webp", "Line illustration: a sheep in a garden in front of a bus"],
            ],
          ].map((row, r) => (
            <div key={r} className="ck-lines-row">
              {row.map(([f, alt], i) => (
                <R key={f} a="up" d={0.35 + (r * 2 + i) * 0.3}>
                  <Img f={f} alt={alt} />
                </R>
              ))}
            </div>
          ))}
        </div>
      </>
    ),
  },
  {
    id: "avatars",
    label: "Avatar site",
    steps: 1,
    minutes: 1.5,
    notes: <p>I wanted a site where every Lucidite could build their own avatar in the character style, like Notion Faces. When the style moved from characters to graffiti lettering it no longer fit, and it would have needed real engineering time.</p>,
    content: (
      <Cut
        f="pitch-avatars.webp"
        alt="Board notes: a website for Lucidites to customize their own avatar, with Notion Faces as the reference"
        title="Build your own avatar."
        why="The style went graffiti instead of characters, and it needed engineering time we didn’t have."
      />
    ),
  },
  {
    id: "letters",
    label: "Letters as art",
    minutes: 2,
    notes: (
      <>
        <p>The fix was to stop adding characters and let the lettering carry the personality. The bubble alphabet spells our values.</p>
      </>
    ),
    content: (
      <>
        <div className="ck-center">
          <R a="up" className="ck-eyebrow">
            Illustration
          </R>
          <R a="up" d={0.1} as="h2" className="ck-display">
            So the letters
            <br />
            became the art.
          </R>
        </div>
        <StickerStorm d={1.1} />
      </>
    ),
  },
  {
    id: "wall",
    label: "Backdrop",
    minutes: 1.5,
    notes: <p>The stage backdrop: strong past on the left, strong future on the right, the Lucid canvas in the middle.</p>,
    content: (
      <>
        <Head eyebrow="In the room" title="The backdrop." lede="Strong past on one side, strong future on the other, a canvas in between." />
        <R a="zoom" d={0.2} className="ck-wall">
          <Img f="backdrop-wall.webp" alt="Stage backdrop: CKO Strong past panel, a canvas grid with a cursor, and CKO Strong future panel" />
        </R>
      </>
    ),
  },
  {
    id: "booth",
    label: "On stage",
    dark: true,
    minutes: 1.5,
    notes: <p>This is the mock-up I used to get the backdrop approved: the wall wrapped around the stage, so leadership could picture the room before anything was printed.</p>,
    content: <Bleed f="booth.webp" alt="Mock-up of the backdrop built as a lit stage set with chairs and a screen" eyebrow="For approval" title="Pictured in the room." />,
  },
  {
    id: "set",
    label: "Physical set",
    steps: 1,
    minutes: 1.5,
    notes: <p>I pushed for a more physical set: crates, cut-out shapes, things you could walk around. Events already works with a vendor for large backdrops, so we went with a printed wall.</p>,
    content: (
      <Cut
        f="pitch-set.webp"
        alt="Board of set design references: crate walls, cut-out shapes, pegboard type and painted flats"
        title="A set you could walk through."
        why="Events already has a vendor for large backdrops, so it stayed a printed wall."
      />
    ),
  },
  {
    id: "posters",
    label: "Posters",
    dark: true,
    minutes: 1,
    notes: <p>Posters around the office in the weeks before.</p>,
    content: <Bleed f="poster-hallway.webp" alt="CKO poster on an office hallway wall" eyebrow="Around the office" title="Posters." />,
  },
  {
    id: "screens",
    label: "Livestream",
    minutes: 2,
    notes: (
      <>
        <p>Remote teams watched on Streamyard, so the system had title screens in blue and charcoal, plus a set of slide templates for every presenter.</p>
        <p>The slides are shown empty: I took the content out because it’s sensitive.</p>
      </>
    ),
    content: (
      <>
        <Head eyebrow="Livestream and slides" title="For everyone watching remotely." />
        <R a="up" d={0.2} className="ck-imac-stage">
          <IMac>
            <Cycle files={SCREENS} alt={SCREENS.map((f, i) => (i < 2 ? "CKO stream title screen" : `CKO slide template ${i - 1}, content removed`))} every={2200} />
          </IMac>
        </R>
      </>
    ),
  },
  {
    id: "still",
    label: "Hype video",
    dark: true,
    minutes: 1,
    notes: <p>The hype video, before it plays. Talk about the idea here: a storyteller reads Lucid’s history like a bedtime story.</p>,
    content: <Bleed f="hype-still.webp" alt="The hype video's title frame, Strong past, CKO, strong future, on a TV in a living room" eyebrow="Art direction" title="The hype video." />,
  },
  {
    id: "video",
    label: "Video",
    dark: true,
    minutes: 2,
    notes: (
      <>
        <p>I art directed the exec hype video: a storyteller reads Lucid’s history like a bedtime story. It plays from the top when this section opens. M turns the sound on and off. P, or a click on the video, pauses it.</p>
      </>
    ),
    content: (
      <div className="ck-bleed">
        <HypeVideo />
      </div>
    ),
  },
  {
    id: "years",
    label: "Years",
    dark: true,
    minutes: 2,
    notes: <p>My mock-up for the video: the years inflate behind his head as he reads through Lucid’s history. It didn’t make the final cut, but it’s the stronger version.</p>,
    content: (
      <div className="ck-bleed">
        <HeadYears />
        <div className="ck-bleed-cap" data-dark>
          <R a="up" className="ck-eyebrow">
            Mock-up
          </R>
          <R a="up" d={0.1} as="h2" className="ck-title">
            Years that inflate.
          </R>
        </div>
      </div>
    ),
  },
  {
    id: "dance",
    label: "Dance numbers",
    steps: 1,
    minutes: 1,
    notes: <p>For the hype video I proposed choreographed dance numbers, a full “Lucical”. It didn’t get the enthusiasm from the team, so the story stayed with the storyteller.</p>,
    content: (
      <Cut
        f="pitch-dance.webp"
        alt="Board of music video and Peacemaker intro references with notes asking for at least two choreographed dance numbers"
        title="At least two dance numbers."
        why="It didn’t get the team’s enthusiasm. The story stayed with the storyteller."
      />
    ),
  },
  {
    id: "collabs",
    label: "Collabs",
    steps: 1,
    minutes: 1,
    notes: <p>For swag I pitched brand crossovers, like Jet-Puffed x Kizik or Chili’s x Tecovas. Budget ruled it out.</p>,
    content: (
      <Cut
        f="pitch-collabs.webp"
        alt="Board of brand crossover references: Jet-Puffed x Kizik shoes, Wrangler x Made In, Chili's x Tecovas boots"
        title="Swag as a crossover."
        why="Hit a budget wall, which is how we landed on something simple."
      />
    ),
  },
  {
    id: "sweatshirt",
    label: "Sweatshirt",
    steps: 1,
    minutes: 2,
    notes: <p>The swag hit was the simplest piece: a black crewneck with a woven Lucid tag sewn into the left chest. People loved it because it was simple.</p>,
    content: <ShirtSection />,
  },
  {
    id: "book",
    label: "Activity book",
    minutes: 3,
    notes: (
      <>
        <p>The activity book, which came with six crayons in the CKO colors. It turns on its own; click a page or use left and right to turn it yourself.</p>
      </>
    ),
    content: (
      <>
        <Head eyebrow="Print" title="The activity book." />
        <R a="up" d={0.2} className="ck-book-stage">
          <Book pages={24} />
        </R>
        <Crayons d={1.4} />
      </>
    ),
  },
  {
    id: "day",
    label: "The day",
    dark: true,
    steps: 1,
    minutes: 1.5,
    notes: (
      <>
        <p>The last press clears the words and leaves the room. From here I talk through what worked and what I’d change.</p>
      </>
    ),
    content: <Bleed f="event-stage-wide.webp" alt="The kick-off room: a full audience facing the stage" eyebrow="Kick-off day" title="One room, one story." hideAt={1} />,
  },
];

export function CkoSite() {
  return <Site sections={sections} />;
}
