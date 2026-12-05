"use client";

import { asset } from "@/lib/basePath";
import PillarIcon from "@/components/PillarIcon";
import type { ListSpec } from "@/lib/adminSchema";

/**
 * What a row will look like on the site.
 *
 * These reuse the site's own `.wtp-*` classes rather than imitating them, so
 * the preview is the real card: change the stylesheet and this follows.
 */

type Row = Record<string, unknown>;

const str = (row: Row, key: string) => (row[key] as string) ?? "";

function Pin() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function Clock() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
      <path d="M5 19 19 5M5 5h14v14" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function monogram(name: string) {
  const skip = new Set(["of", "the", "and"]);
  return name
    .split(" ")
    .filter(w => !skip.has(w.toLowerCase()))
    .slice(0, 2)
    .map(w => w[0])
    .join("");
}

export default function Preview({
  kind,
  row,
  staged,
}: Readonly<{ kind: ListSpec["preview"]; row: Row; staged: Record<string, string> }>) {
  const pic = (key: string) => {
    const path = str(row, key);
    if (!path) return "";
    return staged[path] ?? asset(path);
  };

  if (kind === "none") return null;

  if (kind === "faq") {
    return (
      <div className="wtp-accordion-item is-open">
        <div className="wtp-accordion-trigger">
          <span className="wtp-accordion-index">01</span>
          <span className="wtp-accordion-question">{str(row, "q") || "Your question"}</span>
          <span className="wtp-accordion-sign"><Arrow /></span>
        </div>
        {str(row, "a") && <div className="wtp-accordion-panel">{str(row, "a")}</div>}
      </div>
    );
  }

  if (kind === "stat") {
    return (
      <div style={{ background: "var(--wtp-primary)", padding: "34px 18px", textAlign: "center" }}>
        <div style={{ color: "var(--wtp-secondary)", fontFamily: "var(--font-heading)", fontSize: 38, fontWeight: 800, lineHeight: 1.1 }}>
          {Number(row.value ?? 0).toLocaleString()}
          {str(row, "suffix")}
        </div>
        <p style={{ margin: "10px 0 0", color: "rgba(255,255,255,.76)", fontFamily: "var(--font-heading)", fontSize: 10, fontWeight: 800, letterSpacing: "1.8px", textTransform: "uppercase" }}>
          {str(row, "label") || "What it counts"}
        </p>
      </div>
    );
  }

  if (kind === "tile") {
    return (
      <div className="wtp-tile">
        <div className="wtp-tile-icon"><PillarIcon name={str(row, "icon")} /></div>
        <h3>{str(row, "title") || "Heading"}</h3>
        <p>{str(row, "description")}</p>
        <div className="wtp-tile-foot">{str(row, "badge")}</div>
      </div>
    );
  }

  if (kind === "quote") {
    return (
      <article className="wtp-card">
        <div className="wtp-card-photo" style={{ height: 160 }}>
          {pic("image") && <img src={pic("image")} alt="" />}
          <div className="wtp-card-shade" />
          <h3>{str(row, "destination")}</h3>
        </div>
        <div className="wtp-card-body">
          <div className="wtp-card-row">
            <p className="wtp-card-caption">Traveller story</p>
            <p className="wtp-card-price">★★★★★</p>
          </div>
          <blockquote style={{ margin: "13px 0 0", fontFamily: "var(--font-heading)", fontSize: 12, lineHeight: 1.9 }}>
            {str(row, "quote")}
          </blockquote>
          <div className="flex items-center gap-3" style={{ paddingTop: 20 }}>
            <span className="grid place-items-center" style={{ width: 40, height: 40, borderRadius: "50%", border: "1px solid var(--wtp-secondary)", color: "var(--wtp-primary)", fontFamily: "var(--font-heading)", fontSize: 12, fontWeight: 800 }}>
              {monogram(str(row, "name") || "A")}
            </span>
            <div>
              <p style={{ margin: 0, color: "var(--wtp-primary)", fontFamily: "var(--font-heading)", fontSize: 11, fontWeight: 800, letterSpacing: "1px", textTransform: "uppercase" }}>
                {str(row, "name")}
              </p>
              <p style={{ margin: "3px 0 0", color: "var(--wtp-earth)", fontFamily: "var(--font-heading)", fontSize: 10 }}>
                {str(row, "role")}
              </p>
            </div>
          </div>
        </div>
      </article>
    );
  }

  if (kind === "stay") {
    const photo = pic("photo");
    const name = str(row, "name") || "New lodge";
    return (
      <article className="wtp-card">
        <div className="wtp-card-meta">
          <div className="wtp-card-place"><Pin /><span>{str(row, "place") || "Place"}</span></div>
          <div className="wtp-card-duration">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
              <path d="M4 20v-9l8-5 8 5v9" strokeLinejoin="round" />
              <path d="M9 20v-5h6v5" strokeLinejoin="round" />
            </svg>
            <span>{str(row, "kind") || "Lodge"}</span>
          </div>
        </div>
        <div className={`wtp-card-photo${photo ? "" : " wtp-card-photo--monogram"}`}>
          {photo ? <img src={photo} alt="" /> : <span className="wtp-monogram">{monogram(name)}</span>}
          <div className="wtp-card-shade" />
          {row.areaPhoto ? <span className="wtp-area-mark">Area photo</span> : null}
          <h3>{name}</h3>
        </div>
        <div className="wtp-card-body">
          <div className="wtp-card-row"><p className="wtp-card-caption">{str(row, "region")}</p></div>
          <p className="wtp-card-text">{str(row, "description")}</p>
        </div>
        <div className="wtp-card-foot"><span>Enquire about this stay</span><Arrow /></div>
      </article>
    );
  }

  // the general card: packages, styles, day trips, destinations
  const photo = pic("image");
  const title = str(row, "name") || str(row, "title") || "Untitled";
  const place = str(row, "place") || str(row, "location") || str(row, "category") || str(row, "region");
  const badgeRight = str(row, "duration") || str(row, "tag") || str(row, "kind");
  const body = str(row, "summary") || str(row, "description") || str(row, "text") || str(row, "desc");
  const price = row.price ? `From USD ${Number(row.price).toLocaleString()}` : str(row, "group") || str(row, "subtitle");

  return (
    <article className="wtp-card">
      <div className="wtp-card-meta">
        <div className="wtp-card-place"><Pin /><span>{place || "Place"}</span></div>
        {badgeRight && <div className="wtp-card-duration"><Clock /><span>{badgeRight}</span></div>}
      </div>
      <div className="wtp-card-photo">
        {photo ? <img src={photo} alt="" /> : <div className="adm-image-empty" style={{ height: "100%" }}>No picture yet</div>}
        <div className="wtp-card-shade" />
        {str(row, "badge") && <span className="wtp-card-badge">{str(row, "badge")}</span>}
        <h3>{title}</h3>
      </div>
      <div className="wtp-card-body">
        <div className="wtp-card-row">
          <p className="wtp-card-caption">{row.price ? "Starting from" : "About"}</p>
          {price && <p className="wtp-card-price">{price}</p>}
        </div>
        <p className="wtp-card-text">{body}</p>
      </div>
      <div className="wtp-card-foot"><span>View full itinerary</span><Arrow /></div>
    </article>
  );
}
