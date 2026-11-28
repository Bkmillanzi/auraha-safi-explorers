"use client";
import SectionHeading from "@/components/SectionHeading";
import { asset } from "@/lib/basePath";
import SectionMore from "@/components/SectionMore";
import { inquiryLink } from "@/lib/features";

const STYLES = [
  {
    title: "Luxury tented lodges",
    subtitle: "Wilderness immersion with five-star ease",
    description: "Fine dining under acacia canopies, private plunge pools, four-poster beds and sunset drinks overlooking an active waterhole in the Serengeti.",
    image: asset("/photos/riverside-banda.jpg"),
    features: ["Butler service & fine dining", "En-suite hot showers", "Eco-solar luxury camps"],
    tag: "Conscious luxury",
    place: "Serengeti",
  },
  {
    title: "Mid-range comfort lodges",
    subtitle: "Authentic safari charm, outstanding value",
    description: "Hand-picked boutique lodges and permanent tented camps with warm Swahili hospitality, swimming pools, excellent meals and prime park access.",
    image: asset("/photos/game-drive-elephants.jpg"),
    features: ["Private en-suite rooms", "Rift Valley & plains views", "Family-friendly"],
    tag: "Most popular",
    place: "Northern circuit",
  },
  {
    title: "Bush-to-beach combinations",
    subtitle: "Big Five plains meet the Indian Ocean",
    description: "Follow the Great Migration across the Serengeti, then fly straight to Zanzibar for spice tours, reef snorkelling at Mnemba Atoll and dhow sailing.",
    image: asset("/photos/giraffe-lakeside.jpg"),
    features: ["Seamless bush flights", "Stone Town heritage walks", "White sand beaches"],
    tag: "Signature journey",
    place: "Serengeti & Zanzibar",
  },
  {
    title: "Kilimanjaro climbing",
    subtitle: "The Roof of Africa, 5,895 m",
    description: "Guided expeditions on high-acclimatisation routes such as Lemosho and Machame, with wilderness medical kits, pulse oximeters and fair-wage crews.",
    image: asset("/freepik__a-shirtless-male-hiker-standing-on-a-rocky-cliff-e__42742.png"),
    features: ["92%+ summit profile", "Wilderness first responders", "Four-season tents"],
    tag: "Bucket list",
    place: "Mount Kilimanjaro",
  },
];

export default function SafariStylesSection({ moreHref, moreLabel, hideHeading }: Readonly<{ moreHref?: string; moreLabel?: string; hideHeading?: boolean }>) {
  return (
    <section className="wtp-section" id="safari-styles">
      <div className="wtp-section-inner">
        {!hideHeading && (
          <SectionHeading
            kicker="Tanzania, your way"
            title="Choose your safari style"
            lede="Every traveller is different. Whether you want a lantern-lit luxury tent, the summit of Kilimanjaro or an easy-going family lodge, we build the journey around the way you like to travel."
          />
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-9">
          {STYLES.map(style => (
            <article key={style.title} className="wtp-card">
              <div className="wtp-card-meta">
                <div className="wtp-card-place">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                    <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" strokeLinejoin="round" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  <span>{style.place}</span>
                </div>
                <div className="wtp-card-duration">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>{style.tag}</span>
                </div>
              </div>

              <div className="wtp-card-photo">
                <img src={style.image} alt={style.title} loading="lazy" />
                <div className="wtp-card-shade" />
                <h3>{style.title}</h3>
              </div>

              <div className="wtp-card-body">
                <div className="wtp-card-row">
                  <p className="wtp-card-caption">What it feels like</p>
                </div>
                <p className="wtp-card-text">{style.description}</p>

                <div className="wtp-card-route">
                  <p className="wtp-card-caption">{style.subtitle}</p>
                  <p className="wtp-card-route-list">
                    {style.features.map((feat, i) => (
                      <span key={feat}>
                        {i > 0 && <span style={{ margin: "0 .35rem", color: "var(--wtp-earth)" }}>·</span>}
                        {feat}
                      </span>
                    ))}
                  </p>
                </div>
              </div>

              <a {...inquiryLink(style.title)} className="wtp-card-foot">
                <span>Enquire about this style</span>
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
