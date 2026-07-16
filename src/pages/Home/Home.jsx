import Hero from "../../components/Hero/Hero";
import BrandsStrip from "../../components/BrandsStrip/BrandsStrip";
import Satisfaction from "../../components/Satisfaction/Satisfaction";
import CapabilitiesSection from "../../components/CapabilitiesSection/CapabilitiesSection";
import IndustriesSection from "../../components/IndustriesSection/IndustriesSection";
import BrandPartnersSection from "../../components/BrandPartnersSection/BrandPartnersSection";
import TestimonialsSection from "../../components/TestimonialsSection/TestimonialsSection";
import HelloCTA from "../../components/HelloCTA/HelloCTA";
import "./Home.css";

export default function Home({ navigate }) {
  return (
    <div className="page">
      <Hero navigate={navigate} />
      {/* <BrandsStrip /> */}
      <Satisfaction />
      <CapabilitiesSection />
      <IndustriesSection />
      <BrandPartnersSection navigate={navigate} />
      {/* <TestimonialsSection /> */}
      <HelloCTA navigate={navigate} />
    </div>
  );
}