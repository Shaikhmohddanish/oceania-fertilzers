import { OG_SIZE, picture, shareImage } from "@/lib/og";

export const alt = "Oceania Fertilizers: let's understand farming together";
export const size = OG_SIZE;
export const contentType = "image/png";

/** The site's share image, used by every page without its own. */
export default async function Image() {
  return shareImage({
    title: "Let's understand farming together.",
    sentence: "Crop inputs, crop advice and field visits, direct to farmers.",
    image: await picture("library", "wheat-harvest-madhya-pradesh.jpg", "cover"),
  });
}
