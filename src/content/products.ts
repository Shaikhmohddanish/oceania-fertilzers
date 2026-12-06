import type { Product } from "./types";
import bingorhiza from "./images/products/bingorhiza.jpg";
import haladSpecial from "./images/products/halad-special.jpg";
import jadugar from "./images/products/jadugar.jpg";
import micron from "./images/products/micron.jpg";
import nutrisac from "./images/products/nutrisac.jpg";
import rustom from "./images/products/rustom.jpg";
import sanjivaniN from "./images/products/sanjivani-n.jpg";
import waves from "./images/products/waves.jpg";

// Source: scripts/content-source.json (workbook PDP page and product panel).
// Only Halad Special has supplied dosage and application text; the rest stay
// empty until the client confirms their labels. Claims need client review.
export const products: Product[] = [
  {
    slug: "halad-special",
    name: "Halad Special",
    category: "biostimulant",
    summary: "A biostimulant for crop growth, root development and efficient nutrient use.",
    description: [
      "Halad Special is an advanced biostimulant formulated to support crop growth, stronger root development, improved stress tolerance, and yield and quality. Designed for application through drenching or drip irrigation, it helps deliver the product directly to the crop’s root zone for effective uptake.",
      "Halad Special is suitable for farmers seeking a solution to strengthen plant performance throughout the crop cycle. Its formulation supports healthier plant development and efficient nutrient utilization, helping crops maintain growth under challenging conditions. With a recommended dosage of 5 litres per acre, Halad Special is an easy-to-use addition to modern, scientific and sustainable farming practices.",
    ],
    packaging: "5 litre can",
    dosage: "5 litres per acre",
    application: "Drenching or drip irrigation",
    methods: ["soil-application", "fertigation"],
    images: [{ src: haladSpecial, alt: "Halad Special 5 litre can" }],
    featured: true,
    order: 1,
  },
  {
    slug: "waves",
    name: "WAVES",
    category: "mycorrhiza",
    summary: "A mycorrhizal biofertilizer, supplied in a 300 g pouch.",
    description: ["WAVES is a mycorrhizal biofertilizer, available in a 300 g pouch."],
    packaging: "300 g pouch",
    methods: [],
    images: [{ src: waves, alt: "WAVES mycorrhizal biofertilizer 300 gram pouch" }],
    featured: true,
    order: 2,
  },
  {
    slug: "bingorhiza",
    name: "BINGOrhiza",
    category: "mycorrhiza",
    summary: "Mycorrhiza for stronger roots and improved nutrient and water uptake.",
    description: ["BINGOrhiza is a mycorrhiza product that supports stronger roots and improved nutrient and water uptake."],
    methods: [],
    images: [{ src: bingorhiza, alt: "BINGOrhiza pouch" }],
    featured: true,
    order: 3,
  },
  {
    slug: "sanjivani-n",
    name: "Sanjivani N",
    category: "biofertilizer",
    summary: "Beneficial microbes for soil and plant nutrition.",
    description: ["Sanjivani N is a biofertilizer with beneficial microbes for soil and plant nutrition."],
    methods: [],
    images: [{ src: sanjivaniN, alt: "Sanjivani N bottle" }],
    featured: true,
    order: 4,
  },
  {
    slug: "jadugar",
    name: "JADUGAR",
    category: "biostimulant",
    summary: "A seaweed-based biostimulant for plant growth.",
    description: ["JADUGAR is a seaweed-based biostimulant formulated to enhance plant growth."],
    methods: [],
    images: [{ src: jadugar, alt: "JADUGAR bottle" }],
    featured: false,
    order: 5,
  },
  {
    slug: "rustom",
    name: "RUSTOM",
    category: "humic-acid",
    summary: "Humic acid for soil health and nutrient availability.",
    description: ["RUSTOM is a humic acid product that supports soil health and nutrient availability."],
    methods: [],
    images: [{ src: rustom, alt: "RUSTOM container" }],
    featured: false,
    order: 6,
  },
  {
    slug: "nutrisac",
    name: "NUTRISAC",
    category: "micronutrients",
    summary: "Micronutrients for balanced crop nutrition.",
    description: ["NUTRISAC is a micronutrient product for balanced crop nutrition."],
    methods: [],
    images: [{ src: nutrisac, alt: "NUTRISAC container" }],
    featured: false,
    order: 7,
  },
  {
    slug: "micron",
    name: "MICRON",
    category: "soil-nutrition",
    summary: "Key minerals for soil nutrition and healthier crops.",
    description: ["MICRON supplies key minerals for soil nutrition and healthier crops."],
    methods: [],
    images: [{ src: micron, alt: "MICRON pouch" }],
    featured: false,
    order: 8,
  },
];
