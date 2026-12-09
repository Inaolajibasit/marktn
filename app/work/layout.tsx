import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description: "Explore MARKTN's Flawless Finish campaign for Rubellite Cosmetics and Femme Nature: creator storytelling, community and product launches.",
  alternates: { canonical: "/work" },
};

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return children;
}
