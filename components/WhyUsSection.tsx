"use client";
import SectionHeading from "@/components/SectionHeading";
import PillarIcon from "@/components/PillarIcon";
import content from "@/content/why-us.json";
import type { Pillar } from "@/content/types";

const items = content.items as Pillar[];

export default function WhyUsSection({ hideHeading }: Readonly<{ hideHeading?: boolean }>) {
  return (
    <section className="wtp-section wtp-section--surface" id="why-us">
      <div className="wtp-section-inner">
        {!hideHeading && (
          <SectionHeading
          kicker={content.kicker}
          title={content.title}
          lede={content.lede}
        />
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-9">
          {items.map(pillar => (
            <div key={pillar.title} className="wtp-tile">
              <div className="wtp-tile-icon"><PillarIcon name={pillar.icon} /></div>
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
