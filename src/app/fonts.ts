import { Hanken_Grotesk, Newsreader, Vollkorn } from "next/font/google";

// Garden's faces, downloaded at build time and served from this site.
// Only the weights the theme uses: Vollkorn 600, Hanken Grotesk 400 and 500,
// Newsreader 400 for quotes and captions. Newsreader is not preloaded: it
// only appears below the first screen, so it should not compete with the hero.
const vollkorn = Vollkorn({ weight: "600", subsets: ["latin"], display: "swap", variable: "--font-vollkorn" });
const hanken = Hanken_Grotesk({ weight: ["400", "500"], subsets: ["latin"], display: "swap", variable: "--font-hanken" });
const newsreader = Newsreader({ weight: "400", style: "normal", subsets: ["latin"], display: "swap", preload: false, variable: "--font-newsreader" });

export const fontVariables = `${vollkorn.variable} ${hanken.variable} ${newsreader.variable}`;
