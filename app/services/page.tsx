import { ServicesNavbar } from "@/components/services/services-navbar";
import { ServicesFooter } from "@/components/services/services-footer";
import { ServicesHero } from "@/components/services/services-hero";
import { ServicesCatalog } from "@/components/services/services-catalog";
import { ServicesHowItWorks } from "@/components/services/services-how-it-works";
import { ServicesCta } from "@/components/services/services-cta";

export default function ServicesPage() {
  return (
    <>
      <ServicesNavbar />
      <main>
        <ServicesHero />
        <ServicesCatalog />
        <ServicesHowItWorks />
        <ServicesCta />
      </main>
      <ServicesFooter />
    </>
  );
}
