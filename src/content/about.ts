import campaignFarmer from "./images/campaign-halad-farmer.webp";
import farmHills from "./images/library/farm-hills-sunrise.jpg";

// The About page's words. The statement, the sentence, the mission line and
// the story's first paragraph are the client's own (brand lines and the
// "Our Story" banner in the skeleton); the rest is drafted from the previous
// site's About copy. All of it needs the client's approval before launch.
export const about = {
  statement: "Better farming begins with better understanding.",
  sentence: "From a simple belief in healthier soil to building a greener tomorrow.",
  banner: { src: farmHills, alt: "Golden haze over rolling farm hills at sunrise" },
  mission: {
    statement: "Farming should not be a game of guesswork.",
    sentences: [
      "Every farm begins with its own soil, crop, water and season.",
      "Oceania brings product information and practical farming ideas together, so farmers can make informed choices.",
    ],
    action: { label: "Read the practice guides", href: "/blog" },
  },
  story: {
    title: "Why Oceania",
    paragraphs: [
      "Our journey began with a vision to support farmers with honest, science-backed solutions. Today we are committed to sustainable agriculture, healthier crops and a better future for generations to come.",
      "Our purpose is rooted in learning: observe the field, understand what the crop needs, and use that knowledge responsibly.",
    ],
    image: { src: campaignFarmer, alt: "A farmer holding freshly harvested turmeric in his field" },
  },
};
