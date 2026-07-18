import { useState } from "react";
import { FiMapPin, FiMail, FiPhone, FiMessageCircle, FiCheck, FiArrowUpRight } from "react-icons/fi";
import "./ContactInfo.css";

const methods = [
  { label: "Visit Us", title: "Our Headquarters", value: "Lagos, Nigeria — nationwide service", icon: <FiMapPin /> },
  { label: "Send Email", title: "Drop us a line", value: "info@infiniteholdingsltd.net", icon: <FiMail /> },
  { label: "Call Direct", title: "Speak to a specialist", value: "+234 816 955 6004", icon: <FiPhone /> },
];

export default function ContactInfo() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="contact-main">
      <div className="container contact-shell">
        <div className="contact-methods">
          {methods.map((m) => (
            <div key={m.title} className="contact-method-card">
              <div className="contact-method-icon">{m.icon}</div>
              <div className="contact-method-content">
                <div className="contact-method-label">{m.label}</div>
                <div className="contact-method-title">{m.title}</div>
                <div className="contact-method-value">{m.value}</div>
              </div>
              <div className="contact-method-arrow"><FiArrowUpRight size={14} /></div>
            </div>
          ))}

          <div className="contact-hours-card">
            <div className="contact-hours-label">Business Hours</div>
            <h3 className="contact-hours-title">When we're <em>available</em></h3>
            <div className="contact-hours-row"><span>Mon – Fri</span><span>8:00am – 6:00pm</span></div>
            <div className="contact-hours-row"><span>Saturday</span><span>9:00am – 3:00pm</span></div>
            <div className="contact-hours-row"><span>Sunday</span><span>Closed</span></div>
            <div className="contact-hours-row"><span>Emergency</span><span>24 / 7</span></div>
          </div>
        </div>

        <div className="contact-form-card">
          {submitted ? (
            <div className="contact-success">
              <div className="contact-success-icon"><FiCheck size={32} /></div>
              <h3>Message <em>received</em></h3>
              <p>Thanks for reaching out to Infinite Holdings. One of our specialists will review your request and respond within 24 hours — often much sooner.</p>
              <button className="btn btn-outline" onClick={() => setSubmitted(false)}>Send another message</button>
            </div>
          ) : (
            <>
              <div className="contact-form-head">
                <div className="pill" style={{ display: "inline-flex", marginBottom: 18 }}>
                  <span className="pill-dot" /> Request a Quote
                </div>
                <h2 className="contact-form-title">Tell us about<br />your <em>project</em></h2>
                <p className="contact-form-sub">Fill in the form — we'll reply with a free consultation.</p>
              </div>

              <form className="contact-form" onSubmit={submit}>
                <div className="contact-form-row">
                  <div className="contact-field">
                    <label>Full name *</label>
                    <input name="name" value={form.name} onChange={handle} placeholder="John Adebayo" required />
                  </div>
                  <div className="contact-field">
                    <label>Company</label>
                    <input name="company" placeholder="Your organization" />
                  </div>
                </div>

                <div className="contact-form-row">
                  <div className="contact-field">
                    <label>Email *</label>
                    <input type="email" name="email" value={form.email} onChange={handle} placeholder="your@email.com" required />
                  </div>
                  <div className="contact-field">
                    <label>Phone</label>
                    <input name="phone" value={form.phone} onChange={handle} placeholder="+234 800 000 0000" />
                  </div>
                </div>

                <div className="contact-field">
                  <label>Service needed *</label>
                  <select name="service" value={form.service} onChange={handle} required>
                    <option value="">Select a service</option>
                    <option>CCTV Surveillance</option>
                    <option>Fire Alarm & Suppression</option>
                    <option>Access Control & Biometrics</option>
                    <option>Two-Way Radio Systems</option>
                    <option>Vehicle & Asset Tracking</option>
                    <option>Solar & Power Solutions</option>
                    <option>PABX & PA Systems</option>
                    <option>Network Cabling</option>
                    <option>Multiple Services</option>
                    <option>Something else</option>
                  </select>
                </div>

                <div className="contact-field">
                  <label>Project details *</label>
                  <textarea name="message" value={form.message} onChange={handle} placeholder="Tell us about your project, location, timeline, and any specific requirements…" required />
                </div>

                <button type="submit" className="contact-submit">
                  Send Request <FiArrowUpRight size={16} />
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}