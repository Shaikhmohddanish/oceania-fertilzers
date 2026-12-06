// Library stand-in photographs and their credits, shown in the footer. Every
// file in images/library needs an entry (the content-integrity test checks).
// The client's own photographs replace these; remove an entry with its file.
export interface PhotoCredit {
  /** File name in src/content/images/library. */
  file: string;
  author: string;
  license: string;
  /** The photograph's Wikimedia Commons page. */
  href: string;
}

export const photoCredits: PhotoCredit[] = [
  {
    file: "wheat-harvest-madhya-pradesh.jpg",
    author: "Yann Forget",
    license: "CC BY-SA 3.0",
    href: "https://commons.wikimedia.org/wiki/File:Woman_harvesting_wheat,_Raisen_district,_Madhya_Pradesh,_India_ggia_version.jpg",
  },
  {
    file: "misty-field-sunrise.jpg",
    author: "Dietmar Rabich",
    license: "CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:D%C3%BClmen,_Umland_--_2014_--_7056.jpg",
  },
  {
    file: "farmland-strips-aerial.jpg",
    author: "Hayden Soloviev",
    license: "CC BY 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Monteregie_farmland_aerial_1_2025.jpg",
  },
  {
    file: "farm-hills-sunrise.jpg",
    author: "Caleb Riston",
    license: "CC0",
    href: "https://commons.wikimedia.org/wiki/File:PalouseFromSteptoeButteMay2023-1.jpg",
  },
  {
    file: "drip-irrigation-black-soil.jpg",
    author: "abhiriksh",
    license: "CC BY-SA 3.0",
    href: "https://commons.wikimedia.org/wiki/File:Drip_irrigation_work_in_a_farm_1.jpg",
  },
  {
    file: "farmer-spreading-fertilizer.jpg",
    author: "kiran kumar",
    license: "CC BY-SA 2.0",
    href: "https://commons.wikimedia.org/wiki/File:An_Indian_farmer_spreading_fertilizer_over_a_crop.jpg",
  },
  {
    file: "soybean-field.jpg",
    author: "Albert Deccan",
    license: "CC BY-SA 3.0",
    href: "https://commons.wikimedia.org/wiki/File:Soyabean_field.jpg",
  },
  {
    file: "farmers-weeding-field.jpg",
    author: "Ksd5",
    license: "CC0",
    href: "https://commons.wikimedia.org/wiki/File:Indian_farmers.jpg",
  },
];
