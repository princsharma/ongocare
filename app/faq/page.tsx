import type { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { FaqSection } from "@/components/faq/faq-section";

export const metadata: Metadata = {
  title: "FAQ | Ongo Care",
  description:
    "Answers to common questions about Ongo Care — treatments, pricing, providers, shipping, and privacy.",
};

export default function FaqPage() {
  return (
    <>
      <Navbar />
      <main className="page-main">
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
