import {
  Car,
  Droplets,
  Hammer,
  Laptop,
  Scissors,
  UtensilsCrossed,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type Trade = {
  slug: string;
  title: string;
  summary: string;
  icon: LucideIcon;
};

/**
 * SAMPLE DATA: replace with the Board's real trade list.
 * Later this will come from the CMS instead of this file.
 */
export const sampleTrades: Trade[] = [
  {
    slug: "welding-and-fabrication",
    title: "Welding & Fabrication",
    summary: "Join and shape metal for construction, machinery and repairs.",
    icon: Wrench,
  },
  {
    slug: "fashion-and-tailoring",
    title: "Fashion & Tailoring",
    summary:
      "Design, cut and sew clothing, from everyday wear to special occasions.",
    icon: Scissors,
  },
  {
    slug: "ict-and-computer-skills",
    title: "ICT & Computer Skills",
    summary:
      "Build practical digital skills for work, business and further study.",
    icon: Laptop,
  },
  {
    slug: "electrical-installation",
    title: "Electrical Installation",
    summary: "Wire, install and maintain electrical systems safely.",
    icon: Zap,
  },
  {
    slug: "auto-mechanics",
    title: "Auto Mechanics",
    summary: "Diagnose and repair vehicles, from engines to electrics.",
    icon: Car,
  },
  {
    slug: "carpentry-and-joinery",
    title: "Carpentry & Joinery",
    summary: "Craft furniture, doors and fittings from wood.",
    icon: Hammer,
  },
  {
    slug: "plumbing-and-pipe-fitting",
    title: "Plumbing & Pipe Fitting",
    summary: "Install and maintain water supply and drainage systems.",
    icon: Droplets,
  },
  {
    slug: "catering-and-hospitality",
    title: "Catering & Hospitality",
    summary:
      "Prepare food and deliver great service for homes, events and hotels.",
    icon: UtensilsCrossed,
  },
];
