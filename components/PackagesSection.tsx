"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { asset } from "@/lib/basePath";
import SectionHeading from "@/components/SectionHeading";
import SectionMore from "@/components/SectionMore";
import { inquiryLink } from "@/lib/features";

interface ItineraryDay {
  day: number;
  title: string;
  desc: string;
}

interface PackageItem {
  id: number;
  name: string;
  category: "Northern Circuit" | "Bush & Beach" | "Mountain Treks" | "Southern Circuit";
  duration: string;
  route: string;
  image: string;
  price: number;
  originalPrice: number;
  rating: number;
  badge: string;
  badgeColor: string;
  highlights: string[];
  includes: string[];
  itinerary: ItineraryDay[];
}

/** One-paragraph card summaries, in the clipped three-line style of the design. */
const SUMMARIES: Record<number, string> = {
  1: "Track the migration herds across the Seronera plains, then descend 600 m onto the Ngorongoro crater floor in search of black rhino.",
  2: "Five days of Big Five game drives on the northern circuit, followed by a bush flight to Zanzibar for Stone Town, spice farms and the reef.",
  3: "The scenic Lemosho approach, with a gradual acclimatisation profile, the Barranco Wall scramble and a sunrise arrival on Uhuru Peak.",
  4: "A compact northern loop through Tarangire's baobab country, the groundwater forests of Lake Manyara and a full day in the crater.",
  5: "Boat safaris on the Rufiji, a ranger-led walk on foot and wild dog country in Africa's largest protected wilderness, far from the crowds.",
  6: "A short wilderness escape built for tight schedules: two premier parks, two nights and dense wildlife from the first morning onward.",
};

