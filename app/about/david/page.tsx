import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/metadata";

export const metadata: Metadata = {
  alternates: { canonical: absoluteUrl("/about") },
  robots: { index: false, follow: true },
};

export default function DavidBookmark() {
  // An HTTP redirect to #david would discard old links to specific interviews.
  return <div className="shell inner-page">
    <script dangerouslySetInnerHTML={{ __html:
      'location.replace("/about" + location.search + (location.hash && location.hash !== "#person" ? location.hash : "#david"));'
    }} />
    <a className="text-action" href="/about#david">Continue to About David →</a>
  </div>;
}
