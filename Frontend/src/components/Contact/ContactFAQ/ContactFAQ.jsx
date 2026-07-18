import { useState } from "react";
import "./ContactFAQ.css";

const faqs = [
  { q: "How quickly can you deploy a CCTV system?", a: "Standard residential and SME installations complete in 2–5 business days. Enterprise and multi-site deployments typically run 7–21 days depending on scope and infrastructure." },
  { q: "Do you offer maintenance contracts?", a: "Yes — we offer annual and half-yearly preventive maintenance programs covering diagnostics, firmware updates, cleaning, replacement of consumables, and priority support." },
  { q: "Which brands do you work with?", a: "Hikvision, Motorola, Icom, Kenwood, Honeywell/Gent, ZKTeco, Apollo, Paxton, Victron, Delta, Axis, Bosch, Samsung and many more. We are authorized dealers with factory-trained engineers." },
  { q: "Do you operate outside Lagos?", a: "Absolutely. We serve all 36 states of Nigeria and have completed major projects across Abuja, Port Harcourt, Kano, Kaduna, Enugu, and the entire sub-region of Africa." },
  { q: "Can I get a free site survey and quote?", a: "Yes — our pre-sales engineers offer complimentary site surveys for projects above ₦500,000. Contact us to schedule a visit." },
  { q: "Is emergency support really 24/7?", a: "For contracted clients, yes — we operate a 24/7 NOC with guaranteed response SLAs. For non-contracted clients, business hours apply with best-effort after-hours support." },
];

export default function ContactFAQ() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="contact-faq">
      <div className="faq-shell">
        <div className="section-head">
          <div className="pill" style={{ display: "inline-flex" }}>
            <span className="pill-dot" /> Frequently Asked
          </div>
          <h2 className="section-title">Got a <span>question?</span></h2>
        </div>

        <div className="faq-list">
          {faqs.map((f, i) => (
            <div key={i} className={`faq-item ${openFaq === i ? "open" : ""}`}>
              <div className="faq-q" onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                <div className="faq-q-text">{f.q}</div>
                <div className="faq-toggle">+</div>
              </div>
              <div className="faq-a">
                <div className="faq-a-inner">{f.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}