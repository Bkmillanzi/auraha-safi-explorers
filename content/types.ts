/**
 * The shape of everything in `content/`.
 *
 * These interfaces are the contract between the site, the JSON files and the
 * editor at /admin. The editor's schema in `lib/adminSchema.ts` describes the
 * same fields for humans; if you add a field, add it in both places.
 */

export type SectionIntro = {
  kicker: string;
  title: string;
  lede?: string;
};

export type Style = {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  features: string[];
  tag: string;
  place: string;
};

export type Pillar = {
  icon: string;
  title: string;
  description: string;
  badge: string;
};

export type ItineraryDay = { day: number; title: string; desc: string };

export type Package = {
  id: number;
  name: string;
  category: string;
  duration: string;
  route: string;
  image: string;
  price: number;
  rating: number;
  badge: string;
  summary: string;
  highlights: string[];
  includes: string[];
  itinerary: ItineraryDay[];
};

export type Experience = {
  id: number;
  title: string;
  location: string;
  image: string;
  duration: string;
  text: string;
  group: string;
};

export type Stay = {
  name: string;
  region: string;
  place: string;
  kind: string;
  description: string;
  photo?: string;
  areaPhoto?: boolean;
  photoSubject?: string;
};

export type Destination = {
  id: number;
  name: string;
  circuit: string;
  region: string;
  image: string;
  rating: number;
  reviews: number;
  price: number;
  tag: string;
  bestSeason: string;
  wildlife: string;
  desc: string;
};

export type Testimonial = {
  id: number;
  name: string;
  role: string;
  destination: string;
  image: string;
  quote: string;
};

export type Faq = { q: string; a: string };

export type Stat = { label: string; value: number; suffix: string };

export type Highlight = { title: string; text: string };

export type HeroSlide = { src: string; alt: string };
