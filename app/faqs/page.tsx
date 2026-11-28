import type { Metadata } from "next";
import { asset } from "@/lib/basePath";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Your questions, answered — Auraha Safi Explorers",
  description:
    "Migration timing, park fees, luggage limits on bush flights, vaccinations, tipping and dietary requests — answered by our Arusha guides.",
};

export default function FaqsPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <PageHeader
        kicker="Your questions, answered"
        title="Plan with clarity. Travel with ease."
        lede="A few helpful answers before you begin, checked by the guides who run these journeys every week."
        image={asset("/photos/warthog.jpg")}
      />
      <FaqSection hideHeading />
      <Footer />
    </main>
  );
}
