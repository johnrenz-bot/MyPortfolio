import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DEVCON — My Developer Community Journey",
  description:
    "My DEVCON Manila community experiences: volunteering at Camp Run, CORE-AI, and MUG Manila; event photography; verified recognition; and a community timeline.",
  alternates: { canonical: "/devcon" },
};

export default function DevconPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