const PACKAGES: PackageItem[] = [
  {
    id: 1,
    name: "7-Day Serengeti Migration & Ngorongoro Caldera",
    category: "Northern Circuit",
    duration: "7 Days / 6 Nights",
    route: "Arusha → Tarangire → Central Serengeti → Ngorongoro Crater → Arusha",
    image: asset("/photos/leopard-and-cub.jpg"),
    price: 3290,
    originalPrice: 3850,
    rating: 4.98,
    badge: "Most Requested",
    badgeColor: "bg-[#B8722E]",
    highlights: ["Wildebeest migration tracking in Seronera", "Black rhino search on Ngorongoro crater floor", "Elephant herds & ancient baobabs in Tarangire"],
    includes: [
      "Custom 4x4 Land Cruiser with pop-up roof & inverter",
      "All TANAPA park fees & Ngorongoro Crater permits",
      "AMREF Flying Doctors 500km emergency evacuation",
      "Full-board accommodation (Lodge / Luxury Tented)",
      "Certified native KPSGA English-speaking master guide",
      "Chilled mineral water & binoculars in vehicle",
    ],
    itinerary: [
      { day: 1, title: "Arrival in Arusha", desc: "VIP reception at Kilimanjaro Airport (JRO), transfer to your boutique lodge in Arusha, and comprehensive expedition briefing." },
      { day: 2, title: "Tarangire National Park", desc: "Full-day game drive across Tarangire's ancient baobab valleys, tracking matriarch elephant families and tree-resting leopards." },
      { day: 3, title: "Journey to Serengeti via Ngorongoro", desc: "Drive through the lush crater highlands into the golden sea of the Serengeti. Late afternoon predator tracking in Seronera." },
      { day: 4, title: "Deep Serengeti Game Drives", desc: "Sunrise to dusk wildlife exploration. Track lion prides on granite kopjes, cheetah sprints, and migratory herds along riverbeds." },
      { day: 5, title: "Serengeti to Ngorongoro Rim", desc: "Morning game drive in Serengeti, followed by a scenic drive to your lodge perched on the rim of the UNESCO Ngorongoro Crater." },
      { day: 6, title: "Ngorongoro Crater Floor Descent", desc: "600m descent into the world's most dense wildlife sanctuary. Spot black rhinos, hippos, and pink flamingo lagoons." },
      { day: 7, title: "Mto wa Mbu Cultural Walk & Departure", desc: "Experience local village life in Mto wa Mbu, explore local artisan crafts, and transfer back to Arusha or JRO airport." },
    ],
  },
  {
    id: 2,
    name: "10-Day Bush to Beach: Serengeti Wildlife & Zanzibar",
    category: "Bush & Beach",
    duration: "10 Days / 9 Nights",
    route: "Arusha → Tarangire → Serengeti → Ngorongoro → Fly to Zanzibar (Stone Town & Nungwi)",
    image: asset("/photos/giraffe-lakeside.jpg"),
    price: 4650,
    originalPrice: 5400,
    rating: 4.96,
    badge: "Signature Journey",
    badgeColor: "bg-[#1F5C3A]",
    highlights: ["Big Five wildlife safari followed by tropical turquoise coast", "Domestic bush flight straight to Zanzibar Island", "Mnemba Atoll dolphin snorkel & private sunset dhow cruise"],
    includes: [
      "Domestic scheduled flight from Serengeti/Arusha to Zanzibar",
      "5 Days full-board safari in custom 4x4 Land Cruiser",
      "4 Nights beachfront resort stay in Zanzibar (Half-Board)",
      "Guided Stone Town heritage & organic spice farm tours",
      "Private wooden dhow cruise to coral sandbanks",
      "All national park, conservation, and marine reserve fees",
    ],
    itinerary: [
      { day: 1, title: "Arusha Welcome", desc: "Arrive at JRO, transfer to your garden lodge, relax and prepare for the safari." },
      { day: 2, title: "Tarangire Wildlife Sanctuary", desc: "Game drives among giant baobabs, dense elephant herds, and raptors." },
      { day: 3, title: "Central Serengeti Plains", desc: "Enter the Serengeti through Naabi Hill Gate; afternoon game drive." },
      { day: 4, title: "Serengeti Big Cats", desc: "Full-day tracking of cheetahs, leopards, and wildebeest crossings." },
      { day: 5, title: "Ngorongoro Crater Safari", desc: "Descend into the caldera for prime Big Five encounters." },
      { day: 6, title: "Fly to Zanzibar Island", desc: "Scenic bush flight over Tanzania to Zanzibar. Check into boutique Stone Town hotel; evening street food tour." },
      { day: 7, title: "Stone Town & Spice Farm Tour", desc: "Explore carved doors, sultan palaces, and taste fresh vanilla, cloves, and nutmeg." },
      { day: 8, title: "Nungwi Beach Bliss", desc: "Transfer to northern white sand beaches. Relaxation and oceanfront dining." },
      { day: 9, title: "Mnemba Atoll Dhow Excursion", desc: "Private dhow sail, dolphin spotting, and snorkeling vibrant coral reefs." },
      { day: 10, title: "Farewell Paradise", desc: "Morning swim, souvenir shopping, and private transfer to Zanzibar Airport (ZNZ)." },
    ],
  },
  {
    id: 3,
    name: "8-Day Kilimanjaro Summit: Scenic Lemosho Route",
    category: "Mountain Treks",
    duration: "8 Days / 7 Nights",
    route: "Londorossi Gate → Shira Plateau → Barranco Wall → Barafu Base → Uhuru Peak (5,895m)",
    image: asset("/freepik__a-shirtless-male-hiker-standing-on-a-rocky-cliff-e__42742.png"),
    price: 2780,
    originalPrice: 3300,
    rating: 4.97,
    badge: "92%+ Summit Rate",
    badgeColor: "bg-[#6B3A1F]",
    highlights: ["Gradual acclimatization profile through diverse climate zones", "Scramble up the iconic Great Barranco Wall", "Standing on Uhuru Peak 5,895m at sunrise"],
    includes: [
      "KPAP-certified guide, cook, and porter team with fair wages",
      "All Kilimanjaro National Park rescue & conservation fees",
      "Four-season stormproof mountain tents & private chemical toilet",
      "Pulse oximeters, emergency hyperbaric protocol, and oxygen",
      "Three hot nutritious chef-prepared meals daily on the mountain",
      "Official Kilimanjaro National Park summit certificate",
    ],
    itinerary: [
      { day: 1, title: "Londorossi Gate to Mti Mkubwa (2,650m)", desc: "Trek through lush rainforest with black-and-white colobus monkeys." },
      { day: 2, title: "Mti Mkubwa to Shira 1 Camp (3,610m)", desc: "Cross heath and moorland zones onto the vast volcanic Shira plateau." },
      { day: 3, title: "Shira 1 to Shira 2 Camp (3,850m)", desc: "Gentle acclimatization walk with panoramic vistas of Kibo's glaciers." },
      { day: 4, title: "Lava Tower (4,600m) to Barranco Camp (3,960m)", desc: "Crucial 'Climb High, Sleep Low' day. Hike to alpine desert before descending to the valley of giant senecios." },
      { day: 5, title: "Barranco Wall to Karanga Camp (4,035m)", desc: "Exciting non-technical scramble up the Barranco Wall followed by scenic ridges." },
      { day: 6, title: "Karanga to Barafu Summit Base (4,673m)", desc: "Hike into stark alpine desert. Early dinner and rest before midnight summit push." },
      { day: 7, title: "Summit Night: Uhuru Peak (5,895m) & Mweka Camp", desc: "Ascent by headlamp to Stella Point at dawn, then Uhuru Peak. Descend to Mweka Camp (3,100m)." },
      { day: 8, title: "Mweka Gate to Arusha", desc: "Final descent through rainforest, celebration with the mountain team, and transfer to Arusha." },
    ],
  },
  {
    id: 4,
    name: "5-Day Essential Northern Wilderness Highlights",
    category: "Northern Circuit",
    duration: "5 Days / 4 Nights",
    route: "Arusha → Tarangire → Lake Manyara → Ngorongoro Crater → Arusha",
    image: asset("/photos/elephant-herd.jpg"),
    price: 2350,
    originalPrice: 2800,
    rating: 4.92,
    badge: "Best Value",
    badgeColor: "bg-[#B8722E]",
    highlights: ["Tree-climbing lions & alkaline flamingo lake in Manyara", "Huge elephant concentrations in Tarangire", "Guaranteed Big Five game drives in Ngorongoro Caldera"],
    includes: [
      "Exclusive 4x4 Safari Land Cruiser with pop-up roof",
      "All park fees, concession fees, and caldera permits",
      "Full-board stay at hand-picked comfortable safari lodges",
      "Professional naturalist driver-guide",
      "AMREF Flying Doctors emergency insurance",
      "Airport transfers from/to Arusha or JRO",
    ],
    itinerary: [
      { day: 1, title: "Arusha to Tarangire National Park", desc: "Morning pickup and game drive amidst massive elephant herds and baobab trees." },
      { day: 2, title: "Lake Manyara National Park", desc: "Discover groundwater forests, baboon troops, and flamingos along the Rift Valley wall." },
      { day: 3, title: "Ngorongoro Crater Full Day", desc: "Early morning descent onto the crater floor for a 6-hour wildlife safari." },
      { day: 4, title: "Karatu Highland Walks & Coffee Tour", desc: "Visit an organic coffee plantation and local artisan market in Karatu." },
      { day: 5, title: "Return to Arusha & Airport Transfer", desc: "Scenic drive back to Arusha for your outbound travel or Zanzibar connection." },
    ],
  },
  {
    id: 5,
    name: "4-Day Southern Wild: Nyerere (Selous) River & Walking Safari",
    category: "Southern Circuit",
    duration: "4 Days / 3 Nights",
    route: "Dar es Salaam / Arusha → Nyerere National Park (Rufiji River) → Dar es Salaam",
    image: asset("/photos/riverside-banda.jpg"),
    price: 1890,
    originalPrice: 2250,
    rating: 4.89,
    badge: "Off The Beaten Path",
    badgeColor: "bg-[#1F5C3A]",
    highlights: ["Sunset boat safari on the Rufiji River among hippos & crocs", "Guided walking safari on foot with an armed national park ranger", "Africa's largest wilderness without safari vehicle crowds"],
    includes: [
      "Return transport or internal flight from Dar es Salaam / Arusha",
      "Riverfront safari lodge accommodation with full board",
      "Rufiji River boat safari & guided walking expedition",
      "All Nyerere National Park conservation fees",
      "Experienced southern circuit specialist guide",
    ],
    itinerary: [
      { day: 1, title: "Journey to Nyerere & Rufiji Boat Safari", desc: "Travel to Nyerere National Park. Afternoon boat safari on the great Rufiji River watching hippo pods and basking crocodiles." },
      { day: 2, title: "Full-Day Untamed Savannah Game Drive", desc: "Track wild dogs, lions, leopards, giraffes, and waterbucks through diverse lake systems." },
      { day: 3, title: "Armed Ranger Walking Safari", desc: "Step onto the savannah on foot with an armed ranger. Experience smells, tracks, and bush lore up close." },
      { day: 4, title: "Morning Bird Watching & Return", desc: "Final riverfront breakfast before transferring back to Dar es Salaam or catching your connection." },
    ],
  },
  {
    id: 6,
    name: "3-Day Short Wilderness Escapade (Tarangire & Ngorongoro)",
    category: "Northern Circuit",
    duration: "3 Days / 2 Nights",
    route: "Arusha → Tarangire National Park → Ngorongoro Crater → Arusha",
    image: asset("/photos/young-elephant.jpg"),
    price: 1380,
    originalPrice: 1650,
    rating: 4.94,
    badge: "Weekend Escape",
    badgeColor: "bg-[#6B3A1F]",
    highlights: ["Perfect short trip for business travelers and short layovers", "Dense wildlife encounters in two premier national parks", "Convenient start and end in Arusha"],
    includes: [
      "Private 4x4 Safari Land Cruiser with pop-up roof",
      "2 nights full-board accommodation in comfortable lodges",
      "All park entry and Ngorongoro Crater service fees",
      "Professional English-speaking driver-guide",
      "Bottled mineral water and picnic lunches",
    ],
    itinerary: [
      { day: 1, title: "Arusha to Tarangire National Park", desc: "Depart Arusha at 8:00 AM for a full day of game viewing in Tarangire, famous for its baobab trees and elephant families." },
      { day: 2, title: "The Ngorongoro Crater Descent", desc: "Early morning descent into the crater caldera. Explore the Lerai forest, Lake Magadi, and open savannah." },
      { day: 3, title: "Cultural Village Visit & Return to Arusha", desc: "Morning visit to a local Maasai cultural boma or artisan market, followed by return drive to Arusha." },
    ],
  },
];


