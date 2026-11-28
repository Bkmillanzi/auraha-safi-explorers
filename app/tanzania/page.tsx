import type { Metadata } from "next";
import { asset } from "@/lib/basePath";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import TanzaniaAwaitsSection from "@/components/TanzaniaAwaitsSection";
import WhyUsSection from "@/components/WhyUsSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About Tanzania — Auraha Safi Explorers",
  description:
    "The Serengeti, Ngorongoro, Tarangire, Kilimanjaro and the Zanzibar coast, introduced by an Arusha-based team who travel them every week.",
};

export default function TanzaniaPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <PageHeader
        kicker="Get to know the country"
        title="About Tanzania"
        lede="Twenty-two national parks, seven World Heritage Sites and a coastline that has traded with the world for a thousand years."
        image={asset("/photos/giraffe-lakeside.jpg")}
      />
      <TanzaniaAwaitsSection />
      <WhyUsSection />
      <Footer />
    </main>
  );
}
