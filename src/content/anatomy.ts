import type { Anatomy } from "./types";
import farmer from "./images/anatomy-farmer.webp";

// Labels are verbatim from the client's infographic (sentence case); insights
// are our drafts for client approval. The figure is the infographic's farmer,
// regenerated clean and cut out (scripts/extract-workbook-assets.mjs). Anchors
// sit on the body part each label names, in percent of the image box. His
// face is turned to the viewer's right, so the nose and eyes take the right
// column and the mind the left; on each side the labels run top to bottom in
// the order of their anchors, so no two leader lines cross.
export const anatomy: Anatomy = {
  title: "Anatomy of an Oceania farmer",
  intro:
    "A modern Oceania farmer, grounded in the land, driven by knowledge, responsible in action, and focused on a smarter, more sustainable future.",
  image: { src: farmer, alt: "An Oceania farmer standing tall in his work boots, a tablet under his arm, looking ahead with a smile" },
  points: [
    { id: "head", side: "left", icon: "lightbulb", motion: "flicker", anchor: { x: 40, y: 1.6 }, labelY: 3, label: "Head for new ideas", insight: "Try one new practice each season and compare it with the old." },
    { id: "mind", side: "left", icon: "brain", motion: "connect", anchor: { x: 44, y: 4.4 }, labelY: 12, label: "Mind for better farming decisions", insight: "Weigh soil tests, weather and crop stage before choosing an input.", href: "/products", linkLabel: "Browse our products" },
    { id: "ears", side: "left", icon: "headphones", motion: "ripple", anchor: { x: 37.5, y: 8.8 }, labelY: 21, label: "Ears for good advice", insight: "Listen to agronomists and neighbours, then test advice in your own field." },
    { id: "heart", side: "left", icon: "heart", motion: "beat", anchor: { x: 43, y: 24 }, labelY: 30, label: "Heart for the farm & family", insight: "Every decision on the farm is also a decision for the family." },
    { id: "hands", side: "left", icon: "cog", motion: "spin", anchor: { x: 24, y: 37 }, labelY: 39, label: "Hands for getting things done", insight: "Apply the right dose at the right stage; timing matters as much." },
    { id: "legs", side: "left", icon: "mountain", motion: "climb", anchor: { x: 32, y: 60 }, labelY: 60, label: "Legs for growing the farm", insight: "Grow step by step: one better practice, one more acre at a time." },
    { id: "feet", side: "left", icon: "footprints", motion: "ground", anchor: { x: 28, y: 93 }, labelY: 91, label: "Feet on the ground", insight: "Walk your field often; the soil shows what the crop needs.", href: "/blog/soil-health", linkLabel: "Reading your soil" },
    { id: "eyes", side: "right", icon: "eye", motion: "scan", anchor: { x: 52, y: 6.1 }, labelY: 3, label: "Eyes for what's happening in the field", insight: "Scout your crop every week; early signs can save a season." },
    { id: "nose", side: "right", icon: "sprout", motion: "grow", anchor: { x: 60, y: 7.8 }, labelY: 12, label: "Nose for opportunities", insight: "Spot the right sowing window and new crop options early." },
    { id: "voice", side: "right", icon: "message-square", motion: "speak", anchor: { x: 57, y: 12.3 }, labelY: 21, label: "Voice for sharing what he learns", insight: "Share what worked and what didn't, so your village learns faster.", href: "/testimonials", linkLabel: "Hear from farmers" },
    { id: "shoulders", side: "right", icon: "users", motion: "lift", anchor: { x: 76, y: 20 }, labelY: 30, label: "Shoulders for responsibility", insight: "Care for the land's long-term health, not just this season's yield.", href: "/blog/sustainable-farming", linkLabel: "Farming for the long term" },
    { id: "backbone", side: "right", icon: "shield-check", motion: "settle", anchor: { x: 55, y: 44 }, labelY: 44, label: "Backbone for standing by his decisions", insight: "Decide with evidence, then follow through for the whole crop cycle." },
    { id: "future", side: "right", icon: "trending-up", motion: "chart", anchor: { x: 74, y: 67 }, labelY: 66, label: "Eyes on the future", insight: "Plan for soil health and income several seasons ahead." },
    { id: "long-view", side: "right", icon: "flask-conical", motion: "bloom", anchor: { x: 79, y: 92 }, labelY: 90, label: "Long view for scientific farming", insight: "Test, measure, then decide: science over guesswork." },
  ],
};
