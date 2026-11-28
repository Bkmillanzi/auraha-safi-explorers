"use client";
import SectionHeading from "@/components/SectionHeading";
import { asset } from "@/lib/basePath";
import SectionMore from "@/components/SectionMore";
import { inquiryLink } from "@/lib/features";

const EXPERIENCES = [
  {
    id: 1,
    title: "Great Migration game drive",
    location: "Serengeti",
    image: asset("/photos/game-drive-elephants.jpg"),
    duration: "Full day",
    text: "A sunrise-to-dusk drive through the Seronera valley, following the herds and the predators that shadow them.",
    group: "2–6 guests",
  },
  {
    id: 2,
    title: "Kilimanjaro summit trek",
    location: "Kilimanjaro NP",
    image: asset("/freepik__a-shirtless-male-hiker-standing-on-a-rocky-cliff-e__42742.png"),
    duration: "7–9 days",
    text: "Climb through five climate zones to Uhuru Peak with a fair-wage mountain crew and a careful acclimatisation plan.",
    group: "2–8 guests",
  },
  {
    id: 3,
    title: "Zanzibar dhow sunset cruise",
    location: "Zanzibar",
    image: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=900&q=80",
    duration: "3 hours",
    text: "Sail out of Stone Town on a wooden dhow as the light goes gold over the channel, with fruit and fresh coconut aboard.",
    group: "2–10 guests",
  },
  {
    id: 4,
    title: "Ngorongoro crater day trip",
    location: "Arusha region",
    image: asset("/photos/elephant-close.jpg"),
    duration: "Full day",
    text: "An early start from Arusha, a descent onto the crater floor and a picnic lunch beside the hippo pool.",
    group: "2–7 guests",
  },
  {
    id: 5,
    title: "Maasai village visit",
    location: "Arusha",
    image: asset("/photos/caracal.jpg"),
    duration: "4 hours",
    text: "Time in a working boma with a local host: cattle, beadwork, song and an honest conversation about daily life.",
    group: "2–12 guests",
  },
];

export default function ExperiencesSection({ moreHref, moreLabel, hideHeading }: Readonly<{ moreHref?: string; moreLabel?: string; hideHeading?: boolean }>) {
  return (
    <section className="wtp-section wtp-section--surface" id="experiences">
      <div className="wtp-section-inner">
        {!hideHeading && (
          <SectionHeading
            kicker="Tanzania, your way"
            title="Day trips & short experiences"
            lede="Make the most of a spare day. Explore the hills around Arusha, step into the crater for a single unforgettable morning, or add a cultural afternoon to a longer journey."
          />
        )}

        <div className="wtp-scroll-x mt-9">
          {EXPERIENCES.map(exp => (
            <article key={exp.id} className="wtp-card shrink-0" style={{ width: 352, maxWidth: "86vw" }}>
              <div className="wtp-card-meta">
                <div className="wtp-card-place">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                    <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" strokeLinejoin="round" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  <span>{exp.location}</span>
                </div>
                <div className="wtp-card-duration">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>{exp.duration}</span>
                </div>
              </div>

              <div className="wtp-card-photo">
                <img src={exp.image} alt={exp.title} loading="lazy" />
                <div className="wtp-card-shade" />
                <h3>{exp.title}</h3>
              </div>

              <div className="wtp-card-body">
                <div className="wtp-card-row">
                  <p className="wtp-card-caption">Group size</p>
                  <p className="wtp-card-price">{exp.group}</p>
                </div>
                <p className="wtp-card-text">{exp.text}</p>
              </div>

              <a {...inquiryLink(exp.title)} className="wtp-card-foot">
                <span>Add this to my trip</span>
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
