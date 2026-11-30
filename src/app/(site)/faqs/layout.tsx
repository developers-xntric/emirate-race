import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQs | Emirates Villages Run Series 2026",
  description: "Frequently asked questions about the Emirates Villages Run Series 2026.",
  alternates: { canonical: "/faqs" },
};

export default function FaqsLayout({ children }: { children: React.ReactNode }) {
  return children;
}