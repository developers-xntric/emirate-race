import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vendor Registration | Emirates Villages Run Series 2026",
  description: "Apply to become a vendor for the Emirates Villages Run Series 2026.",
  alternates: { canonical: "/vendor-form-2026" },
};

export default function VendorFormLayout({ children }: { children: React.ReactNode }) {
  return children;
}