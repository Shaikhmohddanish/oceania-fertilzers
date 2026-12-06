import type { Offer, OffersSection, Practice, PracticesSection, Slide } from "./types";
import farmHills from "./images/library/farm-hills-sunrise.jpg";
import farmlandStrips from "./images/library/farmland-strips-aerial.jpg";
import mistyField from "./images/library/misty-field-sunrise.jpg";
import wheatHarvest from "./images/library/wheat-harvest-madhya-pradesh.jpg";

// Skeleton banners: What is Oceania / Biggest problem / Solution. Copy draws on
// the client's own concept lines; slide 1 carries the brand line the client
// wrote on the brand proposal (27 Oct 2026), with national, not state, positioning. Photographs are credited library stand-ins
// (src/content/credits.ts) until the client's own carousel photographs arrive.
export const slides: Slide[] = [
  {
    id: "what",
    label: "What is Oceania",
    heading: "Let's understand farming together.",
    sentence: "Crop inputs, crop advice and field visits, direct to farmers.",
    cta: { label: "About Oceania", href: "/about" },
    image: { src: wheatHarvest, alt: "A woman carrying sheaves of cut wheat across a harvested field in Madhya Pradesh" },
    focus: "28% 45%",
  },
  {
    id: "problem",
    label: "Biggest problem",
    heading: "Farming should not be guesswork.",
    sentence: "Guessing what a crop needs costs money and a season.",
    cta: { label: "Hear from farmers", href: "/testimonials" },
    image: { src: mistyField, alt: "Morning mist over a field, the sun rising behind a stand of trees" },
    focus: "52% 60%",
  },
  {
    id: "solution",
    label: "Solution",
    heading: "Better farming begins with understanding.",
    sentence: "Know your soil, choose the right input, time it to the crop.",
    cta: { label: "Explore products", href: "/products" },
    image: { src: farmHills, alt: "Golden morning haze over rolling farmland at sunrise" },
    focus: "50% 55%",
  },
];

// After the hero: the offers the client confirmed on the brand proposal (direct
// ordering, crop advice, field visits and demos) and the one they added by hand,
// farmer videos about farming. Our wording, for the client to approve. The
// videos offer shows only once a real video exists.
export const offersSection: OffersSection = { title: "Where would you like to start?" };

export const offers: Offer[] = [
  { id: "order", title: "Order direct", text: "Buy straight from us: pick a product and we call you.", icon: "shopping-bag", action: { label: "Choose a product", href: "/products" } },
  { id: "advice", title: "Crop advice", text: "Tell us your crop and what's worrying you. We call you back.", icon: "message-circle", action: { label: "Ask for advice", interest: "advice", title: "Ask for crop advice" } },
  { id: "visit", title: "Field visits and demos", text: "See it working on a field before you decide.", icon: "map-pin", action: { label: "Request a visit", interest: "visit", title: "Request a field visit" } },
  { id: "videos", title: "Farmer videos", text: "Learn farming from farmers, on their own land.", icon: "play", action: { label: "Watch the videos", href: "/blog#videos-title" } },
];

// Skeleton section 6: the heading over the farmers' videos.
export const videosTitle = "Farmers who choose to understand before they decide.";

// Skeleton section 8, "Small changes. Big impact." The heading and sentence are
// the skeleton's; its "Learn More" button gets a label that says where it goes.
export const practicesSection: PracticesSection = {
  title: "Small changes. Big impact.",
  lead: "Follow these simple practices for healthier soil, stronger crops and sustainable farming.",
  action: { label: "Read the practice guides", href: "/blog" },
  image: { src: farmlandStrips, alt: "Long strips of green crop fields running to the horizon, seen from above" },
};

// Skeleton section 8, the five practices. Text from the skeleton strip.
export const practices: Practice[] = [
  { id: "soil-health", title: "Soil health", text: "Test your soil regularly and maintain balance.", icon: "layers", postSlug: "soil-health" },
  { id: "water-management", title: "Water management", text: "Use water efficiently and avoid over-irrigation.", icon: "droplet", postSlug: "water-management" },
  { id: "right-product", title: "Right product", text: "Choose the right input for the right crop stage.", icon: "leaf", postSlug: "choosing-the-right-input" },
  { id: "crop-rotation", title: "Crop rotation", text: "Keep soil fertile and reduce pest pressure.", icon: "refresh-cw", postSlug: "crop-rotation" },
  { id: "sustainable-farming", title: "Sustainable farming", text: "Protect today, for tomorrow.", icon: "hand-heart", postSlug: "sustainable-farming" },
];
