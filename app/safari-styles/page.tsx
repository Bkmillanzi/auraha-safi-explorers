import type { Metadata } from "next";
import { asset } from "@/lib/basePath";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import SafariStylesSection from "@/components/SafariStylesSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Safari styles & camps — Auraha Safi Explorers",
  description:
    "Luxury tented camps, mid-range comfort lodges, bush-to-beach combinations and Kilimanjaro climbs — choose the way you want to travel.",
};

export default function SafariStylesPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <PageHeader
        kicker="Tanzania, your way"
        title="Choose your safari style"
        lede="From a lantern-lit luxury tent to a family lodge with a pool, the style of your stay shapes the whole journey."
        image={asset("/photos/riverside-banda.jpg")}
      />
      <SafariStylesSection hideHeading />
      <Footer />
    </main>
  );
}
