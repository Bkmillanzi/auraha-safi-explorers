import type { Metadata } from "next";
import { asset } from "@/lib/basePath";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import ExperiencesSection from "@/components/ExperiencesSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Day trips & short experiences — Auraha Safi Explorers",
  description:
    "Crater day trips, Arusha hill walks, Materuni waterfall and coffee, dhow sunsets and Maasai village visits — a single day, well spent.",
};

export default function ExperiencesPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <PageHeader
        kicker="Tanzania, your way"
        title="Day trips & short experiences"
        lede="Make the most of a spare day, or add an afternoon to a longer journey."
        image={asset("/photos/elephant-close.jpg")}
      />
      <ExperiencesSection hideHeading />
      <Footer />
    </main>
  );
}
