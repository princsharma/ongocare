import type { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { ContactSection } from "@/components/contact/contact-section";

export const metadata: Metadata = {
  title: "Contact Us | Ongo Care",
  description:
    "Get in touch with Ongo Care for questions about treatments, billing, your account, or partnerships.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="page-main">
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
