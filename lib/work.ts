import type { MDXContent } from "mdx/types";

/**
 * The published case studies, in landing-page order (CLAUDE.md §4). Only
 * these get a page, a landing card, a "Next" link and a sitemap entry.
 *
 * Hidden until it has real copy and images: EMAIL (content/work/email.mdx is
 * still all TODO(ryker)). To bring it back, add
 * `{ slug: "email", label: "EMAIL" }` after EDITORIAL.
 */
export const CASE_STUDIES = [
  // Ryker's order (2026-12-11). The first six show on the landing page before
  // "+ More projects". Side projects (this site's own build included) live
  // only in the blog: see `blogOnly` in lib/blog.ts.
  // Motion was one study until 2026-11-11; it is now split by client
  // (lucid-suite, tron-partner-ads). /work/motion redirects to the TRON one.
  { slug: "hackathon", label: "EVENT BRANDING", name: "Lucid Hackathon", area: "Event branding" },
  { slug: "editorial", label: "EDITORIAL", name: "SixFifty", area: "Editorial design" },
  { slug: "tron", label: "BRAND GUIDES", name: "TRON DAO", area: "Brand development" },
  { slug: "lucid-suite", label: "PRODUCT VIDEO", name: "Lucid Suite", area: "Motion art direction" },
  { slug: "tru-fru", label: "PR PACKAGING", name: "Trü Frü", area: "Packaging design" },
  { slug: "email-library", label: "EMAIL SYSTEM", name: "Lucid email library", area: "Design systems" },
  { slug: "lately-at-lucid", label: "PRODUCT LAUNCH", name: "Lately @ Lucid", area: "Launch campaign" },
  { slug: "tron-partner-ads", label: "PARTNER ADS", name: "TRON DAO", area: "Motion art direction" },
  { slug: "ai-transformation", label: "BRAND FILM", name: "Lucid AI film", area: "Art direction" },
] as const;

export type CaseStudySlug = (typeof CASE_STUDIES)[number]["slug"];

/**
 * What each MDX file in /content/work exports as `meta`. The copy lives in
 * the MDX so Ryker can edit it without touching components.
 */
export type CaseStudyMeta = {
  title: string;
  /**
   * The browser-tab and search-result title, when the visible title leaves
   * out who the work was for (search engines weigh the <title> most).
   */
  seoTitle?: string;
  /** One line under the title. Also the page's meta description. */
  summary: string;
  /**
   * Three or four plain points for the "AI summary" button
   * (components/AiSummary.tsx). Written ahead of time from this page's copy;
   * edit freely, but keep them to what the page actually says.
   */
  aiSummary?: string[];
  role: string;
  client: string;
  year: string;
  /**
   * Topics, in sentence case: shown under Role/Client/Year, and used as the
   * page's meta keywords, Open Graph article tags and JSON-LD keywords.
   * Prefer words a recruiter would search ("Brand guidelines", "Web3").
   */
  tags?: string[];
  /**
   * Leave the hero out of the project screen's slide strip, so the first
   * image or video in the MDX leads. The hero still feeds the landing card,
   * share image and JSON-LD.
   */
  hideHeroSlide?: boolean;
  /** Full-bleed hero. Leave `src` out to show a marked placeholder. */
  hero?: {
    kind?: "image" | "video";
    src?: string;
    poster?: string;
    alt: string;
  };
};

export function isCaseStudy(slug: string): slug is CaseStudySlug {
  return CASE_STUDIES.some((c) => c.slug === slug);
}

export async function loadCaseStudy(slug: CaseStudySlug) {
  const mod = (await import(`@/content/work/${slug}.mdx`)) as {
    default: MDXContent;
    meta: CaseStudyMeta;
  };
  return { Body: mod.default, meta: mod.meta };
}

/** The case study after this one; the last loops back to the first (§7). */
export function nextCaseStudy(slug: CaseStudySlug) {
  const i = CASE_STUDIES.findIndex((c) => c.slug === slug);
  return CASE_STUDIES[(i + 1) % CASE_STUDIES.length];
}

export function caseStudyLabel(slug: CaseStudySlug) {
  return CASE_STUDIES.find((c) => c.slug === slug)!.label;
}
