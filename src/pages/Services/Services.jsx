import ServicesHero from "../../components/Services/ServicesHero/ServicesHero";
import ServicesStats from "../../components/Services/ServicesStats/ServicesStats";
import ServicesGrid from "../../components/Services/ServicesGrid/ServicesGrid";
import ServicesProcess from "../../components/Services/ServicesProcess/ServicesProcess";
import ServicesCapabilities from "../../components/Services/ServicesCapabilities/ServicesCapabilities";
import ServicesFeaturedProducts from "../../components/Services/ServicesFeaturedProducts/ServicesFeaturedProducts";
import BrandPartnersSection from "../../components/BrandPartnersSection/BrandPartnersSection";
import ServicesIndustries from "../../components/Services/ServicesIndustries/ServicesIndustries";
import ServicesFAQ from "../../components/Services/ServicesFAQ/ServicesFAQ";
import HelloCTA from "../../components/HelloCTA/HelloCTA";

export default function Services({ navigate }) {
  return (
    <div className="page services-page">
      <ServicesHero />
      {/* <ServicesStats /> */}
      <ServicesGrid navigate={navigate} />
      <ServicesProcess />
      <ServicesCapabilities />
      {/* <ServicesFeaturedProducts navigate={navigate} /> */}
      <BrandPartnersSection navigate={navigate} />
      <ServicesIndustries />
      <ServicesFAQ />
      <HelloCTA navigate={navigate} />
    </div>
  );
}
SHA256:WNOCF9Oj2zaeILNz3hliTJm/i6dyq4s1G9MDGpAU1Qc williamsalpha2001@gmail.com