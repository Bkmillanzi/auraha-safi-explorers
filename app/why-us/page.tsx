import type { Metadata } from "next";
import { asset } from "@/lib/basePath";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import WhyUsSection from "@/components/WhyUsSection";
import StatsSection from "@/components/StatsSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Why travel with us — Auraha Safi Explorers",
  description:
    "AMREF evacuation cover, custom 4x4 cruisers, native master guides, KPAP-aligned mountain crews and all-inclusive pricing with nothing hidden.",
};

export default function WhyUsPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <PageHeader
        kicker="The journey matters"
        title="Travel Tanzania with us"
        lede="What we hold ourselves to, from the vehicle you ride in to the wages our mountain crews are paid."
        image={asset("/photos/game-drive-elephants.jpg")}
      />
      <WhyUsSection hideHeading />
      <StatsSection />
      <Footer />
    </main>
  );
}
