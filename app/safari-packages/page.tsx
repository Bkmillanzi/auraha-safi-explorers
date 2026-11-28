import type { Metadata } from "next";
import { asset } from "@/lib/basePath";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import PackagesSection from "@/components/PackagesSection";
import ExperiencesSection from "@/components/ExperiencesSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Safari packages & expeditions — Auraha Safi Explorers",
  description:
    "Northern circuit safaris, bush-to-beach journeys, Kilimanjaro climbs and southern wilderness trips, each with a clear day-by-day programme.",
};

export default function SafariPackagesPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <PageHeader
        kicker="Tanzania, your way"
        title="Safari packages & expeditions"
        lede="Every itinerary is calibrated by our Arusha team for realistic drive times, the best wildlife hours and honest pricing."
        image={asset("/photos/leopard-and-cub.jpg")}
      />
      <PackagesSection hideHeading />
      <ExperiencesSection />
      <Footer />
    </main>
  );
}
