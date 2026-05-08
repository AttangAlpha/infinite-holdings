import { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import "./ServicesFAQ.css";

const faqs = [
  {
    q: "Do you serve clients outside Lagos?",
    a: "Yes. We deploy and maintain installations across Nigeria and the wider Sub-Saharan region. Our riggers and engineers are accustomed to working in remote and rough terrain — from urban towers to off-grid rural sites.",
  },
  {
    q: "Do you handle ongoing maintenance after installation?",
    a: "Always. We undertake annual and half-yearly preventive and corrective maintenance for every system we install, keeping equipment at optimum performance year-round. We also provide 24/7 support for critical installations.",
  },
  {
    q: "Can you integrate with our existing systems?",
    a: "Yes. Most of our installations integrate with existing CCTV, access control, fire alarm and PA systems. We also handle migration from legacy analogue equipment to modern IP-based platforms without disrupting your operation.",
  },
  {
    q: "What's the typical lead time for a project?",
    a: "It depends on scale. A residential CCTV install can be completed within a week of consultation. Enterprise-grade access control or solar deployments typically take 2–6 weeks from site survey to commissioning. We agree timelines upfront and stick to them.",
  },
  {
    q: "Do you sell equipment without installation?",
    a: "Yes. We supply equipment for clients with their own engineering teams, and we offer training and commissioning support if needed. Our partnerships with Hikvision, Motorola, Apollo and others give us pricing and stock that few resellers match.",
  },
  {
    q: "What if I need something not listed on the site?",
    a: "Just ask. Our portfolio extends well beyond the categories on this page — if it's within security, safety, energy, telecommunications or IT, we can usually source it within days through our partner network.",
  },
];

function FAQItem({ faq, isOpen, onToggle }) {
  return (
    <div className={`svc-faq-item ${isOpen ? "open" : ""}`}>
      <button className="svc-faq-q" onClick={onToggle}>
        <span>{faq.q}</span>
        <span className="svc-faq-icon">{isOpen ? <FiMinus /> : <FiPlus />}</span>
      </button>
      <div className="svc-faq-a-wrap">
        <p className="svc-faq-a">{faq.a}</p>
      </div>
    </div>
  );
}

export default function ServicesFAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const r = useScrollReveal();

  return (
    <section className="svc-faq">
      <div className="svc-faq-shell">
        <div className={`section-head ${r.className}`} ref={r.ref}>
          <div className="pill" style={{ display: "inline-flex" }}>
            <span className="pill-dot" /> Common Questions
          </div>
          <h2 className="section-title">Things <span>worth knowing</span></h2>
          <p className="section-lead">
            Quick answers to what most clients ask before getting started.
          </p>
        </div>

        <div className="svc-faq-list">
          {faqs.map((faq, i) => (
            <FAQItem
              key={faq.q}
              faq={faq}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}