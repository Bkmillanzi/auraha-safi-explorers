"use client";
import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import SectionMore from "@/components/SectionMore";
import { inquiryLink } from "@/lib/features";

type Stay = {
  name: string;
  region: Region;
  place: string;
  kind: string;
  description: string;
  /**
   * A photograph of this property, under public/photos/stays/.
   *
   * Left undefined until we hold a picture we are allowed to publish. The card
   * then draws its monogram panel instead. Do not fill this with a generic
   * wildlife shot: a stock photo under a named third-party lodge is the fastest
   * way to make an honest operator look like a copy-and-paste site.
   */
  photo?: string;
};

const REGIONS = [
  "All stays",
  "Southern Tanzania",
  "Northern Tanzania",
  "Serengeti",
  "Arusha town",
] as const;

type Region = Exclude<(typeof REGIONS)[number], "All stays">;

const STAYS: Stay[] = [
  {
    name: "Camp Bastian",
    region: "Southern Tanzania",
    place: "Mikumi",
    kind: "Mid range",
    description:
      "A mid-range camp of cottages just outside Mikumi National Park, within easy reach of the gate for an early start on the plains.",
  },
  {
    name: "Camp Lilac",
    region: "Southern Tanzania",
    place: "Mikumi",
    kind: "Tented camp",
    description:
      "A tented camp on the edge of Mikumi, used on our southern circuit itineraries as the base for a full day of game driving.",
  },
  {
    name: "Angalia Tented Camp",
    region: "Southern Tanzania",
    place: "Mikumi",
    kind: "Tented camp",
    description:
      "Built in traditional style a few kilometres from Mikumi, on the park boundary — close enough to hear the bush after dark.",
  },
  {
    name: "Farm of Dreams Lodge",
    region: "Northern Tanzania",
    place: "Karatu",
    kind: "Lodge",
    description:
      "A lodge in the Gyekrum area just outside Karatu, with a pool and a restaurant, about an hour from the Ngorongoro crater rim.",
  },
  {
    name: "Ngorongoro Coffee Lodge",
    region: "Northern Tanzania",
    place: "Karatu",
    kind: "Lodge",
    description:
      "A Karatu lodge set in the coffee country on the approach to Ngorongoro, a comfortable overnight before the crater descent.",
  },
  {
    name: "Octagon Lodge",
    region: "Northern Tanzania",
    place: "Karatu",
    kind: "Lodge",
    description:
      "A garden lodge in Karatu with a pool and restaurant, roughly fifteen minutes from the Ngorongoro Conservation Area gate.",
  },
  {
    name: "Moyo Luxury Camp",
    region: "Serengeti",
    place: "Serengeti",
    kind: "Luxury camp",
    description:
      "Luxury tents raised on wooden platforms, each with its own veranda, in the Seronera valley at the heart of the Serengeti.",
  },
  {
    name: "Tanzania Bush Camp",
    region: "Serengeti",
    place: "Serengeti",
    kind: "Luxury camp",
    description:
      "A wholly Tanzanian-owned and managed camp of a dozen tents in the central Serengeti, with a sister camp up on the Mara River.",
  },
  {
    name: "Serengeti Queen",
    region: "Serengeti",
    place: "Serengeti",
    kind: "Tented camp",
    description:
      "A Serengeti camp used on our migration itineraries, placed for early morning drives out onto the plains.",
  },
  {
    name: "Under The Shade Hotel",
    region: "Arusha town",
    place: "Arusha",
    kind: "Town hotel",
    description:
      "A quiet town hotel in Arusha for the night before a safari or a climb, with space to sort kit and a proper breakfast.",
  },
  {
    name: "Planet Lodge",
    region: "Arusha town",
    place: "Arusha",
    kind: "Town lodge",
    description:
      "Garden cottages in Arusha, a short drive from the airport road — the usual arrival and briefing base on our northern trips.",
  },
  {
    name: "Beach Holiday Lodge",
    region: "Arusha town",
    place: "Arusha",
    kind: "Town lodge",
    description:
      "A relaxed Arusha lodge for the first and last nights of a journey, when what matters most is a shower and a long sleep.",
  },
];

/** Initials for the monogram panel: "Farm of Dreams Lodge" becomes "FD". */
function monogram(name: string) {
  const skip = new Set(["of", "the", "and"]);
  return name
    .split(" ")
    .filter(word => !skip.has(word.toLowerCase()))
    .slice(0, 2)
    .map(word => word[0])
    .join("");
}

export default function AccommodationSection({
  moreHref,
  moreLabel,
  hideHeading,
}: Readonly<{ moreHref?: string; moreLabel?: string; hideHeading?: boolean }>) {
  const [region, setRegion] = useState<string>("All stays");

  const filtered = region === "All stays" ? STAYS : STAYS.filter(s => s.region === region);

  return (
    <section className="wtp-section" id="accommodation">
      <div className="wtp-section-inner">
        {!hideHeading && (
          <SectionHeading
            kicker="Stay beautifully in the wild"
            title="Where the day becomes a memory"
            lede="From canvas hideaways to restful garden lodges, your stay is part of the story. These are the camps and lodges we book most often, chosen for where they put you at dawn."
          />
        )}

        <div className="wtp-chips">
          {REGIONS.map(r => (
            <button
              key={r}
              type="button"
              onClick={() => setRegion(r)}
              className={`wtp-chip${region === r ? " is-active" : ""}`}
            >
              {r}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-9">
          {filtered.map(stay => (
            <article key={stay.name} className="wtp-card">
              <div className="wtp-card-meta">
                <div className="wtp-card-place">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                    <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" strokeLinejoin="round" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  <span>{stay.place}</span>
                </div>
                <div className="wtp-card-duration">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                    <path d="M4 20v-9l8-5 8 5v9" strokeLinejoin="round" />
                    <path d="M9 20v-5h6v5" strokeLinejoin="round" />
                  </svg>
                  <span>{stay.kind}</span>
                </div>
              </div>

              <div className={`wtp-card-photo${stay.photo ? "" : " wtp-card-photo--monogram"}`}>
                {stay.photo ? (
                  <img src={stay.photo} alt={stay.name} loading="lazy" />
                ) : (
                  <span className="wtp-monogram" aria-hidden="true">{monogram(stay.name)}</span>
                )}
                <div className="wtp-card-shade" />
                <h3>{stay.name}</h3>
              </div>

              <div className="wtp-card-body">
                <div className="wtp-card-row">
                  <p className="wtp-card-caption">{stay.region}</p>
                </div>
                <p className="wtp-card-text">{stay.description}</p>
              </div>

              <a {...inquiryLink(`a stay at ${stay.name}`)} className="wtp-card-foot">
                <span>Enquire about this stay</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                  <path d="M5 19 19 5M5 5h14v14" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </article>
          ))}
        </div>

        <SectionMore href={moreHref} label={moreLabel} />
      </div>
    </section>
  );
}
