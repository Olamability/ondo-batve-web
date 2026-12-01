export type NewsPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO format: YYYY-MM-DD
};

/**
 * SAMPLE DATA: these are placeholders, NOT real announcements.
 * Remove before launch. Later this will come from the CMS.
 */
export const sampleNews: NewsPost[] = [
  {
    slug: "sample-trade-test-update",
    title: "Sample: Trade test registration update",
    excerpt:
      "Placeholder text showing how a news summary will look on the homepage.",
    category: "Trade Test",
    date: "2026-11-20",
  },
  {
    slug: "sample-college-visit",
    title: "Sample: Technical college inspection visit",
    excerpt:
      "Placeholder text showing how a news summary will look on the homepage.",
    category: "Institutions",
    date: "2026-11-12",
  },
  {
    slug: "sample-partnership",
    title: "Sample: New training partnership announced",
    excerpt:
      "Placeholder text showing how a news summary will look on the homepage.",
    category: "Partnerships",
    date: "2026-11-03",
  },
];
