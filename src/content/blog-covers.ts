import type { StaticImageData } from "next/image";
import dripIrrigation from "./images/library/drip-irrigation-black-soil.jpg";
import farmersWeeding from "./images/library/farmers-weeding-field.jpg";
import spreadingFertilizer from "./images/library/farmer-spreading-fertilizer.jpg";
import soybeanField from "./images/library/soybean-field.jpg";
import wheatHarvest from "./images/library/wheat-harvest-madhya-pradesh.jpg";

/**
 * The photographs a post may name as its cover (frontmatter `cover`).
 * Library stand-ins, credited in the footer, until the client's own arrive.
 */
export const covers = {
  "wheat-harvest": wheatHarvest,
  "drip-irrigation": dripIrrigation,
  "spreading-fertilizer": spreadingFertilizer,
  "soybean-field": soybeanField,
  "farmers-weeding": farmersWeeding,
} satisfies Record<string, StaticImageData>;

export type CoverName = keyof typeof covers;

/** Each cover's file in images/library, for the share images drawn at build time. Keep in step with the imports above. */
export const COVER_FILES: Record<CoverName, string> = {
  "wheat-harvest": "wheat-harvest-madhya-pradesh.jpg",
  "drip-irrigation": "drip-irrigation-black-soil.jpg",
  "spreading-fertilizer": "farmer-spreading-fertilizer.jpg",
  "soybean-field": "soybean-field.jpg",
  "farmers-weeding": "farmers-weeding-field.jpg",
};
