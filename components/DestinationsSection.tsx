"use client";
import { useState } from "react";
import { asset } from "@/lib/basePath";
import { inquiryLink } from "@/lib/features";
import SectionHeading from "@/components/SectionHeading";

const CATEGORIES = ["All", "Northern Circuit", "Southern Circuit", "Islands & Coast", "Mountains"];

const DESTINATIONS = [
  {
    id: 1,
    name: "Serengeti National Park",
    circuit: "Northern Circuit",
    region: "Mara & Simiyu, Tanzania",
    image: asset("/photos/leopard-and-cub.jpg"),
    rating: 4.98,
    reviews: 3840,
    price: 2890,
    tag: "Iconic Migration",
    tagColor: "bg-[#B8722E]",
    bestSeason: "July–Oct (River Crossings) | Jan–Mar (Calving)",
    wildlife: "Wildebeest Migration, Lions, Leopards, Cheetahs, Hyenas",
    desc: "14,763 km² of untamed golden plains. Witness two million wildebeest brave crocodile-infested rivers and track legendary predator prides across granite kopjes.",
  },
  {
    id: 2,
    name: "Ngorongoro Crater",
    circuit: "Northern Circuit",
    region: "Arusha Region, Tanzania",
    image: asset("/photos/elephant-close.jpg"),
    rating: 4.97,
    reviews: 2950,
    price: 2450,
    tag: "UNESCO 8th Wonder",
    tagColor: "bg-[#1F5C3A]",
    bestSeason: "Year-Round Prime Game Viewing",
    wildlife: "Black Rhinos, Big Tusker Elephants, Hippo Pools, Flamingos",
    desc: "The world's largest unbroken volcanic caldera. A 600-meter deep sanctuary sheltering 25,000 large mammals and the rarest black rhinos in East Africa.",
  },
  {
    id: 3,
    name: "Tarangire National Park",
    circuit: "Northern Circuit",
    region: "Manyara Region, Tanzania",
    image: asset("/photos/elephant-herd.jpg"),
    rating: 4.88,
    reviews: 1420,
    price: 1850,
    tag: "Elephant Haven",
    tagColor: "bg-[#B8722E]",
    bestSeason: "June–November (Dry Season Gathering)",
    wildlife: "300+ Elephant Herds, Tree Leopards, Pythons, 550 Bird Species",
    desc: "Famous for colossal thousand-year-old baobab trees and the largest elephant herds on earth gathering along the life-giving Tarangire River.",
  },
  {
    id: 4,
    name: "Mount Kilimanjaro (5,895m)",
    circuit: "Mountains",
    region: "Kilimanjaro Region, Tanzania",
    image: asset("/freepik__a-shirtless-male-hiker-standing-on-a-rocky-cliff-e__42742.png"),
    rating: 4.96,
    reviews: 2180,
    price: 2780,
    tag: "Roof of Africa",
    tagColor: "bg-[#6B3A1F]",
    bestSeason: "Jan–March & June–October (Clear Skies)",
    wildlife: "Colobus Monkeys, Alpine Raptors, Giant Senecio Flora",
    desc: "The highest free-standing mountain on Earth. Journey through five distinct ecological climate zones from equatorial rainforest to eternal glacial summit.",
  },
  {
    id: 5,
    name: "Zanzibar Archipelago",
    circuit: "Islands & Coast",
    region: "Unguja & Pemba, Tanzania",
    image: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=800&q=80",
    rating: 4.93,
    reviews: 4610,
    price: 1490,
    tag: "Turquoise Spice Isle",
    tagColor: "bg-[#1F5C3A]",
    bestSeason: "June–October & December–March",
    wildlife: "Dolphins, Green Sea Turtles, Red Colobus Monkeys",
    desc: "Powder-white sand beaches, coral reefs at Mnemba Atoll, historic Stone Town UNESCO alleyways, and organic vanilla and clove plantations.",
  },
  {
    id: 6,
    name: "Nyerere National Park (Selous)",
    circuit: "Southern Circuit",
    region: "Pwani & Morogoro, Tanzania",
    image: asset("/photos/caracal.jpg"),
    rating: 4.91,
    reviews: 860,
    price: 2100,
    tag: "Untamed Riverlands",
    tagColor: "bg-[#6B3A1F]",
    bestSeason: "July–November (Best Boat & Walk Safaris)",
    wildlife: "African Wild Dogs, Rufiji Crocodiles, Hippo Pods, Lions",
    desc: "Africa's greatest raw wilderness. Experience sunset boat safaris on the Rufiji River and authentic walking safaris on foot alongside armed rangers.",
  },
];

export default function DestinationsSection({ hideHeading }: Readonly<{ hideHeading?: boolean }>) {
  const [category, setCategory] = useState("All");

  const filtered = category === "All"
    ? DESTINATIONS
    : DESTINATIONS.filter(d => d.circuit === category);

  return (
    <section className="wtp-section" id="destinations">
      <div className="wtp-section-inner">
        {!hideHeading && (
          <SectionHeading
            kicker="Northern Tanzania and beyond"
            title="Where your journey can take you"
            lede="From the Serengeti plains and the Ngorongoro Crater to the glaciers of Kilimanjaro and the reefs of Zanzibar — the places we know best, and when to be there."
          />
        )}

        <div className="wtp-chips">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`wtp-chip${category === cat ? " is-active" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-9">
          {filtered.map(dest => (
            <article key={dest.id} className="wtp-card">
              <div className="wtp-card-meta">
                <div className="wtp-card-place">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                    <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" strokeLinejoin="round" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  <span>{dest.region}</span>
                </div>
                <div className="wtp-card-duration">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                    <path d="m12 3 2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.4l6-.8L12 3Z" strokeLinejoin="round" />
                  </svg>
                  <span>{dest.rating.toFixed(2)}</span>
                </div>
              </div>

              <div className="wtp-card-photo">
                <img src={dest.image} alt={dest.name} loading="lazy" />
                <div className="wtp-card-shade" />
                <span className="wtp-card-badge">{dest.tag}</span>
                <h3>{dest.name}</h3>
              </div>

              <div className="wtp-card-body">
                <div className="wtp-card-row">
                  <p className="wtp-card-caption">Journeys from</p>
                  <p className="wtp-card-price">
                    USD {dest.price.toLocaleString()} <small>per person</small>
                  </p>
                </div>

                <p className="wtp-card-text">{dest.desc}</p>

                <div className="wtp-card-route">
                  <p className="wtp-card-caption">Best season</p>
                  <p className="wtp-card-route-list" style={{ minHeight: 0 }}>{dest.bestSeason}</p>
                </div>

                <div className="wtp-card-route" style={{ marginTop: 14 }}>
                  <p className="wtp-card-caption">What you may see</p>
                  <p className="wtp-card-route-list">{dest.wildlife}</p>
                </div>
              </div>

              <a {...inquiryLink(dest.name)} className="wtp-card-foot">
                <span>Plan a trip here</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
                  <path d="M5 19 19 5M5 5h14v14" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
