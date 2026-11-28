"use client";
import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import SectionMore from "@/components/SectionMore";
import { inquiryLink } from "@/lib/features";
import { asset } from "@/lib/basePath";

type Stay = {
  name: string;
  region: Region;
  place: string;
  kind: string;
  description: string;
  /**
   * The picture on the card.
   *
   * Until a property sends us its own photographs, this is one of our own
   * pictures of the surrounding area and `areaPhoto` is true, which puts an
   * "Area photo" mark on the image and says so in the alt text. That is the
   * honest arrangement: the picture is ours to publish and nobody is told it
   * shows the lodge.
   *
   * When the property's own media pack arrives, drop the file into
   * public/photos/stays/, point `photo` at it and delete `areaPhoto`. Never
   * lift a picture from a booking site or the lodge's own website instead —
   * it is their copyright, and a reverse image search finding it here would
   * cost us more credibility than an unillustrated card ever could.
   */
  photo?: string;
  /** True while `photo` shows the region rather than the property itself. */
  areaPhoto?: boolean;
  /** What the area photo actually shows, for the alt text and the caption. */
  photoSubject?: string;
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
    photo: asset("/photos/riverside-banda.jpg"),
    areaPhoto: true,
    photoSubject: "A riverside camp banda in southern Tanzania",
  },
  {
    name: "Camp Lilac",
    region: "Southern Tanzania",
    place: "Mikumi",
    kind: "Tented camp",
    description:
      "A tented camp on the edge of Mikumi, used on our southern circuit itineraries as the base for a full day of game driving.",
    photo: asset("/photos/young-elephant.jpg"),
    areaPhoto: true,
    photoSubject: "A young elephant feeding near Mikumi",
  },
  {
    name: "Angalia Tented Camp",
    region: "Southern Tanzania",
    place: "Mikumi",
    kind: "Tented camp",
    description:
      "Built in traditional style a few kilometres from Mikumi, on the park boundary — close enough to hear the bush after dark.",
    photo: asset("/photos/elephant-herd.jpg"),
    areaPhoto: true,
    photoSubject: "An elephant family in the southern woodland",
  },
  {
    name: "Farm of Dreams Lodge",
    region: "Northern Tanzania",
    place: "Karatu",
    kind: "Lodge",
    description:
      "A lodge in the Gyekrum area just outside Karatu, with a pool and a restaurant, about an hour from the Ngorongoro crater rim.",
    photo: asset("/photos/giraffe-pair.jpg"),
    areaPhoto: true,
    photoSubject: "Giraffe on the plains of northern Tanzania",
  },
  {
    name: "Ngorongoro Coffee Lodge",
    region: "Northern Tanzania",
    place: "Karatu",
    kind: "Lodge",
    description:
      "A Karatu lodge set in the coffee country on the approach to Ngorongoro, a comfortable overnight before the crater descent.",
    photo: asset("/photos/caracal.jpg"),
    areaPhoto: true,
    photoSubject: "A caracal in the grass of the northern highlands",
  },
  {
    name: "Octagon Lodge",
    region: "Northern Tanzania",
    place: "Karatu",
    kind: "Lodge",
    description:
      "A garden lodge in Karatu with a pool and restaurant, roughly fifteen minutes from the Ngorongoro Conservation Area gate.",
    photo: asset("/photos/elephant-close.jpg"),
    areaPhoto: true,
    photoSubject: "An elephant on the Ngorongoro approach",
  },
  {
    name: "Moyo Luxury Camp",
    region: "Serengeti",
    place: "Serengeti",
    kind: "Luxury camp",
    description:
      "Luxury tents raised on wooden platforms, each with its own veranda, in the Seronera valley at the heart of the Serengeti.",
    photo: asset("/photos/leopard-and-cub.jpg"),
    areaPhoto: true,
    photoSubject: "A leopard and her cub in the Serengeti",
  },
  {
    name: "Tanzania Bush Camp",
    region: "Serengeti",
    place: "Serengeti",
    kind: "Luxury camp",
    description:
      "A wholly Tanzanian-owned and managed camp of a dozen tents in the central Serengeti, with a sister camp up on the Mara River.",
    photo: asset("/photos/game-drive-elephants.jpg"),
    areaPhoto: true,
    photoSubject: "Elephants seen from the cruiser in the Serengeti",
  },
  {
    name: "Serengeti Queen",
    region: "Serengeti",
    place: "Serengeti",
    kind: "Tented camp",
    description:
      "A Serengeti camp used on our migration itineraries, placed for early morning drives out onto the plains.",
    photo: asset("/photos/giraffe-lakeside.jpg"),
    areaPhoto: true,
    photoSubject: "A giraffe beside water on the Serengeti edge",
  },
  {
    name: "Under The Shade Hotel",
    region: "Arusha town",
    place: "Arusha",
    kind: "Town hotel",
    description:
      "A quiet town hotel in Arusha for the night before a safari or a climb, with space to sort kit and a proper breakfast.",
    photo: asset("/photos/stays/arusha-mount-meru.jpg"),
    areaPhoto: true,
    photoSubject: "Mount Meru rising over the Arusha region",
  },
  {
    name: "Planet Lodge",
    region: "Arusha town",
    place: "Arusha",
    kind: "Town lodge",
    description:
      "Garden cottages in Arusha, a short drive from the airport road — the usual arrival and briefing base on our northern trips.",
    photo: asset("/photos/warthog.jpg"),
    areaPhoto: true,
    photoSubject: "A warthog in the bush of the Arusha region",
  },
  {
    name: "Beach Holiday Lodge",
    region: "Arusha town",
    place: "Arusha",
    kind: "Town lodge",
    description:
      "A relaxed Arusha lodge for the first and last nights of a journey, when what matters most is a shower and a long sleep.",
    photo: asset("/photos/riverside-banda.jpg"),
    areaPhoto: true,
    photoSubject: "A shaded banda in the Arusha region",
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
                  <img
                    src={stay.photo}
                    alt={
                      stay.areaPhoto
                        ? `${stay.photoSubject}. Photograph of the area around ${stay.name}, not of the property itself.`
                        : stay.name
                    }
                    loading="lazy"
                  />
                ) : (
                  <span className="wtp-monogram" aria-hidden="true">{monogram(stay.name)}</span>
                )}
                <div className="wtp-card-shade" />
                {stay.areaPhoto && (
                  <span className="wtp-area-mark" title={`${stay.photoSubject} — a photograph of the area, not of ${stay.name}`}>
                    Area photo
                  </span>
                )}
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
