/**
 * What the editor at /admin can change, and how each field is presented.
 *
 * This is the single description of the site's editable surface. The editor
 * builds its entire interface from it — add a field here and an input for it
 * appears, with no other change. Keep it in step with `content/types.ts`,
 * which is the same contract expressed for the compiler.
 *
 * Layout, colours and typography are deliberately absent. The design is fixed
 * so that a content edit cannot break it.
 */

import { ICON_KEYS } from "@/components/PillarIcon";

/**
 * Does saving publish by itself?
 *
 * False while GitHub Actions is unavailable: a save still records the change
 * safely, but someone has to run `npm run deploy` for it to reach the site.
 * Set this back to true the moment CI runs again — and not before, because the
 * client reads whatever it says here and plans their day around it.
 */
export const PUBLISH_IS_AUTOMATIC = false;

export const SAVED_MESSAGE = PUBLISH_IS_AUTOMATIC
  ? "Saved. The site rebuilds itself and the change appears in a couple of minutes."
  : "Saved, and your change is safely recorded. It appears on the live site once it is published — let your developer know, or it goes out with the next update.";

export type Field =
  | { kind: "text"; key: string; label: string; help?: string; placeholder?: string }
  | { kind: "textarea"; key: string; label: string; rows?: number; help?: string }
  | { kind: "number"; key: string; label: string; help?: string }
  | { kind: "image"; key: string; label: string; help?: string }
  | { kind: "select"; key: string; label: string; options: readonly string[]; help?: string }
  | { kind: "toggle"; key: string; label: string; help?: string }
  | { kind: "stringList"; key: string; label: string; itemLabel: string; help?: string }
  | { kind: "paragraphs"; key: string; label: string; help?: string };

export type ListSpec = {
  key: string;
  label: string;
  /** Which field to show as the row's name in the list. */
  titleKey: string;
  /** How a row previews on the right: the real card, or a simpler shape. */
  preview: "card" | "stay" | "faq" | "stat" | "quote" | "tile" | "none";
  addLabel: string;
  /** A new row starts from this. */
  blank: Record<string, unknown>;
  fields: Field[];
};

export type SectionSchema = {
  id: string;
  title: string;
  /** What this is on the live site, in the client's words. */
  blurb: string;
  /** Where it shows up, so they know what they are about to change. */
  where: string;
  fields: Field[];
  list?: ListSpec;
};

const INTRO_FIELDS: Field[] = [
  { kind: "text", key: "kicker", label: "Small line above the heading", help: "Shown in olive capitals, letter-spaced." },
  { kind: "text", key: "title", label: "Heading" },
  { kind: "textarea", key: "lede", label: "Introduction", rows: 3, help: "One short paragraph under the heading. Leave empty to hide it." },
];