const CATEGORIES = ["All packages", "Northern Circuit", "Bush & Beach", "Mountain Treks", "Southern Circuit"] as const;

const ArrowOut = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
    <path d="M5 19 19 5M5 5h14v14" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function PackagesSection({ moreHref, moreLabel, hideHeading }: Readonly<{ moreHref?: string; moreLabel?: string; hideHeading?: boolean }>) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All packages");
  const [activePackage, setActivePackage] = useState<PackageItem | null>(null);
  const [page, setPage] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activePackage) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePackage(null);
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePackage]);

  const filtered = selectedCategory === "All packages"
    ? PACKAGES
    : PACKAGES.filter(p => p.category === selectedCategory);

  // The carousel scrolls one card at a time, like the reference slider.
  const scrollToCard = useCallback((index: number) => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const card = viewport.querySelectorAll<HTMLElement>("[data-card]")[index];
    if (card) {
      viewport.scrollTo({ left: card.offsetLeft - viewport.offsetLeft, behavior: "smooth" });
    }
    setPage(index);
  }, []);

  // Switching filter rewinds the carousel. Done here rather than in an effect
  // so it is one render, not a render followed by a correcting one.
  const chooseCategory = (cat: string) => {
    setSelectedCategory(cat);
    setPage(0);
    viewportRef.current?.scrollTo({ left: 0 });
  };

  return (
    <section className="wtp-section" id="packages">
      <div className="wtp-section-inner">
        {!hideHeading && (
          <SectionHeading
            kicker="Tanzania, your way"
            title="Safari packages & expeditions"
            lede="Every itinerary is calibrated by our Arusha team for realistic drive times, the best wildlife hours and a clear day-by-day programme, with accommodation and meals written in."
          />
        )}

        <div className="wtp-chips">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => chooseCategory(cat)}
              className={`wtp-chip${selectedCategory === cat ? " is-active" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="wtp-carousel">
          <button
            type="button"
            className="wtp-arrow wtp-arrow--prev"
            onClick={() => scrollToCard(Math.max(0, page - 1))}
            disabled={page === 0}
            aria-label="Previous package"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7}>
              <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="wtp-carousel-viewport" ref={viewportRef}>
            <div className="wtp-carousel-track" data-total={filtered.length}>
              {filtered.map(pkg => (
                <article key={pkg.id} className="wtp-card" data-card>
                  <div className="wtp-card-meta">
                    <div className="wtp-card-place">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                        <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" strokeLinejoin="round" />
                        <circle cx="12" cy="10" r="2.5" />
                      </svg>
                      <span>{pkg.category}</span>
                    </div>
                    <div className="wtp-card-duration">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span>{pkg.duration}</span>
                    </div>
                  </div>

                  <div className="wtp-card-photo">
                    <img src={pkg.image} alt={pkg.name} loading="lazy" />
                    <div className="wtp-card-shade" />
                    <span className="wtp-card-badge">{pkg.badge}</span>
                    <h3>{pkg.name}</h3>
                  </div>

                  <div className="wtp-card-body">
                    <div className="wtp-card-row">
                      <p className="wtp-card-caption">Starting from</p>
                      <p className="wtp-card-price">
                        From USD {pkg.price.toLocaleString()} <small>per person</small>
                      </p>
                    </div>

                    <p className="wtp-card-text">{SUMMARIES[pkg.id]}</p>

                    <div className="wtp-card-route">
                      <p className="wtp-card-caption">Journey highlights</p>
                      <p className="wtp-card-route-list">
                        {pkg.route.split("→").map((leg, i) => (
                          <span key={leg}>
                            {i > 0 && <span style={{ margin: "0 .35rem", color: "var(--wtp-earth)" }}>·</span>}
                            {leg.trim()}
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>

                  <button type="button" className="wtp-card-foot" onClick={() => setActivePackage(pkg)}>
                    <span>View full itinerary</span>
                    <ArrowOut />
                  </button>
                </article>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="wtp-arrow wtp-arrow--next"
            onClick={() => scrollToCard(Math.min(filtered.length - 1, page + 1))}
            disabled={page >= filtered.length - 1}
            aria-label="Next package"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7}>
              <path d="m9 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="wtp-dots">
            {filtered.map((pkg, i) => (
              <button
                key={pkg.id}
                type="button"
                className={`wtp-dot${page === i ? " is-active" : ""}`}
                onClick={() => scrollToCard(i)}
                aria-label={`Show package ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="wtp-action">
          <a {...inquiryLink("a tailor-made itinerary")} className="wtp-btn wtp-btn--lg">
            Plan a tailor-made journey
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        <SectionMore href={moreHref} label={moreLabel} />

        {/* Day-by-day itinerary dialog */}
        {activePackage && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
            style={{ background: "rgba(48, 40, 32, 0.55)", backdropFilter: "blur(4px)" }}
            onClick={() => setActivePackage(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="itinerary-modal-title"
          >
            <div
              onClick={e => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden"
              style={{
                background: "var(--wtp-surface)",
                border: "1px solid var(--wtp-line)",
                borderRadius: 8,
                boxShadow: "0 24px 60px rgba(84,32,6,.28)",
              }}
            >
              <div
                className="flex items-start justify-between gap-4 shrink-0"
                style={{ padding: "22px 24px", borderBottom: "1px solid var(--wtp-line)", background: "var(--wtp-bg)" }}
              >
                <div>
                  <p className="wtp-card-caption">
                    {activePackage.category} · {activePackage.duration}
                  </p>
                  <h3
                    id="itinerary-modal-title"
                    style={{
                      margin: "9px 0 0",
                      color: "var(--wtp-primary)",
                      fontFamily: "var(--font-heading)",
                      fontSize: 16,
                      fontWeight: 800,
                      lineHeight: 1.4,
                      letterSpacing: "0.8px",
                      textTransform: "uppercase",
                    }}
                  >
                    {activePackage.name}
                  </h3>
                  <p className="wtp-card-route-list" style={{ minHeight: 0 }}>{activePackage.route}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePackage(null)}
                  aria-label="Close itinerary"
                  className="grid place-items-center shrink-0 cursor-pointer"
                  style={{
                    width: 36,
                    height: 36,
                    border: "1px solid var(--wtp-line)",
                    borderRadius: "50%",
                    background: "#fff",
                    color: "var(--wtp-primary)",
                  }}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="overflow-y-auto flex-1" style={{ padding: "24px" }}>
                <p className="wtp-card-caption">What is included</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 mt-3 mb-8">
                  {activePackage.includes.map(inc => (
                    <div key={inc} className="flex items-start gap-2.5">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        style={{ width: 14, height: 14, flex: "0 0 14px", marginTop: 4, color: "var(--wtp-secondary)" }}
                      >
                        <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span
                        style={{
                          color: "var(--wtp-text)",
                          fontFamily: "var(--font-heading)",
                          fontSize: 11.5,
                          lineHeight: 1.7,
                        }}
                      >
                        {inc}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="wtp-card-caption">Day by day</p>
                <div className="mt-4">
                  {activePackage.itinerary.map((day, idx) => {
                    const isLast = idx === activePackage.itinerary.length - 1;
                    return (
                      <div key={day.day} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <span
                            className="grid place-items-center shrink-0"
                            style={{
                              width: 30,
                              height: 30,
                              background: "var(--wtp-primary)",
                              color: "#fff",
                              fontFamily: "var(--font-heading)",
                              fontSize: 10,
                              fontWeight: 800,
                            }}
                          >
                            {String(day.day).padStart(2, "0")}
                          </span>
                          {!isLast && <span style={{ width: 1, flex: 1, background: "var(--wtp-line-strong)", margin: "6px 0" }} />}
                        </div>
                        <div style={{ paddingBottom: isLast ? 0 : 22 }}>
                          <h5
                            style={{
                              margin: 0,
                              color: "var(--wtp-primary)",
                              fontFamily: "var(--font-heading)",
                              fontSize: 12,
                              fontWeight: 800,
                              letterSpacing: "0.6px",
                              textTransform: "uppercase",
                              lineHeight: 1.5,
                            }}
                          >
                            {day.title}
                          </h5>
                          <p
                            style={{
                              margin: "7px 0 0",
                              color: "var(--wtp-text)",
                              fontFamily: "var(--font-heading)",
                              fontSize: 11.5,
                              lineHeight: 1.85,
                            }}
                          >
                            {day.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div
                className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0"
                style={{ padding: "18px 24px", borderTop: "1px solid var(--wtp-line)", background: "var(--wtp-bg)" }}
              >
                <div>
                  <p className="wtp-card-caption">Starting from</p>
                  <p className="wtp-card-price">
                    From USD {activePackage.price.toLocaleString()} <small>per person</small>
                  </p>
                </div>
                <div className="flex gap-2.5">
                  <button type="button" onClick={() => setActivePackage(null)} className="wtp-btn wtp-btn--ghost">
                    Close
                  </button>
                  <a
                    {...inquiryLink(`the ${activePackage.name} package`)}
                    onClick={() => {
                      inquiryLink(`the ${activePackage.name} package`).onClick?.();
                      setActivePackage(null);
                    }}
                    className="wtp-btn"
                  >
                    Enquire about this trip
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
