import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaYoutube, FaWhatsapp } from "react-icons/fa";
import { FiMapPin, FiMail, FiPhone } from "react-icons/fi";
import { LOGO } from "../../constants/images";
import "./Footer.css";

export default function Footer({ navigate }) {
  const go = (p) => { navigate(p); window.scrollTo(0, 0); };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <img src={LOGO} alt="Infinite Holdings" className="nav-logo-img" />
            <p className="footer-desc">
              Nigeria's trusted security & safety solutions partner since 1989. Engineering excellence for a safer tomorrow.
            </p>
            <div className="footer-social">
              <button className="footer-social-btn"><FaTwitter size={14} /></button>
              <button className="footer-social-btn"><FaInstagram size={14} /></button>
              <button className="footer-social-btn"><FaLinkedinIn size={14} /></button>
              <button className="footer-social-btn"><FaFacebookF size={14} /></button>
              <button className="footer-social-btn"><FaYoutube size={14} /></button>
              <button className="footer-social-btn"><FaWhatsapp size={14} /></button>
            </div>
          </div>

          <div>
            <div className="footer-col-title">Company</div>
            <ul className="footer-links">
              <li><button onClick={() => go("home")}>Home</button></li>
              <li><button onClick={() => go("about")}>About Us</button></li>
              <li><button onClick={() => go("services")}>Services</button></li>
              <li><button onClick={() => go("blog")}>Insights</button></li>
              <li><button onClick={() => go("contact")}>Contact</button></li>
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Solutions</div>
            <ul className="footer-links">
              <li><button onClick={() => go("services")}>CCTV Surveillance</button></li>
              <li><button onClick={() => go("services")}>Access Control</button></li>
              <li><button onClick={() => go("services")}>Fire Safety</button></li>
              <li><button onClick={() => go("services")}>Solar Power</button></li>
              <li><button onClick={() => go("services")}>GPS Tracking</button></li>
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Get in Touch</div>
            <div className="footer-contact-item">
              <div className="footer-contact-icon"><FiMapPin size={15} /></div>
              <div>
                <div className="footer-contact-label">Location</div>
                <div className="footer-contact-value">Lagos, Nigeria</div>
              </div>
            </div>
            <div className="footer-contact-item">
              <div className="footer-contact-icon"><FiMail size={15} /></div>
              <div>
                <div className="footer-contact-label">Email</div>
                <div className="footer-contact-value">infiniteholdingsltd@gmail.com</div>
              </div>
            </div>
            <div className="footer-contact-item">
              <div className="footer-contact-icon"><FiPhone size={15} /></div>
              <div>
                <div className="footer-contact-label">Phone</div>
                <div className="footer-contact-value">+234 802 327 1927</div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 <span>Infinite Holdings Ltd.</span> Est. 1989 — All rights reserved.</p>
          <div className="footer-bottom-right">
            <p>Powered by Alpha Technological Gurus Limited</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
