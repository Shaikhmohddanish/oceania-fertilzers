import type { SiteSettings } from "./types";

// Contacts, social links, the WhatsApp channel and the catalogue stay empty
// until the client verifies them; nothing renders for an empty value.
export const site: SiteSettings = {
  name: "Oceania Fertilizers",
  tagline: "Premium agri input solutions",
  contacts: null,
  social: {},
};
