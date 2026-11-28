import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { asset } from "@/lib/basePath";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import TripPlannerSection from "@/components/TripPlannerSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import { SHOW_TRIP_PLANNER } from "@/lib/features";

export const metadata: Metadata = {
  title: "Plan my safari — Auraha Safi Explorers",
  description:
    "Tell us your dates, your group and the places you want to see. Our Arusha team replies within 12–24 hours with a real itinerary and an honest price.",
};

export default function PlanPage() {
  // Mirrors the home-page switch: with the planner off, enquiries go straight
  // to WhatsApp and this page should not exist.
  if (!SHOW_TRIP_PLANNER) notFound();

  return (
    <main className="min-h-screen">
      <Navbar />
      <PageHeader
        kicker="Here to help"
        title="Start with a conversation"
        lede="Four taps and your name. We read it in Arusha and reply within 12–24 hours — no obligation."
        image={asset("/photos/elephant-herd.jpg")}
      />
      <TripPlannerSection />
      <FaqSection />
      <Footer />
    </main>
  );
}
