// REVIEW-ONLY skeleton placeholder content. Production builds alias this module
// to ./empty.ts (next.config.ts), so none of it, images included, can ship.
// Names, places and quotes come from the client's skeleton; no phone numbers.
import type { SampleBundle } from "@/content/types";
import aakashMore from "./images/sample-story-aakash-more.webp";
import rameshJadhav from "./images/sample-story-ramesh-jadhav.webp";
import santoshPatil from "./images/sample-story-santosh-patil.webp";
import vilasDeshmukh from "./images/sample-story-vilas-deshmukh.webp";
import chiliAfter from "./images/sample-result-chili-after.webp";
import chiliBefore from "./images/sample-result-chili-before.webp";
import cottonAfter from "./images/sample-result-cotton-after.webp";
import cottonBefore from "./images/sample-result-cotton-before.webp";
import onionAfter from "./images/sample-result-onion-after.webp";
import onionBefore from "./images/sample-result-onion-before.webp";
import soybeanAfter from "./images/sample-result-soybean-after.webp";
import soybeanBefore from "./images/sample-result-soybean-before.webp";
import sugarcaneAfter from "./images/sample-result-sugarcane-after.webp";
import sugarcaneBefore from "./images/sample-result-sugarcane-before.webp";
import turmericAfter from "./images/sample-result-turmeric-after.webp";
import turmericBefore from "./images/sample-result-turmeric-before.webp";

export const SAMPLE_SENTINEL = "__OCEANIA_SAMPLE__";

const MASKED = "+91 XXXXX XXXXX";

