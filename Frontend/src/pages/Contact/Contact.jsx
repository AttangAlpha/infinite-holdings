import ContactHero from "../../components/Contact/ContactHero/ContactHero";
import ContactInfo from "../../components/Contact/ContactInfo/ContactInfo";
import ContactFAQ from "../../components/Contact/ContactFAQ/ContactFAQ";

export default function Contact() {
  return (
    <div className="page">
      <ContactHero />
      <ContactInfo />
      <ContactFAQ />
    </div>
  );
}