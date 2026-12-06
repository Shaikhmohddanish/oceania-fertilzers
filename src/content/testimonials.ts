import type { Campaign } from "./types";
import campaignFarmer from "./images/campaign-halad-farmer.webp";

// From the skeleton's Halad Special banner. Benefit claims need client approval.
export const campaign: Campaign = {
  product: "halad-special",
  headline: "Healthier turmeric, higher profits",
  sentence: "Halad Special bio stimulant, for vigorous growth, higher yield and better quality.",
  benefits: [
    { icon: "sprout", label: "Stronger root system" },
    { icon: "leaf", label: "Healthier plant growth" },
    { icon: "shield-check", label: "Improved stress tolerance" },
    { icon: "trending-up", label: "Higher yield and better quality" },
  ],
  specs: [
    { label: "Available in", value: "5 litre can" },
    { label: "Dosage", value: "5 litres per acre" },
    { label: "Method of application", value: "Drenching or drip irrigation" },
  ],
  image: { src: campaignFarmer, alt: "A farmer holding freshly harvested turmeric in his field" },
};
