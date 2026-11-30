import { usePortfolio } from '../../context/PortfolioContext';
import { developer, socialLinks } from '../../data/portfolioData';
import {
  FaGithub,
  FaLinkedinIn,
  FaWhatsapp,
  FaInstagram,
  FaFacebookF
} from 'react-icons/fa';
import { ArrowUp, Mail } from 'lucide-react';
import yLogoBlack from '../../assets/logos/y.png';
import yLogoWhite from '../../assets/logos/y-white.png';
import './Footer.css';

const FOOTER_NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Technical Expertise', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' }
];

const SOCIAL_ICON_MAP = {
  FaGithub: FaGithub,
  FaLinkedin: FaLinkedinIn,
  FaWhatsapp: FaWhatsapp,
  FaInstagram: FaInstagram,
  FaFacebook: FaFacebookF
};

export default function Footer() {
  const { theme, navigateToSection } = usePortfolio();
  const currentYear = new Date().getFullYear();
  const currentLogo = theme === 'dark' ? yLogoWhite : yLogoBlack;

  const handleNavClick = (e, link) => {
    e.preventDefault();
    if (navigateToSection) {
      navigateToSection(link.id, link.href);
    } else {
      const target = document.querySelector(link.href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer" id="footer">
      <div className="container footer__inner">
        <div className="footer__grid">
          {/* LEFT – Personal Branding */}
          <div className="footer__brand-col">
            <a
              href="#home"
              className="footer__brand"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              aria-label="Back to top — youssef.dev"
            >
              <img
                src={currentLogo}
                alt={`${developer.firstName} ${developer.lastName} Logo`}
                width="36"
                height="26"
                className="footer__logo-img"
              />
              <span className="footer__brand-text">
                youssef<span className="footer__brand-dot">.dev</span>
              </span>
            </a>

            <p className="footer__description">
              Building digital experiences with clean code, thoughtful design, and scalable architecture.
            </p>

            <div className="footer__availability">
              <span className="footer__availability-dot" aria-hidden="true" />
              <span>Available for new opportunities</span>
            </div>
          </div>

          {/* CENTER – Navigation */}
          <nav className="footer__nav-col" aria-label="Footer navigation">
            <h3 className="footer__heading">Navigation</h3>
            <ul className="footer__nav-list">
              {FOOTER_NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="footer__nav-link"
                    onClick={(e) => handleNavClick(e, link)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* RIGHT – Let's Connect */}
          <div className="footer__connect-col">
            <h3 className="footer__heading">Let&rsquo;s Connect</h3>

            <div className="footer__socials">
              {socialLinks.map((social) => {
                const Icon = SOCIAL_ICON_MAP[social.icon];
                if (!Icon) return null;
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer__social-link"
                    aria-label={social.label}
                    title={social.label}
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>

            <a
              href={`mailto:${developer.email}`}
              className="footer__email-link"
            >
              <Mail size={14} aria-hidden="true" />
              <span>{developer.email}</span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="footer__bottom">
          <div className="footer__legal">
            <p className="footer__copyright">
              &copy; {currentYear} {developer.firstName} {developer.lastName}. All rights reserved.
            </p>
            <span className="footer__legal-sep" aria-hidden="true">&middot;</span>
            <p className="footer__crafted">
              Built with passion &amp; MERN Stack
            </p>
          </div>

          <button
            type="button"
            className="footer__top-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
