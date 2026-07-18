import { FaLinkedinIn, FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";
import "./SocialFloatBar.css";

const links = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/infinite-holdings-ltd/", Icon: FaLinkedinIn, className: "social-linkedin" },
  { name: "Instagram", href: "https://instagram.com/infiniteholdingsltd", Icon: FaInstagram, className: "social-instagram" },
  { name: "Facebook", href: "https://facebook.com/infiniteholdingslimited", Icon: FaFacebookF, className: "social-facebook" },
  { name: "WhatsApp", href: "https://wa.me/2348023271927", Icon: FaWhatsapp, className: "social-whatsapp" },
];

export default function SocialFloatBar() {
  return (
    <div className="social-float-bar" aria-label="Social media links">
      {links.map(({ name, href, Icon, className }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`social-float-btn ${className}`}
          aria-label={name}
        >
          <Icon />
          <span className="social-float-tooltip">{name}</span>
        </a>
      ))}
    </div>
  );
}