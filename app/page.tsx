import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TanzaniaAwaitsSection from "@/components/TanzaniaAwaitsSection";
import SafariStylesSection from "@/components/SafariStylesSection";
import WhyUsSection from "@/components/WhyUsSection";
import DestinationsSection from "@/components/DestinationsSection";
import PackagesSection from "@/components/PackagesSection";
import ExperiencesSection from "@/components/ExperiencesSection";
import AccommodationSection from "@/components/AccommodationSection";
import StatsSection from "@/components/StatsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqSection from "@/components/FaqSection";
import NewsletterSection from "@/components/NewsletterSection";
import Footer from "@/components/Footer";
import { SHOW_DESTINATIONS, ROUTES } from "@/lib/features";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <TanzaniaAwaitsSection />
      <SafariStylesSection moreHref={ROUTES.styles} moreLabel="Explore all safari styles" />
      <WhyUsSection />
      {SHOW_DESTINATIONS && <DestinationsSection />}
      <PackagesSection moreHref={ROUTES.packages} moreLabel="Explore all safari packages" />
      <ExperiencesSection moreHref={ROUTES.experiences} moreLabel="Explore all day trips" />
      <AccommodationSection moreHref={ROUTES.stays} moreLabel="Explore all accommodation" />
      <StatsSection />
      <TestimonialsSection moreHref={ROUTES.stories} moreLabel="Read more traveller stories" />
      <FaqSection moreHref={ROUTES.faqs} moreLabel="Explore all questions" />
      <NewsletterSection />
      <Footer />
    </main>
  );
}
