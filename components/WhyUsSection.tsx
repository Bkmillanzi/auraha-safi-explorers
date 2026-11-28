"use client";
import SectionHeading from "@/components/SectionHeading";

const PILLARS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
        <path d="M12 3 4 6v5.5c0 4.6 3.3 8.3 8 9.5 4.7-1.2 8-4.9 8-9.5V6l-8-3Z" strokeLinejoin="round" />
        <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "AMREF Flying Doctors included",
    description: "Every traveller is covered for emergency aero-medical evacuation across Tanzania's remote national parks. Safety is not an optional extra.",
    badge: "Safety assured",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
        <path d="M3 16h18M5 16l1.6-5.2A2 2 0 0 1 8.5 9.4h7a2 2 0 0 1 1.9 1.4L19 16" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="7.5" cy="18" r="1.6" />
        <circle cx="16.5" cy="18" r="1.6" />
      </svg>
    ),
    title: "Custom 4x4 safari cruisers",
    description: "Modified Land Cruisers with pop-up photography roofs, guaranteed window seats, charging sockets, a 40 L fridge and proper binoculars.",
    badge: "The fleet standard",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
        <circle cx="12" cy="8" r="3.4" />
        <path d="M4.5 20a7.5 7.5 0 0 1 15 0" strokeLinecap="round" />
      </svg>
    ),
    title: "Native master guides",
    description: "TATO and KPSGA certified, born and raised here, with ten years or more in the field. Wildlife behaviourists, birders and warm Swahili hosts.",
    badge: "Local maestros",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
        <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" strokeLinejoin="round" />
        <path d="m9.5 13 5-5" strokeLinecap="round" />
      </svg>
    ),
    title: "Transparent, all-inclusive pricing",
    description: "No surprise fees at the gate. TANAPA permits, Ngorongoro crater vehicle fees, concession charges and 18% VAT are all written into the quote.",
    badge: "No hidden costs",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
        <path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.7-7 9-7 9Z" strokeLinejoin="round" />
      </svg>
    ),
    title: "Ethical mountain crews",
    description: "We follow KPAP fair-wage guidelines on Kilimanjaro and Meru: proper meals, warm gear, regulated load weights and fair pay for every porter.",
    badge: "KPAP aligned",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "A planner you can reach",
    description: "Direct WhatsApp contact with your safari designer in Arusha, from the first flight question to the last sunset in Zanzibar.",
    badge: "Personal touch",
  },
];

export default function WhyUsSection({ hideHeading }: Readonly<{ hideHeading?: boolean }>) {
  return (
    <section className="wtp-section wtp-section--surface" id="why-us">
      <div className="wtp-section-inner">
        {!hideHeading && (
          <SectionHeading
            kicker="The journey matters"
            title="Travel Tanzania with us"
            lede="In Swahili, raha safi means pure, untainted joy. We don't sell packages off a shelf — we plan seamless, safe and personal East African journeys, and we stand behind every detail of them."
          />
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-9">
          {PILLARS.map(pillar => (
            <div key={pillar.title} className="wtp-tile">
              <div className="wtp-tile-icon">{pillar.icon}</div>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
              <div className="wtp-tile-foot">{pillar.badge}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
