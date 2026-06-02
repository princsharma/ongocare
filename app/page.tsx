import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { TrustStrip } from "@/components/landing/trust-strip";
import { FeaturedServices } from "@/components/landing/featured-services";
import { ServicesGrid } from "@/components/landing/services-grid";
import { HowItWorks } from "@/components/landing/how-it-works";
import { WhyOngoCare } from "@/components/landing/why-ongocare";
import { Testimonials } from "@/components/landing/testimonials";
import { Resources } from "@/components/landing/resources";
import { ForBusiness } from "@/components/landing/for-business";
import { FAQ } from "@/components/landing/faq";
import { FinalCTA } from "@/components/landing/final-cta";
import { Footer } from "@/components/landing/footer";
import { StickyCTA } from "@/components/landing/sticky-cta";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="page-main">
        <Hero />
        <TrustStrip />
        <FeaturedServices />
        {/* <ServicesGrid /> */}
        <HowItWorks />
        <WhyOngoCare />
        <Testimonials />
        {/* <Resources /> */}
        <ForBusiness />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <StickyCTA />
    </>
  );
}
