export type College = {
  slug: string;
  name: string;
  location: string;
  type: "Government Technical College" | "Skill Acquisition Centre";
};

/**
 * PARTIAL LIST: only institutions verified so far. Replace with the
 * Board's complete list. Later this will come from the CMS.
 */
export const sampleColleges: College[] = [
  {
    slug: "government-technical-college-idanre",
    name: "Government Technical College, Idanre",
    location: "Idanre",
    type: "Government Technical College",
  },
  {
    slug: "government-technical-college-oka-akoko",
    name: "Government Technical College, Oka Akoko",
    location: "Oka Akoko",
    type: "Government Technical College",
  },
];
