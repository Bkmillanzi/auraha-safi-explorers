import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { asset } from "@/lib/basePath";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import DestinationsSection from "@/components/DestinationsSection";
import Footer from "@/components/Footer";
import { SHOW_DESTINATIONS } from "@/lib/features";

export const metadata: Metadata = {
  title: "Destinations — Auraha Safi Explorers",
  description:
    "The Serengeti, Ngorongoro Crater, Tarangire, Kilimanjaro, Zanzibar and the southern parks — where to go, and when.",
};

export default function DestinationsPage() {
  // Hidden behind the same switch as the home-page section, so the page does
  // not exist while the client has Destinations turned off.
  if (!SHOW_DESTINATIONS) notFound();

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
