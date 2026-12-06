import type { Faq } from "./types";

// Drafted from the site's own facts (the products, the partner network, the
// forms and the contact page's promise). Every answer needs the client's
// approval before launch; change an answer here and the FAQ page and its
// structured data follow.
export const faqs: Faq[] = [
  {
    question: "What does Oceania Fertilizers make?",
    answer:
      "Crop inputs for farmers: biostimulants, biofertilizers, mycorrhiza, humic acid, micronutrients and soil nutrition. Each product page lists its packaging, dosage and method of application where we have them.",
    link: { label: "See all products", href: "/products" },
  },
  {
    question: "Which product is right for my crop?",
    answer:
      "It depends on your crop, its stage and your soil. Tell us what you grow and what you want to improve, and our team will suggest a product and how to use it.",
    link: { label: "Send us a message", href: "/contact" },
  },
  {
    question: "Where can I buy Oceania products?",
    answer: "Through our agents and distributors. Send us a message with your village or town, and we will put you in touch with the nearest one.",
    link: { label: "Find a partner near you", href: "/contact" },
  },
  {
    question: "How do I become an Oceania agent or distributor?",
    answer: "Send us a message as an agent or a distributor. Tell us where you are and what you sell today, and our team will call you.",
    link: { label: "Become a partner", href: "/contact?role=distributor" },
  },
  {
    question: "How do I use Halad Special?",
    answer: "Halad Special comes in a 5 litre can. The recommended dose is 5 litres per acre, applied by drenching or through drip irrigation. Always follow the label on the pack.",
    link: { label: "About Halad Special", href: "/products/halad-special" },
  },
  {
    question: "What is the difference between a biofertilizer and a biostimulant?",
    answer:
      "A biofertilizer carries living microbes that help the plant get nutrients, for example by fixing nitrogen from the air or making soil phosphorus available. A biostimulant, such as a seaweed extract or humic acid, supports the plant's own growth and its tolerance to stress. Both work best alongside balanced nutrition.",
    link: { label: "Read the guide to choosing inputs", href: "/blog/choosing-the-right-input" },
  },
  {
    question: "Should I test my soil first?",
    answer:
      "Yes, if you can. A soil test shows what your soil has and lacks, so you spend only on what the crop needs. Government soil testing laboratories and Krishi Vigyan Kendras test samples.",
    link: { label: "Read the soil health guide", href: "/blog/soil-health" },
  },
  {
    question: "How soon will you reply to my message?",
    answer: "Our team responds within 24 to 48 hours.",
  },
  {
    question: "What happens to the details I send you?",
    answer: "We use them only to reply to you and to follow up on your enquiry. We do not sell them or share them for marketing.",
    link: { label: "Read our privacy policy", href: "/privacy" },
  },
  {
    question: "Do you share farming advice?",
    answer: "Yes. Our practice guides cover soil health, water management, choosing the right input, crop rotation and sustainable farming.",
    link: { label: "Read the guides", href: "/blog" },
  },
];