export const samples: SampleBundle = {
  sentinel: SAMPLE_SENTINEL,
  results: [
    {
      id: "sample-soybean",
      sample: true,
      crop: "soybean",
      products: ["bingorhiza", "sanjivani-n"],
      place: { village: "Bori", taluka: "Hingoli", district: "Hingoli" },
      season: "Kharif 2024",
      sowingDate: "2024-06-28",
      acres: 3,
      caption: "Stronger root development and more uniform plant growth.",
      remarks: "Better root growth, more branches and higher pod setting.",
      farmerName: "Santosh Patil",
      before: { src: soybeanBefore, alt: "Soybean plot before treatment", label: "Before" },
      after: { src: soybeanAfter, alt: "Soybean plot after treatment", label: "After" },
    },
    {
      id: "sample-turmeric",
      sample: true,
      crop: "turmeric",
      products: ["rustom", "jadugar"],
      place: { village: "Sonkhed", taluka: "Kalamnuri", district: "Hingoli" },
      season: "Kharif 2024",
      sowingDate: "2024-07-15",
      acres: 2,
      caption: "Healthier plants with stronger growth and greener leaves.",
      remarks: "Better plant vigour and uniform growth. Less disease incidence.",
      farmerName: "Ramesh Jadhav",
      before: { src: turmericBefore, alt: "Turmeric plot before treatment", label: "Before" },
      after: { src: turmericAfter, alt: "Turmeric plot after treatment", label: "After" },
    },
    {
      id: "sample-cotton",
      sample: true,
      crop: "cotton",
      products: ["nutrisac", "sanjivani-n"],
      place: { village: "Wadgaon", taluka: "Parbhani", district: "Parbhani" },
      season: "Kharif 2024",
      sowingDate: "2024-06-10",
      acres: 4,
      caption: "More branches, more bolls and uniform growth.",
      remarks: "Increased flowering and boll formation. Better plant health.",
      farmerName: "Aakash More",
      before: { src: cottonBefore, alt: "Cotton plot before treatment", label: "Before" },
      after: { src: cottonAfter, alt: "Cotton plot after treatment", label: "After" },
    },
    {
      id: "sample-sugarcane",
      sample: true,
      crop: "sugarcane",
      products: ["micron", "rustom"],
      place: { village: "Mukhed", taluka: "Mukhed", district: "Nanded" },
      season: "Rabi 2024",
      sowingDate: "2023-10-12",
      acres: 5,
      caption: "Taller plants, thicker stems and better overall growth.",
      remarks: "Better tillering, thicker stems and improved cane weight.",
      farmerName: "Vilas Deshmukh",
      before: { src: sugarcaneBefore, alt: "Sugarcane plot before treatment", label: "Before" },
      after: { src: sugarcaneAfter, alt: "Sugarcane plot after treatment", label: "After" },
    },
    {
      id: "sample-onion",
      sample: true,
      crop: "onion",
      products: ["nutrisac", "micron"],
      place: { village: "Ambad", taluka: "Ambad", district: "Jalna" },
      season: "Rabi 2024",
      sowingDate: "2023-12-20",
      acres: 1.5,
      caption: "Uniform growth, larger bulb size and better yield.",
      remarks: "Uniform crop and good bulb size. Improved marketable yield.",
      farmerName: "Prakash Shinde",
      before: { src: onionBefore, alt: "Onion plot before treatment", label: "Before" },
      after: { src: onionAfter, alt: "Onion plot after treatment", label: "After" },
    },
    {
      id: "sample-chili",
      sample: true,
      crop: "chili",
      products: ["jadugar", "nutrisac"],
      place: { village: "Kaij", taluka: "Kaij", district: "Beed" },
      season: "Kharif 2024",
      sowingDate: "2024-07-25",
      acres: 2,
      caption: "More flowering, better fruit set and higher yield.",
      remarks: "Increased flowering and fruit setting. Good fruit size and colour.",
      farmerName: "Ganesh Kale",
      before: { src: chiliBefore, alt: "Chili plot before treatment", label: "Before" },
      after: { src: chiliAfter, alt: "Chili plot after treatment", label: "After" },
    },
  ],
  stories: [
    {
      id: "sample-story-santosh-patil",
      sample: true,
      youtubeId: null,
      thumbnail: { src: santoshPatil, alt: "Santosh Patil in his soybean field" },
      title: "Santosh Patil on his soybean crop",
      quote: "After using the program, I saw stronger roots and better growth in my crop.",
      farmerName: "Santosh Patil",
      place: "Hingoli",
      crop: "soybean",
      products: ["bingorhiza", "sanjivani-n"],
      duration: "PT0M38S",
      uploadDate: "2024-10-01",
      onHome: true,
    },
    {
      id: "sample-story-ramesh-jadhav",
      sample: true,
      youtubeId: null,
      thumbnail: { src: rameshJadhav, alt: "Ramesh Jadhav in his turmeric field" },
      title: "Ramesh Jadhav on his turmeric crop",
      quote: "The crop remained healthier even in stress conditions.",
      farmerName: "Ramesh Jadhav",
      place: "Kalamnuri",
      crop: "turmeric",
      products: ["rustom", "jadugar"],
      duration: "PT0M42S",
      uploadDate: "2024-10-01",
      onHome: true,
    },
    {
      id: "sample-story-aakash-more",
      sample: true,
      youtubeId: null,
      thumbnail: { src: aakashMore, alt: "Aakash More in his cotton field" },
      title: "Aakash More on his cotton crop",
      quote: "I started understanding what my crop actually needs. The results are clearly visible.",
      farmerName: "Aakash More",
      place: "Parbhani",
      crop: "cotton",
      products: ["nutrisac", "sanjivani-n"],
      duration: "PT0M36S",
      uploadDate: "2024-10-01",
      onHome: true,
    },
    {
      id: "sample-story-vilas-deshmukh",
      sample: true,
      youtubeId: null,
      thumbnail: { src: vilasDeshmukh, alt: "Vilas Deshmukh in his sugarcane field" },
      title: "Vilas Deshmukh on his sugarcane crop",
      quote: "Better growth, more uniform crop and higher yield.",
      farmerName: "Vilas Deshmukh",
      place: "Nanded",
      crop: "sugarcane",
      products: ["micron", "rustom"],
      duration: "PT0M29S",
      uploadDate: "2024-10-01",
      onHome: true,
    },
  ],
  team: [1, 2, 3].map((n) => ({
    id: `sample-member-${n}`,
    sample: true as const,
    name: "Name to be added",
    role: "Role to be added",
    bio: ["Biography to be added once the client supplies it."],
    initials: "TBA",
  })),
  timeline: [1, 2, 3, 4, 5].map((n) => ({
    year: `20X${n}`,
    title: "Milestone to be confirmed",
    sample: true as const,
  })),
  partners: [
    { town: "Hingoli", district: "Hingoli", state: "Maharashtra", lat: 19.7173, lng: 77.1494, type: "distributor", sample: true },
    { town: "Nanded", district: "Nanded", state: "Maharashtra", lat: 19.1383, lng: 77.321, type: "agent", sample: true },
    { town: "Parbhani", district: "Parbhani", state: "Maharashtra", lat: 19.2608, lng: 76.7748, type: "agent", sample: true },
    { town: "Jalna", district: "Jalna", state: "Maharashtra", lat: 19.841, lng: 75.8864, type: "distributor", sample: true },
    { town: "Beed", district: "Beed", state: "Maharashtra", lat: 18.9891, lng: 75.7601, type: "agent", sample: true },
    { town: "Latur", district: "Latur", state: "Maharashtra", lat: 18.4088, lng: 76.5604, type: "agent", sample: true },
    { town: "Chhatrapati Sambhajinagar", district: "Chhatrapati Sambhajinagar", state: "Maharashtra", lat: 19.8762, lng: 75.3433, type: "distributor", sample: true },
    { town: "Ahmedabad", district: "Ahmedabad", state: "Gujarat", lat: 23.0225, lng: 72.5714, type: "distributor", sample: true },
  ],
  contacts: {
    address: "Address to be confirmed",
    phone: MASKED,
    whatsapp: MASKED,
    email: "Email to be confirmed",
    hq: { town: "Hingoli", lat: 19.7173, lng: 77.1494 },
    support: [
      { label: "Agent support", phone: MASKED, hours: "Hours to be confirmed" },
      { label: "Farmer support", phone: MASKED, hours: "Hours to be confirmed" },
    ],
  },
};
