# Adding and changing content

Everything the site says lives in this repository: typed modules in
`src/content/`, posts in `content/blog/`, images beside them. Change a file,
run the checks, commit, deploy. There is no CMS.

Run these after every change; they catch most mistakes before a visitor can:

```bash
npm run typecheck && npm run lint && npm test
```

The content-integrity tests fail on a duplicate slug, a result or story
naming a product or crop that does not exist, a story without a valid
YouTube link, any field called phone or mobile on a farmer, an icon the
site does not have, and a library photograph without a credit.

## Consent first

Every farmer's name, photograph, quote and video needs that farmer's
consent before it goes on the site. **Never add a farmer's phone number**:
the types have no field for one and the tests reject it. Company phone
numbers go in `src/content/site.ts` only.

## A product

1. Add an entry to `src/content/products.ts` (slug, name, category, summary,
   description paragraphs, packaging, dosage, application, methods,
   images, `featured`, `order`). Only the specs you have: empty ones stay
   off the page.
2. Put the packshot in `src/content/images/products/` and import it: a
   PNG or JPEG on a plain background, at least 1200px tall. It never shows
   larger than its own size, so a small packshot looks small.
3. Add the slug to `PRODUCT_SLUGS` in `src/lib/known-routes.ts` (the test
   fails until you do), so the product's address answers.
4. A product's application `methods` decide the method pages: a method
   with no product has no page, and its footer link points to /products.
   When a new method comes into use, add it to `METHODS_IN_USE` there too.

## A field result (testimonials page, gallery, product pages)

Add an entry to `src/content/results.ts`: crop, products used (slugs),
place (village, taluka, district), season, caption, and if you have them
sowing date, acres, remarks and the farmer's name. The before and after
photographs go in `src/content/images/results/`: the same framing for both,
landscape, at least 1200px wide.

## A farmer's video

Add an entry to `src/content/stories.ts`: the video's 11-character
YouTube ID (the part after `v=` in a watch link, or after `youtu.be/`; the
tests reject a whole link), title, quote, farmer's name, place, crop,
products, the duration as ISO 8601 (`PT2M15S` for 2:15) and the upload
date. Set `onHome: true` for the homepage slider. The page shows YouTube's
still and loads the video only when someone presses play.

The first real video also switches on two things that stay hidden until
then, so neither ever leads to an empty section: the "Farmer videos" offer
on the homepage ("Where would you like to start?") and the "Farmer videos
about farming" row at the top of the Learn hub (`/blog`). The client asked
for videos of farmers explaining their farming, so prefer peer
demonstrations with context (what was done, when, and why) over praise,
and include women and farmers of different generations.

## A blog post

1. Add `content/blog/<slug>.mdx`; the file name is the address
   (`/blog/<slug>`). Start with frontmatter:

   ```yaml
   ---
   title: "Mulching: keep moisture where the roots are"
   description: "50 to 160 characters: what search engines show under the title."
   date: "2027-01-15"
   category: practices        # articles | practices | innovations | crop-guides
   cover: drip-irrigation     # a name from src/content/blog-covers.ts
   coverAlt: "What the cover photograph shows"
   relatedProducts: ["halad-special"]
   draft: true                # optional: hidden on the live site until removed
   ---
   ```

2. Write the body in Markdown. Use `##` for sections: three or more give the
   post its "On this page" contents.
3. Add the slug to `BLOG_SLUGS` in `src/lib/known-routes.ts` (and the
   category to `BLOG_CATEGORIES_IN_USE` if it is the first post in it).
4. For a new cover, put the photograph (landscape, at least 2000px wide) in
   `src/content/images/library/` and add it to `covers` and `COVER_FILES`
   in `src/content/blog-covers.ts`. A photograph you did not take needs its
   credit in `src/content/credits.ts`.

A missing or wrong field stops the build and names the file.

## Team, milestones, partners, FAQ

- Team: `src/content/team.ts` (name, role, bio paragraphs, initials, photo:
  portrait, at least 800px wide).
- Milestones: `src/content/timeline.ts` (year, title, optional text). The
  page sorts them.
- Partner towns: `src/content/partners.ts` (town, district, state,
  latitude, longitude, agent or distributor).
- FAQ: `src/content/faq.ts`. The FAQ page and its structured data follow.

## Company contacts and social links

`src/content/site.ts`. Contacts stay `null`, and so stay hidden, until the
client has verified every detail; then fill in the address, phone, WhatsApp,
email, map link, head office position (`hq`) and support lines. Social
links, the WhatsApp channel and the catalogue appear only once given. The
real phone and WhatsApp numbers also add Call and WhatsApp buttons to the
contact bar on phones, beside "Request a callback".

## Callback requests and the four offers

"Request a callback" (the phone contact bar, the homepage offers, and
"Order {product}" on each product page) saves a row to the Enquiries sheet
with the form `callback`, the visitor's name and mobile, the product when
ordering, and what they asked for, in words, in the last column,
**Interest**: Order products, Crop advice, Field visit or demo, or
Something else. The words live in `src/lib/forms/interests.ts`; the offers'
copy is in `src/content/home.ts`. Ordering is always a call back from the
team: the site shows no prices and takes no payment.

## Photographs in general

The client's own photographs replace the stand-ins: replace the file, keep
its name or update the import, and remove its credit from
`src/content/credits.ts`. Hero and banner photographs: at least 2400px wide.

## The samples

Skeleton examples (six results, four stories, placeholder team, milestones,
partners and masked contacts) live in `src/content-samples/`. They show
only on development and review builds and are never in a production build
(`npm run check:samples -- --expect absent` proves it). Once a collection
has real entries, the samples for it no longer matter; when all of them do,
the folder can go, with its alias in `next.config.ts`.
