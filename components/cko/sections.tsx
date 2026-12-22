"use client";

import { R, Site, Todo, useOn, type SectionDef } from "./Site";
import { Book, ColorScale, Cycle, src } from "./pieces";
import { Letters, PenDraw } from "./marks";
import { Collage, HeadYears, IMac, Pitch, Shirt, StickerStorm } from "./mockups";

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
function Bleed({ f, alt, eyebrow, title, children }: { f: string; alt: string; eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="ck-bleed">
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
        <Shirt />
      </R>
      <div className="ck-shirt-zoom">
        <Img f="shirt-closeup.webp" alt="Close-up of the woven Lucid tag on the sweatshirt's left chest" />
      </div>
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
    id: "pitch",
    label: "The pitch",
    steps: 5,
    minutes: 6,
    notes: (
      <>
        <p>One board per press. Give each one its moment: the idea, the feeling, the tagline.</p>
        <p>Last press: the four side by side, and the one they picked. The C-suite loved the energy of concept 3: put our past successes front and center to show momentum.</p>
        <Todo>why concepts 1, 2 and 4 lost</Todo>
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
        <Todo>why the glass and type-only marks were cut, in your words</Todo>
      </>
    ),
    content: (
      <Bleed f="early-glass-cko26.webp" alt="Early logo round: CKO '26 in glossy glass type" eyebrow="Round one" title="Glass type.">
        <R at={1} a="up" as="p" className="ck-lede">
          Cut. <Todo>one line on why</Todo>
        </R>
      </Bleed>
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
    minutes: 1.5,
    notes: <p>The other reference was in our own product: Lucid’s freehand pen. Drawing the letters with it made the mark feel like a marker drew it, not a type tool.</p>,
    content: (
      <>
        <Head eyebrow="Inspiration" title="And our own pen tool." lede="Drawn like a marker on a Lucid canvas, so it feels made by hand." />
        <R a="up" d={0.2} className="ck-pen-stage">
          <PenDraw d={0.9} />
        </R>
      </>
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
        <Letters alt="The CKO mark in bubble letters" className="ck-mark-logo" d={0.2} gap={0.2} />
        <R a="up" d={1.4} as="p" className="ck-lede">
          Bubble letters, full of air. Bold enough for a stage, friendly enough for a sticker.
        </R>
      </div>
    ),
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
    id: "sketches",
    label: "Characters",
    minutes: 2.5,
    notes: (
      <>
        <p>I explored a cast of characters to carry the “quirky” part of concept 3: a mascot, big expressive hands, tube men for the countdown.</p>
        <Todo>why the characters were too wild, in your words</Todo>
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
            { f: "sketch-hand-pink.svg", alt: "Pink hand pinching a blue card", x: 60, y: 44, w: 16, r: -5 },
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
        <div className="ck-linestyle">
          {[
            ["sketch-line-whiteboard.svg", "Line illustration: three coworkers at a laptop by a whiteboard"],
            ["sketch-line-meeting.svg", "Line illustration: a team meeting around a table"],
            ["sketch-line-standing.svg", "Line illustration: a man presenting"],
          ].map(([f, alt], i) => (
            <R key={f} a="up" d={0.4 + i * 0.35}>
              <Img f={f} alt={alt} />
            </R>
          ))}
        </div>
      </>
    ),
  },
  {
    id: "letters",
    label: "Letters as art",
    minutes: 2,
    notes: (
      <>
        <p>The fix was to stop adding characters and let the lettering carry the personality. The bubble alphabet spells our values.</p>
        <Todo>confirm these four are Lucid’s values</Todo>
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
    notes: <p>And how it looks built: the backdrop wrapped around the stage.</p>,
    content: <Bleed f="booth.webp" alt="Mock-up of the backdrop built as a lit stage set with chairs and a screen" eyebrow="In the room" title="Built out." />,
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
        <p>Remote teams watched on Streamyard, so the system had title screens in blue and charcoal.</p>
        <Todo>confirm the remote split and what ran on Streamyard</Todo>
      </>
    ),
    content: (
      <>
        <Head eyebrow="Livestream" title="For everyone watching remotely." />
        <R a="up" d={0.2} className="ck-imac-stage">
          <IMac>
            <Cycle files={["screen-blue.webp", "screen-charcoal.webp"]} alt={["Blue stream title screen", "Charcoal stream title screen"]} every={3000} />
          </IMac>
        </R>
      </>
    ),
  },
  {
    id: "video",
    label: "Hype video",
    dark: true,
    minutes: 2,
    notes: (
      <>
        <p>I art directed the exec hype video: a storyteller reads Lucid’s history like a bedtime story.</p>
        <Todo>who is the storyteller, who shot it, and can we embed the final video?</Todo>
      </>
    ),
    content: (
      <div className="ck-bleed">
        <div className="ck-bleed-img">
          <Cycle
            kenburns
            every={3600}
            files={["video-still-closeup.webp", "video-still-reading.webp", "video-still-wide.webp", "video-title-card.webp"]}
            alt={["Close-up of the storyteller mid-sentence", "Storyteller reading from a book", "Storyteller in the lounge set", "Strong past, CKO, strong future title card"]}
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
    content: <Bleed f="event-stage-wide.webp" alt="The kick-off room: a full audience facing the stage" eyebrow="Kick-off day" title="One room, one story." />,
  },
  {
    id: "learned",
    label: "What I learned",
    steps: 1,
    minutes: 3,
    notes: <Todo>Ryker is writing this part</Todo>,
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
        <Letters alt="CKO mark" className="ck-hero-logo" d={0.15} />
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
