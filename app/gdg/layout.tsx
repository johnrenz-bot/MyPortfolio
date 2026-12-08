import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GDG — Developer Community Journey",
  description:
    "My Google Developer Groups journey: DevFest Manila 2026 onsite, GDG Cloud Manila DevFest, certificates, event photography, and continuous learning in the Google Developer ecosystem.",
  alternates: { canonical: "/gdg" },
};

export default function GDGPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
