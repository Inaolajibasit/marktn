import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description: "Explore MARKTN's Femme Nature campaign: community-led casting, storytelling and public relations.",
  alternates: { canonical: "/work" },
};

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return children;
}
