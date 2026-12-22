"use client";

import { R, Site, Todo, useOn, type SectionDef } from "./Site";
import { Book, ColorScale, Cycle, Inflate, Laptop, Phone, Stamp, Tertiary, src } from "./pieces";

/* eslint-disable @next/next/no-img-element -- see pieces.tsx */

function Img({ f, alt, className = "", style }: { f: string; alt: string; className?: string; style?: React.CSSProperties }) {
  return <img src={src(f)} alt={alt} className={className} style={style} draggable={false} loading="lazy" />;
}

/** Headline block, centered at the top of a section. */
function Head({ eyebrow, title, lede, at = 0, dark }: { eyebrow?: string; title: React.ReactNode; lede?: React.ReactNode; at?: number; dark?: boolean }) {
  return (
    <header className="ck-head" data-dark={dark ? "" : undefined}>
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

const MOODS = [
  { f: "concept-1-foundation.webp", n: "Building on a strong foundation", alt: "Blueprints, architecture and blue data visualization" },
  { f: "concept-2-growth.webp", n: "Cultivating growth", alt: "Topographic maps, plant drawings and earth tones" },
  { f: "concept-3-looking-back.webp", n: "Looking back, moving forward", alt: "Bright, quirky illustration, maps and collage" },
  { f: "concept-4-ground-running.webp", n: "Hitting the ground running", alt: "Black and white sports photography and serif type" },
];

function Moods() {
  const pick = useOn(4);
  return (
    <div className="ck-moods" data-pick={pick ? "" : undefined}>
      {MOODS.map((m, i) => (
        <R key={m.f} at={i} a="up" d={i === 0 ? 0.3 : 0} as="figure" className="ck-mood" style={{ ["--i" as string]: i }}>
          <div className="ck-mood-img" data-win={i === 2 ? "" : undefined}>
            <Img f={m.f} alt={m.alt} />
            {i === 2 ? <Stamp kind="picked">Picked</Stamp> : <Stamp>Cut</Stamp>}
          </div>
          <figcaption>
            <span>0{i + 1}</span> {m.n}
          </figcaption>
        </R>
      ))}
    </div>
  );
}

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
        <Inflate alt="CKO in bubble letters" className="ck-hero-logo" d={0.2} />
        <R a="up" d={1.2} as="h1" className="ck-display ck-hero-line">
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
        <Todo>confirm title, years at Lucid, and who else was on the team</Todo>
      </>
    ),
    content: (
      <div className="ck-center">
        <R a="fade" className="ck-eyebrow">
          My part
        </R>
        <Lines
          lines={[
            "I pitched four themes to the C-suite.",
            "I designed the identity.",
            "I art directed the hype video.",
            "I built a toolkit so every team could use it.",
          ]}
        />
      </div>
    ),
  },
  {
    id: "brief",
    label: "The brief",
    steps: 2,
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
            <R key={h} at={i} a="up" d={i === 0 ? 0.15 : 0}>
              <h3 className="ck-big-word">{h}</h3>
              <p className="ck-lede">{t}</p>
            </R>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "directions",
    label: "Four directions",
    steps: 4,
    minutes: 4,
    notes: (
      <>
        <p>Walk through each moodboard for 30 seconds. Then the reveal.</p>
        <p>Picked: the C-suite loved the energy of concept 3. They wanted to put our past successes front and center and use them to show our momentum.</p>
        <Todo>why concepts 1, 2 and 4 lost</Todo>
      </>
    ),
    content: (
      <>
        <Head eyebrow="The pitch" title="Four directions went to the C-suite." />
        <Moods />
      </>
    ),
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
        <p>The first logo round: glass and chrome type. It looked slick, and it looked like every tech conference.</p>
        <Todo>why the glass and type-only marks were cut, in your words</Todo>
      </>
    ),
    content: (
      <div className="ck-bleed">
        <R a="blur" className="ck-bleed-img">
          <Img f="early-glass-cko26.webp" alt="Early logo round: CKO '26 in glossy glass type" />
        </R>
        <div className="ck-bleed-cap" data-dark>
          <R a="up" className="ck-eyebrow">
            Round one
          </R>
          <R a="up" d={0.1} as="h2" className="ck-title">
            Glass type.
          </R>
          <R at={1} a="pop">
            <Stamp>Cut</Stamp>
          </R>
          <R at={1} a="fade" d={0.2} as="p" className="ck-lede">
            <Todo>one line on why</Todo>
          </R>
        </div>
      </div>
    ),
  },
  {
    id: "line",
    label: "The line",
    steps: 1,
    minutes: 1.5,
    notes: (
      <>
        <p>The written direction said “Strong past, stronger future”. It shipped as “Strong past, strong future”.</p>
        <Todo>why “stronger” became “strong”</Todo>
      </>
    ),
    content: (
      <div className="ck-center">
        <R a="fade" className="ck-eyebrow">
          The rally cry
        </R>
        <Stronger />
        <R at={1} a="fade" d={0.6} as="p" className="ck-lede">
          <Todo>why it changed</Todo>
        </R>
      </div>
    ),
  },
  {
    id: "mark",
    label: "The mark",
    minutes: 2,
    notes: (
      <>
        <p>Bubble letters: loud, friendly and a little weird, which is what concept 3 asked for.</p>
        <Todo>did you draw these by hand first? sketches would be great here</Todo>
      </>
    ),
    content: (
      <div className="ck-center ck-mark">
        <Inflate alt="The CKO mark in bubble letters" className="ck-mark-logo" d={0.15} />
        <R a="up" d={1.3} as="p" className="ck-lede">
          Bubble letters, full of air. Bold enough for a stage, friendly enough for a sticker.
        </R>
      </div>
    ),
  },
  {
    id: "system",
    label: "Logo system",
    steps: 2,
    minutes: 2,
    notes: <p>Three levels: the primary mark, the lockup with the rally cry, and a tertiary mark with a hand-drawn circle for small spaces.</p>,
    content: (
      <>
        <Head eyebrow="Logo system" title="One mark, three ways." />
        <div className="ck-system">
          <figure>
            <div className="ck-system-box">
              <Inflate alt="Primary CKO mark" style={{ width: "86%" }} d={0.2} />
            </div>
            <R a="fade" d={0.6} as="p" className="ck-cap">
              Primary
            </R>
          </figure>
          <figure>
            <div className="ck-system-box">
              <Inflate at={1} file="logo-lockup.svg" alt="Lockup: Strong past, CKO, strong future" style={{ width: "60%" }} />
            </div>
            <R at={1} a="fade" d={0.4} as="p" className="ck-cap">
              Lockup
            </R>
          </figure>
          <figure>
            <div className="ck-system-box">
              <Tertiary at={2} style={{ width: "86%" }} />
            </div>
            <R at={2} a="fade" d={0.4} as="p" className="ck-cap">
              Tertiary
            </R>
          </figure>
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
    id: "characters",
    label: "Characters",
    steps: 1,
    minutes: 2.5,
    notes: (
      <>
        <p>I tried a cast of characters to carry the “quirky” part of concept 3.</p>
        <Todo>why the characters were too wild, in your words</Todo>
      </>
    ),
    content: (
      <>
        <Head eyebrow="Illustration" title="A cast of characters." />
        <div className="ck-pair">
          <R a="up" d={0.15} className="ck-pair-img">
            <Img f="illus-character.webp" alt="Character sketches: a mascot in a cap at a laptop" />
          </R>
          <R at={1} a="up" className="ck-pair-img">
            <Img f="illus-too-wild.webp" alt="Wilder illustrations: floating heads, a hand and tube men" />
            <span className="ck-pair-stamp">
              <Stamp>Too wild</Stamp>
            </span>
          </R>
        </div>
      </>
    ),
  },
  {
    id: "letters",
    label: "Letters as art",
    steps: 1,
    minutes: 2,
    notes: (
      <>
        <p>The fix was to stop adding characters and let the lettering carry the personality. The bubble alphabet spells our values and any year we want to tell a story about.</p>
        <Todo>confirm these four are Lucid’s values</Todo>
      </>
    ),
    content: (
      <>
        <Head eyebrow="Illustration" title="So the letters became the art." />
        <div className="ck-stickers">
          {[
            ["sticker-ownership.svg", "Ownership", -6],
            ["sticker-teamwork.svg", "Teamwork", 4],
            ["sticker-innovation.svg", "Innovation", -3],
            ["sticker-passion.svg", "Passion", 6],
          ].map(([f, n, r], i) => (
            <R key={f as string} a="pop" d={0.25 + i * 0.15} className="ck-sticker" style={{ ["--r" as string]: `${r}deg`, ["--i" as string]: i }}>
              <Img f={f as string} alt={`${n} in bubble letters`} />
            </R>
          ))}
        </div>
        <R at={1} a="up" className="ck-years">
          <Img f="video-years.webp" alt="Years in bubble letters: 2010, 2017, 2020, 2025, 2026" />
        </R>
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
    id: "posters",
    label: "Posters",
    dark: true,
    minutes: 1,
    notes: <p>Posters around the office in the weeks before.</p>,
    content: (
      <div className="ck-bleed">
        <R a="blur" className="ck-bleed-img">
          <Img f="poster-hallway.webp" alt="CKO poster on an office hallway wall" />
        </R>
        <div className="ck-bleed-cap" data-dark>
          <R a="up" className="ck-eyebrow">
            Around the office
          </R>
          <R a="up" d={0.1} as="h2" className="ck-title">
            Posters.
          </R>
        </div>
      </div>
    ),
  },
  {
    id: "screens",
    label: "On screen",
    steps: 1,
    minutes: 2,
    notes: (
      <>
        <p>Remote teams watched on Streamyard, so the system had wide and vertical frames, and a countdown.</p>
        <Todo>confirm the remote split and what ran on Streamyard</Todo>
      </>
    ),
    content: (
      <>
        <Head eyebrow="Livestream" title="Every screen, every size." />
        <div className="ck-devices">
          <R a="up" d={0.15} className="ck-devices-laptop">
            <Laptop>
              <Cycle
                files={["streamyard-countdown.webp", "screen-blue.webp", "screen-charcoal.webp"]}
                alt={["Stream countdown screen", "Blue stream title screen", "Charcoal stream title screen"]}
              />
            </Laptop>
          </R>
          <R at={1} a="up" className="ck-devices-phone">
            <Phone>
              <Cycle files={["phone-blue.webp", "phone-charcoal.webp"]} alt={["Vertical blue stream screen", "Vertical charcoal stream screen"]} every={3100} />
            </Phone>
          </R>
        </div>
      </>
    ),
  },
  {
    id: "video",
    label: "Hype video",
    dark: true,
    minutes: 3,
    notes: (
      <>
        <p>I art directed the exec hype video: a storyteller reads Lucid’s history like a bedtime story, and the years pop up in the bubble letters.</p>
        <Todo>who is the storyteller, who shot it, and can we embed the final video?</Todo>
      </>
    ),
    content: (
      <div className="ck-bleed">
        <div className="ck-bleed-img">
          <Cycle
            kenburns
            every={3200}
            files={["video-still-wide.webp", "video-still-reading.webp", "video-year-2008.webp", "video-still-closeup.webp", "video-title-card.webp"]}
            alt={["Storyteller in a lounge set", "Storyteller reading a book", "2008 in orange bubble letters over the scene", "Close-up of the storyteller", "Strong past, CKO, strong future title card"]}
          />
        </div>
        <div className="ck-bleed-cap" data-dark>
          <R a="up" className="ck-eyebrow">
            Art direction
          </R>
          <R a="up" d={0.1} as="h2" className="ck-title">
            The hype video.
          </R>
        </div>
      </div>
    ),
  },
  {
    id: "swag",
    label: "Swag",
    steps: 1,
    minutes: 1.5,
    notes: <p>Sweatshirts and a sticker wall built from the bubble letters.</p>,
    content: (
      <div className="ck-halves">
        <R a="left" className="ck-half">
          <Img f="swag-sweatshirts.webp" alt="Black Lucid sweatshirts" />
        </R>
        <R at={1} a="right" className="ck-half">
          <Img f="swag-sticker-wall.webp" alt="Wall of bubble-letter stickers in orange, pink, blue and green" />
        </R>
        <R a="up" d={0.4} className="ck-halves-cap">
          Swag
        </R>
      </div>
    ),
  },
  {
    id: "book",
    label: "Activity book",
    minutes: 3,
    notes: (
      <>
        <p>The activity book. It turns on its own; click a page or use left and right to turn it yourself.</p>
        <Todo>who was it for, and how was it handed out?</Todo>
      </>
    ),
    content: (
      <>
        <Head eyebrow="Print" title="The activity book." />
        <R a="up" d={0.2} className="ck-book-stage">
          <Book pages={24} />
        </R>
      </>
    ),
  },
  {
    id: "day",
    label: "The day",
    dark: true,
    minutes: 1.5,
    notes: <Todo>where was it, and how many people were there?</Todo>,
    content: (
      <div className="ck-bleed">
        <R a="blur" className="ck-bleed-img">
          <Img f="event-stage-wide.webp" alt="The kick-off room: a full audience facing the stage" />
        </R>
        <div className="ck-bleed-cap" data-dark>
          <R a="up" className="ck-eyebrow">
            Kick-off day
          </R>
          <R a="up" d={0.1} as="h2" className="ck-title">
            One room, one story.
          </R>
        </div>
      </div>
    ),
  },
  {
    id: "learned",
    label: "What I learned",
    steps: 1,
    minutes: 3,
    notes: <Todo>results, plus one thing to keep and one to change</Todo>,
    content: (
      <div className="ck-center">
        <R a="fade" className="ck-eyebrow">
          Looking back
        </R>
        <div className="ck-two">
          <R a="up" d={0.1}>
            <h3 className="ck-big-word">Keep</h3>
            <p className="ck-lede">
              <Todo>lesson to keep</Todo>
            </p>
          </R>
          <R at={1} a="up">
            <h3 className="ck-big-word">Change</h3>
            <p className="ck-lede">
              <Todo>lesson to change</Todo>
            </p>
          </R>
        </div>
        <R a="fade" d={0.4} as="p" className="ck-lede">
          <Todo>any real results: attendance, viewers, survey scores, swag gone</Todo>
        </R>
      </div>
    ),
  },
  {
    id: "thanks",
    label: "Thank you",
    minutes: 5,
    notes: <p>Questions.</p>,
    content: (
      <div className="ck-hero">
        <Inflate alt="CKO mark" className="ck-hero-logo" d={0.1} />
        <R a="up" d={1.1} as="h2" className="ck-display ck-hero-line">
          Thank you.
        </R>
        <R a="fade" d={1.5} as="p" className="ck-hero-by">
          Questions?
        </R>
      </div>
    ),
  },
];

export function CkoSite() {
  return <Site sections={sections} />;
}
