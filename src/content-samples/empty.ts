// What production builds see instead of ./index.ts (aliased in next.config.ts).
import type { SampleBundle } from "@/content/types";

export const SAMPLE_SENTINEL = "";

export const samples: SampleBundle = {
  sentinel: "",
  results: [],
  stories: [],
  team: [],
  timeline: [],
  partners: [],
  contacts: null,
};
