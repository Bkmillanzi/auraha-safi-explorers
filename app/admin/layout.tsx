import type { Metadata } from "next";
import "./admin.css";

export const metadata: Metadata = {
  title: "Site editor — Auraha Safi Explorers",
  // The editor is reachable by anyone who knows the address — it has to be, on
  // a static site — but nothing can be changed without a token. Keep it out of
  // search results all the same.
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
