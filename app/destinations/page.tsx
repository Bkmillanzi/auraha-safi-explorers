import type { Metadata } from "next";
import Link from "next/link";
import { asset } from "@/lib/basePath";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import DestinationsSection from "@/components/DestinationsSection";
import Footer from "@/components/Footer";
import { SHOW_DESTINATIONS, ROUTES } from "@/lib/features";

export const metadata: Metadata = SHOW_DESTINATIONS
  ? {
      title: "Destinations — Auraha Safi Explorers",
      description:
        "The Serengeti, Ngorongoro Crater, Tarangire, Kilimanjaro, Zanzibar and the southern parks — where to go, and when.",
    }
  : {
      title: "Destinations — Auraha Safi Explorers",
      // Hidden by a feature switch, so keep it out of the index rather than
      // letting search engines pick up a page the site does not link to.
      robots: { index: false, follow: true },
    };

export default function DestinationsPage() {
  // `output: "export"` writes a file for every route whether we want it or
  // not, so a hidden section gets a short page that sends the visitor
  // somewhere useful — better than a 404 body served with a 200.
  if (!SHOW_DESTINATIONS) {
    return (
      <main className="min-h-screen">
        <Navbar />
        <PageHeader
          kicker="Northern Tanzania and beyond"
          title="Destinations"
          lede="This page is being rewritten. In the meantime, every place we travel to appears in the itineraries themselves."
          image={asset("/photos/caracal.jpg")}
        />
        <section className="wtp-section">
          <div className="wtp-section-inner wtp-intro">
            <p className="wtp-lede">
              The Serengeti, Ngorongoro Crater, Tarangire, Kilimanjaro and the southern
              parks all appear in our safari packages, each with a day-by-day route.
            </p>
            <div className="wtp-action">
              <Link href={ROUTES.packages} className="wtp-btn wtp-btn--lg">
                See the safari packages
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      <PageHeader
        kicker="Northern Tanzania and beyond"
        title="Where your journey can take you"
        image={asset("/photos/caracal.jpg")}
      />
      <DestinationsSection hideHeading />
      <Footer />
    </main>
  );
}
