# Launch checklist

Work down the list before the site goes public. Items marked **blocker**
must be done; the site works without the rest but is poorer for it.

## From the client

- [ ] **Logo** as SVG (the header and footer use a typographic wordmark
      until then).
- [ ] **Verified company contacts**: head-office address (Hingoli or
      Ahmedabad: the skeleton has both), phone, WhatsApp number, email
      domain, agent and farmer support lines with hours, a Google Maps link
      and the head office's position, social profile links, the WhatsApp
      channel link. Fill `src/content/site.ts`; nothing shows until then.
- [ ] **High-resolution packshots** for all eight products (six are
      180–240px renders), the missing specs and application methods for
      seven products, and a review of every product claim.
- [ ] **Real field results**: crop, products, place, season, dates, area,
      remarks, before and after photographs, and the farmer's name with
      consent. No phone numbers.
- [ ] **YouTube videos** with quote, farmer, crop and product: farmers
      explaining their farming ("farmer videos about farming", the client's
      note on the brand proposal), peer demonstrations with context rather
      than praise, including women and farmers of different generations.
      The first one switches on the homepage's "Farmer videos" offer and
      the Learn hub's videos.
- [ ] **One documented field story** with the farmer's permission (the
      proposal's "what we align on next").
- [ ] Their own photographs to replace the stand-ins: the three hero
      slides, the About banner, the practices photograph, the blog covers,
      a higher-resolution campaign photograph, and team portraits.
- [ ] Team names, roles and bios; company milestones; partner towns; the
      product catalogue PDF.
- [ ] **Confirm what the callback promises**: "We call back within 24–48
      hours, in Marathi or English" (24–48 hours is the skeleton's own
      contact promise; Marathi comes from the founder brief).
- [ ] **Decide on the proposal's open points**: the "Pine & clay" colours and
      fonts (the site keeps its current look until they are confirmed), and
      the anatomy of an Oceania farmer, which the proposal's "less
      ideal-farmer metaphors" argues against but the client's skeleton asks
      for (it stays until they say otherwise).
- [ ] **Approval of all drafted copy**: the brand line "Let's understand
      farming together", the four offers on the homepage, hero slides, anatomy insights,
      About page, the five guides, the FAQ, and the **privacy policy**
      (including its two-year retention period and the Digital Personal
      Data Protection Act reference).

## Accounts and settings

- [ ] **Google Sheet** with tabs `Enquiries` and `Subscribers`, shared
      (Editor) with a Google Cloud service account; set
      `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `GOOGLE_SHEET_ID`.
      Header rows, in this order. Enquiries: Received, Page, Form, Role,
      Name, Mobile, Email, Village, Crop, Acres, Product, Message, Interest.
      Subscribers: Received, Email, Page, Consent version.
- [ ] **SMTP** account for enquiry alerts; set `SMTP_HOST`, `SMTP_PORT`,
      `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `ENQUIRY_TO`.
- [ ] Build with `SITE_ENV=production` and `SITE_URL` set to the real
      origin (both are baked in; canonicals, the sitemap and share images
      use `SITE_URL`). Leave `FORMS_TEST_SINK_FILE` unset.
- [ ] Hosting chosen (Vercel, or any Docker host; see the README), the
      domain's DNS pointed at it, HTTPS on.

## Checks on the production build

- [ ] `npm run typecheck && npm run lint && npm test` pass.
- [ ] `npm run check:samples -- --expect absent` after
      `SITE_ENV=production SITE_URL=https://… npm run build`: no skeleton
      samples shipped. (A production build without `SITE_URL` stops on
      purpose.)
- [ ] `npm run e2e:prod` passes (no samples, no placeholder contacts, the
      guides published, crawlers allowed).
- [ ] **Forms, live**: send the contact form, the farm form, a callback
      request (from the phone bar and from "Order" on a product page) and
      the newsletter once each; confirm each row in the Sheet and the alert
      email in the inbox.
- [ ] The India map still matches the Survey of India's political map
      (see `docs/CREDITS.md`).
- [ ] Photo credits in the footer cover every stand-in still in use.
- [ ] Lighthouse (mobile) on `/`, `/products/halad-special` and a guide:
      Performance 90 or more; SEO, Accessibility and Best Practices 100.
- [ ] A real iPhone (Safari) and an Android phone (Chrome): the contact bar
      never covers a field the keyboard or an error message jumps to; menu, forms,
      the anatomy, the gallery filters, the before/after sliders.

## After launch

- [ ] Google Search Console and Bing Webmaster Tools: verify the domain,
      submit `/sitemap.xml`, check coverage after a week.
- [ ] Remove the review site's credentials, or keep the review build
      private behind them.
- [ ] Watch the Enquiries sheet for spam; add Cloudflare Turnstile only if
      the honeypot and timing check are not enough.
