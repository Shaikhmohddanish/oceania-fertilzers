import type { Interest } from "@/lib/forms/interests";
import type { StaticImageData } from "next/image";

export type Img = { src: StaticImageData; alt: string };

export type CategorySlug =
  | "mycorrhiza"
  | "biofertilizer"
  | "biostimulant"
  | "humic-acid"
  | "micronutrients"
  | "soil-nutrition";

export type ApplicationMethod = "soil-application" | "foliar" | "fertigation" | "seed-treatment";

/** A slug from `crops`; the integrity tests reject unknown values. */
export type CropSlug = string;

export interface Category {
  slug: CategorySlug;
  name: string;
  /** Design-token key for the category accent colour. */
  accent: string;
}

export interface Crop {
  slug: CropSlug;
  name: string;
}

export interface Product {
  slug: string;
  name: string;
  category: CategorySlug;
  summary: string;
  /** Paragraphs. */
  description: string[];
  packaging?: string;
  dosage?: string;
  application?: string;
  methods: ApplicationMethod[];
  images: Img[];
  featured: boolean;
  order: number;
}

export interface Place {
  village: string;
  taluka: string;
  district: string;
}

/** A before/after field result. Never holds a phone number. */
export interface Result {
  id: string;
  crop: CropSlug;
  products: string[];
  place: Place;
  season: string;
  /** ISO date. */
  sowingDate?: string;
  acres?: number;
  caption: string;
  remarks?: string;
  farmerName?: string;
  before: Img & { label: string };
  after: Img & { label: string };
  sample?: true;
}

export interface Story {
  id: string;
  /** The bare 11-character YouTube ID (dQw4w9WgXcQ), not a link. Required for real stories; samples have no video yet. */
  youtubeId: string | null;
  thumbnail?: Img;
  title: string;
  quote: string;
  farmerName: string;
  place: string;
  crop: CropSlug;
  products: string[];
  /** ISO 8601 duration, e.g. PT0M38S. */
  duration: string;
  /** ISO date. */
  uploadDate: string;
  transcript?: string;
  onHome: boolean;
  sample?: true;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string[];
  initials: string;
  photo?: Img;
  sample?: true;
}

export interface TimelineEvent {
  year: string;
  title: string;
  text?: string;
  sample?: true;
}

export interface Partner {
  town: string;
  district: string;
  state: string;
  lat: number;
  lng: number;
  type: "agent" | "distributor";
  sample?: true;
}

export interface Slide {
  id: "what" | "problem" | "solution";
  /** The skeleton's banner name, shown on the chapter button that brings this slide up. */
  label: string;
  heading: string;
  sentence: string;
  cta: { label: string; href: string };
  image: Img;
  /** CSS object-position keeping the subject in frame when the photograph is cropped. */
  focus?: string;
}

export interface AnatomyPoint {
  id: string;
  icon: string;
  label: string;
  insight: string;
  href?: string;
  /** Where the link goes, in words ("Reading your soil"); required with href. */
  linkLabel?: string;
  /** Position on the figure, in percent of the image box. */
  anchor: { x: number; y: number };
  side: "left" | "right";
  /** Height of the label beside the figure, in percent of the image box. */
  labelY: number;
  /** Key of the icon's micro-animation. */
  motion: string;
}

export interface Anatomy {
  title: string;
  intro: string;
  image: Img;
  points: AnatomyPoint[];
}

/** The home page's "Where would you like to start?": the client's confirmed offers. */
export interface OffersSection {
  title: string;
}

export interface Offer {
  id: "order" | "advice" | "visit" | "videos";
  title: string;
  text: string;
  icon: string;
  /** A page to go to, or a callback request with its choice made (and the dialog's heading). */
  action: { label: string; href: string } | { label: string; interest: Interest; title: string };
}

export interface PracticesSection {
  title: string;
  lead: string;
  action: { label: string; href: string };
  image: Img;
}

export interface Practice {
  id: string;
  title: string;
  text: string;
  icon: string;
  /** Blog post the card links to once published. */
  postSlug: string;
}

export interface Faq {
  question: string;
  answer: string;
  /** Where to go next, shown after the answer. */
  link?: { label: string; href: string };
}

export interface SupportLine {
  label: string;
  phone: string;
  hours: string;
}

/** Company contacts. Present only once the client has verified them. */
export interface Contacts {
  address: string;
  phone: string;
  whatsapp?: string;
  email: string;
  mapsUrl?: string;
  /** The head office, pinned on the About page's map. */
  hq?: { town: string; lat: number; lng: number };
  support: SupportLine[];
}

export type SocialNetwork = "whatsapp" | "facebook" | "instagram" | "linkedin" | "youtube";

export interface SiteSettings {
  name: string;
  tagline: string;
  /** `null` hides every contact detail. */
  contacts: Contacts | null;
  social: Partial<Record<SocialNetwork, string>>;
  whatsappChannelUrl?: string;
  catalogueUrl?: string;
}

export interface Campaign {
  product: string;
  headline: string;
  /** The hero's one sentence, at most 12 words. */
  sentence: string;
  /** Each benefit with its icon (a name from the icon set). */
  benefits: { icon: string; label: string }[];
  specs: { label: string; value: string }[];
  image: Img;
}

/** Skeleton placeholder content, visible only on development and review builds. */
export interface SampleBundle {
  sentinel: string;
  results: Result[];
  stories: Story[];
  team: TeamMember[];
  timeline: TimelineEvent[];
  partners: Partner[];
  contacts: Contacts | null;
}
