import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | Ongo Care — Telehealth Treatments & Care Programs",
  description:
    "Explore Ongo Care services: GLP-1 weight loss, longevity, TRT, sexual health, lab testing, IV therapy, skin care, ESA letters, and more.",
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
