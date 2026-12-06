# Credits and sources

What the site uses that it did not make, where each came from, and on what
terms. Update this file whenever one of these changes.

## India map

`src/content/geo/india-outline.ts` (the contact page's partner map and the
About page's head-office map) is generated from **Natural Earth**, 1:10m
cultural vectors, *Admin 0 – Countries, India point of view*
(`ne_10m_admin_0_countries_ind.geojson`). That edition draws India's
boundary as the Survey of India does: all of Jammu and Kashmir and Ladakh
(including Gilgit-Baltistan and Aksai Chin), Arunachal Pradesh,
Lakshadweep and the Andaman and Nicobar Islands.

- Source: https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_10m_admin_0_countries_ind.geojson
  (file last changed in commit `9380cca83db5`, 13 May 2022)
- Licence: public domain (https://www.naturalearthdata.com/about/terms-of-use/)
- Processing: `node scripts/build-india-outline.mjs <path to the file>`
  projects the outline to a 1000-unit-wide box (longitude narrowed by the
  cosine of the middle latitude) and simplifies it to within 1.5 units,
  under a pixel at the size the site draws it. Every island is kept.

Before launch, compare the drawn map with the Survey of India's political
map once more; maps of India published in India must show its official
boundary.

## Photographs

Stand-in photographs from Wikimedia Commons, credited in the footer and
listed in `src/content/credits.ts`. The client's own photographs replace
them; remove a credit with its file.

| File | Author | Licence |
|---|---|---|
| `wheat-harvest-madhya-pradesh.jpg` | Yann Forget | CC BY-SA 3.0 |
| `misty-field-sunrise.jpg` | Dietmar Rabich | CC BY-SA 4.0 |
| `farmland-strips-aerial.jpg` | Hayden Soloviev | CC BY 4.0 |
| `farm-hills-sunrise.jpg` | Caleb Riston | CC0 |
| `drip-irrigation-black-soil.jpg` | abhiriksh | CC BY-SA 3.0 |
| `farmer-spreading-fertilizer.jpg` | kiran kumar | CC BY-SA 2.0 |
| `soybean-field.jpg` | Albert Deccan | CC BY-SA 3.0 |
| `farmers-weeding-field.jpg` | Ksd5 | CC0 |

The last four are the blog's covers, chosen from Wikimedia Commons because
they show Indian farms (the files' Commons pages are linked from the footer
credits).

The anatomy figure, the testimonials campaign photograph and the packshots
are the client's own artwork, from the skeleton workbook and
`content-assets/`.

## Type and icons

- Vollkorn, Hanken Grotesk and Newsreader, self-hosted through
  `next/font/google`: SIL Open Font License 1.1. The share images draw
  with copies of Vollkorn SemiBold and Hanken Grotesk Medium in
  `assets/og/`, from Google Fonts, under the same licence.
- Icons: Lucide (`lucide-react` 1.88), ISC licence.
