import { logo } from '../assets/icons';
import './Footer.css';
import { footerLinks } from '../constants';

const Footer = () => {
  return (
    <footer id="footer" className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <a href="#hero" className="footer-logo" aria-label="Back to top">
            <img src={logo} alt="MNTN" width={108} height={24} />
          </a>

          <p className="footer-description">
            Get out there &amp; discover your next slope, mountain &amp; destination!
          </p>

          <p className="footer-copyright">
            Copyright 2020 MNTN, Inc. Terms &amp; Privacy
            <span>A concept by Kryston Schwarze</span>
          </p>
        </div>

        <div className="footer-links-grid">
          {footerLinks.map((section) => (
            <div key={section.title} className="footer-column">
              <h4 className="footer-heading">{section.title}</h4>
              <ul>
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a href={link.link}>{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
