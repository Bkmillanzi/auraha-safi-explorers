import type { Metadata } from "next";
import { asset } from "@/lib/basePath";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Traveller stories — Auraha Safi Explorers",
  description: "Honest impressions from travellers who crossed Tanzania with our local team.",
};

export default function StoriesPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <PageHeader
        kicker="Stories from the wild"
        title="Little moments. Lasting stories."
        lede="What our travellers wrote afterwards, in their own words."
        image={asset("/photos/giraffe-pair.jpg")}
      />
      <TestimonialsSection hideHeading />
      <Footer />
    </main>
  );
}
