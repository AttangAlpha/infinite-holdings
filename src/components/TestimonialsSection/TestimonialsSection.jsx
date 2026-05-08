import { HiStar } from "react-icons/hi";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { IMG } from "../../constants/images";
import "./TestimonialsSection.css";

const testimonials = [
  { stars: 5, text: "Infinite Holdings delivered our entire CCTV and access control system on time and on budget. The team's professionalism is unmatched in Nigeria.", name: "Adeyemi Okafor", role: "Security Mgr., First Bank", img: IMG.testi1 },
  { stars: 5, text: "Their solar and inverter installation has been running flawlessly for over two years. Reliable technology, reliable people. Highly recommended.", name: "Chukwudi Eze", role: "Operations, Dangote", img: IMG.testi2 },
  { stars: 5, text: "We integrated their GPS fleet tracking across 200+ vehicles. The platform is intuitive and support responds within minutes — truly 24/7.", name: "Dr. Fatimah Abubakar", role: "Logistics Head, UNILAG", img: IMG.testi3 },
];

export default function TestimonialsSection() {
  const r = useScrollReveal();
  return (
    <section className="testi">
      <div className="container">
        <div className={`section-head ${r.className}`} ref={r.ref}>
          <div className="pill" style={{ display: "inline-flex" }}>
            <span className="pill-dot" /> Client Stories
          </div>
          <h2 className="section-title">What our <span>clients say</span><br />after working with us</h2>
        </div>
        <div className="testi-grid">
          {testimonials.map((t) => (
            <div key={t.name} className="testi-card">
              <div className="testi-quote">"</div>
              <div className="testi-rating">
                {Array.from({ length: t.stars }).map((_, i) => <HiStar key={i} />)}
              </div>
              <p className="testi-text">{t.text}</p>
              <div className="testi-author">
                <img src={t.img} alt={t.name} className="testi-avatar" loading="lazy" />
                <div>
                  <div className="testi-author-name">{t.name}</div>
                  <div className="testi-author-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}