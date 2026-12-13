import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DEVCON — Community & Volunteer Portfolio",
  description:
    "My DEVCON Manila journey: volunteering as a Lead Learner at Hour of AI Philippines 2026, supporting Camp Run and CORE-AI, attending MUG Manila, and the Code.org certificate behind it.",
  alternates: { canonical: "/devcon" },
};

export default function DevconPageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
