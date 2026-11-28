import type { Metadata } from "next";
import { asset } from "@/lib/basePath";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import AccommodationSection from "@/components/AccommodationSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Where you will stay — Auraha Safi Explorers",
  description:
    "The camps and lodges we book most often across Mikumi, Karatu, the Serengeti and Arusha town, and why each one is placed where it is.",
};

export default function AccommodationPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <PageHeader
        kicker="Stay beautifully in the wild"
        title="Where the day becomes a memory"
        lede="Your stay is part of the journey. We bring the route and the accommodation together around the way you like to travel."
        image={asset("/photos/riverside-banda.jpg")}
      />
      <AccommodationSection hideHeading />
      <Footer />
    </main>
  );
}