export const SECTIONS: SectionSchema[] = [
  {
    id: "site",
    title: "Contact & brand",
    blurb: "Your name, phone number, email and the badges in the footer.",
    where: "Every page — header, footer and every enquiry button.",
    fields: [
      { kind: "text", key: "brand", label: "Business name" },
      { kind: "text", key: "wordmarkTop", label: "Logo text, first line" },
      { kind: "text", key: "wordmarkBottom", label: "Logo text, second line" },
      { kind: "text", key: "phone", label: "Phone number", help: "Shown in the header and footer exactly as you type it." },
      { kind: "text", key: "whatsapp", label: "WhatsApp link", help: "Starts with https://wa.me/ then the number, no spaces or plus sign." },
      { kind: "text", key: "email", label: "Email address" },
      { kind: "text", key: "location", label: "Where you are based" },
      { kind: "text", key: "headerCtaLabel", label: "Header button text" },
      { kind: "textarea", key: "blurb", label: "Footer paragraph", rows: 4 },
      { kind: "stringList", key: "accreditations", label: "Badges in the footer", itemLabel: "Badge" },
    ],
  },
  {
    id: "hero",
    title: "Home banner",
    blurb: "The full-screen picture and headline at the top of the home page.",
    where: "Home page, above everything else.",
    fields: [
      { kind: "text", key: "eyebrow", label: "Small line above the headline" },
      { kind: "stringList", key: "titleLines", label: "Headline", itemLabel: "Line", help: "Each line breaks onto its own row. Two lines reads best." },
      { kind: "textarea", key: "description", label: "Paragraph under the headline", rows: 3 },
      { kind: "text", key: "ctaLabel", label: "Button text" },
    ],
    list: {
      key: "slides",
      label: "Background pictures",
      titleKey: "alt",
      preview: "none",
      addLabel: "Add a picture",
      blank: { src: "", alt: "" },
      fields: [
        { kind: "image", key: "src", label: "Picture" },
        { kind: "text", key: "alt", label: "Description of the picture", help: "Read aloud to visitors who cannot see it, and shown if the picture fails to load." },
      ],
    },
  },
  {
    id: "tanzania",
    title: "About Tanzania",
    blurb: "The two-column block introducing the country, with the giraffe picture.",
    where: "Home page and the Tanzania page.",
    fields: [
      { kind: "text", key: "kicker", label: "Small line above the heading" },
      { kind: "text", key: "title", label: "Heading" },
      { kind: "paragraphs", key: "paragraphs", label: "Body text", help: "One box per paragraph." },
      { kind: "text", key: "ctaLabel", label: "Button text" },
      { kind: "text", key: "regionBadge", label: "Gold label on the picture" },
      { kind: "image", key: "mainImage", label: "Main picture" },
      { kind: "text", key: "mainImageAlt", label: "Main picture description" },
      { kind: "image", key: "insetImage", label: "Smaller picture on top" },
      { kind: "text", key: "insetImageAlt", label: "Smaller picture description" },
    ],
    list: {
      key: "highlights",
      label: "The four facts",
      titleKey: "title",
      preview: "none",
      addLabel: "Add a fact",
      blank: { title: "", text: "" },
      fields: [
        { kind: "text", key: "title", label: "Heading" },
        { kind: "textarea", key: "text", label: "Text", rows: 3 },
      ],
    },
  },
  {
    id: "styles",
    title: "Safari styles",
    blurb: "The four cards describing the kinds of trip you run.",
    where: "Home page and the Safari styles page.",
    fields: INTRO_FIELDS,
    list: {
      key: "items",
      label: "Styles",
      titleKey: "title",
      preview: "card",
      addLabel: "Add a style",
      blank: { title: "New style", subtitle: "", description: "", image: "", features: [], tag: "", place: "" },
      fields: [
        { kind: "text", key: "title", label: "Name" },
        { kind: "text", key: "subtitle", label: "One-line summary" },
        { kind: "textarea", key: "description", label: "Description", rows: 4, help: "The card shows about three lines, then trims." },
        { kind: "image", key: "image", label: "Picture" },
        { kind: "text", key: "place", label: "Place (top left of the card)" },
        { kind: "text", key: "tag", label: "Label (brown box, top right)" },
        { kind: "stringList", key: "features", label: "Bullet points", itemLabel: "Point" },
      ],
    },
  },
  {
    id: "why-us",
    title: "Why travel with us",
    blurb: "The six tiles about your standards, vehicles and crews.",
    where: "Home page, the Tanzania page and the Why us page.",
    fields: INTRO_FIELDS,
    list: {
      key: "items",
      label: "Tiles",
      titleKey: "title",
      preview: "tile",
      addLabel: "Add a tile",
      blank: { icon: "compass", title: "New tile", description: "", badge: "" },
      fields: [
        { kind: "select", key: "icon", label: "Icon", options: ICON_KEYS },
        { kind: "text", key: "title", label: "Heading" },
        { kind: "textarea", key: "description", label: "Text", rows: 4 },
        { kind: "text", key: "badge", label: "Small line at the bottom" },
      ],
    },
  },
  {
    id: "packages",
    title: "Safari packages",
    blurb: "The full itineraries, with prices, inclusions and the day-by-day plan.",
    where: "Home page and the Safari packages page.",
    fields: [...INTRO_FIELDS, { kind: "stringList", key: "categories", label: "Filter buttons", itemLabel: "Filter", help: "The first one should be the 'show everything' option." }],
    list: {
      key: "items",
      label: "Packages",
      titleKey: "name",
      preview: "card",
      addLabel: "Add a package",
      blank: {
        id: 0, name: "New package", category: "Northern Circuit", duration: "", route: "",
        image: "", price: 0, rating: 5, badge: "", summary: "", highlights: [], includes: [], itinerary: [],
      },
      fields: [
        { kind: "number", key: "id", label: "Reference number", help: "Any number, as long as no two packages share one." },
        { kind: "text", key: "name", label: "Name" },
        { kind: "text", key: "category", label: "Category", help: "Must match one of the filter buttons above, or the package will not show under any filter." },
        { kind: "text", key: "duration", label: "Length", placeholder: "7 Days / 6 Nights" },
        { kind: "text", key: "route", label: "Route", help: "Separate the stops with an arrow →. The card turns them into a dotted list." },
        { kind: "image", key: "image", label: "Picture" },
        { kind: "number", key: "price", label: "Price from, in US dollars" },
        { kind: "text", key: "badge", label: "Gold label on the picture" },
        { kind: "textarea", key: "summary", label: "Card summary", rows: 3, help: "About three lines. This is what people read before opening the itinerary." },
        { kind: "stringList", key: "highlights", label: "Highlights", itemLabel: "Highlight" },
        { kind: "stringList", key: "includes", label: "What is included", itemLabel: "Item" },
      ],
    },
  },
  {
    id: "experiences",
    title: "Day trips",
    blurb: "Short outings people can add to a longer journey.",
    where: "Home page, the Safari packages page and the Day trips page.",
    fields: INTRO_FIELDS,
    list: {
      key: "items",
      label: "Day trips",
      titleKey: "title",
      preview: "card",
      addLabel: "Add a day trip",
      blank: { id: 0, title: "New day trip", location: "", image: "", duration: "", text: "", group: "" },
      fields: [
        { kind: "number", key: "id", label: "Reference number" },
        { kind: "text", key: "title", label: "Name" },
        { kind: "text", key: "location", label: "Place" },
        { kind: "text", key: "duration", label: "How long" },
        { kind: "text", key: "group", label: "Group size" },
        { kind: "textarea", key: "text", label: "Description", rows: 4 },
        { kind: "image", key: "image", label: "Picture" },
      ],
    },
  },
  {
    id: "stays",
    title: "Where you stay",
    blurb: "The camps and lodges you book, grouped by region.",
    where: "Home page and the Where you stay page.",
    fields: [...INTRO_FIELDS, { kind: "stringList", key: "regions", label: "Filter buttons", itemLabel: "Region", help: "The first one should be the 'show everything' option." }],
    list: {
      key: "items",
      label: "Camps and lodges",
      titleKey: "name",
      preview: "stay",
      addLabel: "Add a place to stay",
      blank: { name: "New lodge", region: "Northern Tanzania", place: "", kind: "Lodge", description: "", areaPhoto: true, photoSubject: "" },
      fields: [
        { kind: "text", key: "name", label: "Name" },
        { kind: "text", key: "region", label: "Region", help: "Must match one of the filter buttons above." },
        { kind: "text", key: "place", label: "Nearest place (top left of the card)" },
        { kind: "text", key: "kind", label: "Kind (brown box, top right)", placeholder: "Lodge" },
        { kind: "textarea", key: "description", label: "Description", rows: 4 },
        { kind: "image", key: "photo", label: "Picture", help: "Leave empty and the card draws its initials instead." },
        { kind: "toggle", key: "areaPhoto", label: "This picture shows the area, not the property itself", help: "Leave this on unless the lodge gave you a photograph of itself. It adds the small 'Area photo' mark, which is what keeps the page honest." },
        { kind: "text", key: "photoSubject", label: "What the picture shows", help: "Only needed while the mark above is on." },
      ],
    },
  },
  {
    id: "testimonials",
    title: "Traveller stories",
    blurb: "What past guests said.",
    where: "Home page and the Stories page.",
    fields: INTRO_FIELDS,
    list: {
      key: "items",
      label: "Stories",
      titleKey: "name",
      preview: "quote",
      addLabel: "Add a story",
      blank: { id: 0, name: "", role: "", destination: "", image: "", quote: "" },
      fields: [
        { kind: "number", key: "id", label: "Reference number" },
        { kind: "text", key: "name", label: "Who said it" },
        { kind: "text", key: "role", label: "What they do" },
        { kind: "text", key: "destination", label: "Where they went", help: "Shown across the picture." },
        { kind: "textarea", key: "quote", label: "What they said", rows: 5 },
        { kind: "image", key: "image", label: "Picture" },
      ],
    },
  },
  {
    id: "faqs",
    title: "Questions & answers",
    blurb: "The numbered list of common questions.",
    where: "Home page, the FAQs page and the Plan page.",
    fields: INTRO_FIELDS,
    list: {
      key: "items",
      label: "Questions",
      titleKey: "q",
      preview: "faq",
      addLabel: "Add a question",
      blank: { q: "New question", a: "" },
      fields: [
        { kind: "text", key: "q", label: "Question" },
        { kind: "textarea", key: "a", label: "Answer", rows: 7 },
      ],
    },
  },
  {
    id: "stats",
    title: "The numbers",
    blurb: "The four counting figures on the brown band.",
    where: "Home page and the Why us page.",
    fields: [
      { kind: "text", key: "kicker", label: "Small line above the heading" },
      { kind: "text", key: "title", label: "Heading" },
    ],
    list: {
      key: "items",
      label: "Figures",
      titleKey: "label",
      preview: "stat",
      addLabel: "Add a figure",
      blank: { label: "", value: 0, suffix: "" },
      fields: [
        { kind: "number", key: "value", label: "Number", help: "It counts up from zero when the visitor scrolls to it." },
        { kind: "text", key: "suffix", label: "Symbol after the number", placeholder: "+" },
        { kind: "text", key: "label", label: "What it counts" },
      ],
    },
  },
  {
    id: "destinations",
    title: "Destinations",
    blurb: "The parks and places. Currently switched off on the live site.",
    where: "Hidden. Turn it back on in lib/features.ts.",
    fields: [...INTRO_FIELDS, { kind: "stringList", key: "categories", label: "Filter buttons", itemLabel: "Filter" }],
    list: {
      key: "items",
      label: "Destinations",
      titleKey: "name",
      preview: "card",
      addLabel: "Add a destination",
      blank: { id: 0, name: "", circuit: "", region: "", image: "", rating: 5, reviews: 0, price: 0, tag: "", bestSeason: "", wildlife: "", desc: "" },
      fields: [
        { kind: "number", key: "id", label: "Reference number" },
        { kind: "text", key: "name", label: "Name" },
        { kind: "text", key: "circuit", label: "Circuit", help: "Must match one of the filter buttons above." },
        { kind: "text", key: "region", label: "Region" },
        { kind: "number", key: "price", label: "Journeys from, in US dollars" },
        { kind: "text", key: "tag", label: "Gold label on the picture" },
        { kind: "text", key: "bestSeason", label: "Best season" },
        { kind: "text", key: "wildlife", label: "What you may see" },
        { kind: "textarea", key: "desc", label: "Description", rows: 4 },
        { kind: "image", key: "image", label: "Picture" },
      ],
    },
  },
];

export const sectionById = (id: string) => SECTIONS.find(s => s.id === id);
