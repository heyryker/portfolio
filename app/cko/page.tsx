import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { CkoDeck } from "@/components/cko/slides";
import "./cko.css";

// Archivo at its widest, boldest setting stands in for Graphik Wide Black,
// the CKO headline face, which isn't available as a web font.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

// Interview presentation. Unlisted on purpose, like /chartahealth: no links
// from the site, not in the sitemap or llms.txt, and noindex.
export const metadata: Metadata = {
  title: "CKO + RevX FY27: Strong past, strong future",
  description: "A walkthrough of the Lucid CKO and RevX FY27 event identity, from theme pitch to swag.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  alternates: { canonical: "/cko" },
};

export default function CkoPage() {
  return (
    <main className={archivo.variable}>
      <CkoDeck />
    </main>
  );
}
