export const siteConfig = {
  name: "Ondo State Board for Adult, Technical and Vocational Education",
  shortName: "Ondo BATVE",
  description:
    "The Ondo State Board for Adult, Technical and Vocational Education (BATVE) oversees technical colleges, skill acquisition centres and trade test certification across Ondo State.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_NG",
  themeColor: "#078540",
  contact: {
    address: "Akure, Ondo State, Nigeria",
  },
} as const;

export type SiteConfig = typeof siteConfig;
