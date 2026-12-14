import { Link } from 'react-router-dom';
import studioLogo from '../assets/studio_ship_transparent.png';
import { socials } from '../data/socials';
import { useI18n } from '../i18n';
import LangSwitch from './LangSwitch';
import '../styles/Footer.css';

export default function Footer() {
  const { t, to } = useI18n();

  return (
    <footer className="footer-section">
      <div className="footer-container">
        
        <div className="footer-top">
          <div className="footer-brand">
            <Link to={to('/')} className="footer-logo-link">
              <img src={studioLogo} alt="Massive Dreamers" className="footer-logo-img" />
              <h3 className="footer-logo-text">Massive Dreamers</h3>
            </Link>
            <p className="footer-desc">
              {t.footer.desc}
            </p>
          </div>
          
          <div className="footer-links-grid">
            <div className="footer-link-group">
              <h4 className="footer-col-title">{t.footer.studio}</h4>
              <ul>
                <li><Link to={to('/games')}>{t.nav.games}</Link></li>
                <li><Link to={to('/news')}>{t.nav.news}</Link></li>
                <li><Link to={to('/about')}>{t.nav.aboutUs}</Link></li>
                <li><Link to={to('/contact')}>{t.nav.contact}</Link></li>
              </ul>
            </div>
            
            <div className="footer-link-group">
              <h4 className="footer-col-title">{t.footer.community}</h4>
              <ul>
                {socials.map((social) => (
                  <li key={social.label}>
                    <a href={social.href} target="_blank" rel="noopener noreferrer">{social.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="footer-link-group">
              <h4 className="footer-col-title">{t.footer.legal}</h4>
              <ul>
                <li><Link to={to('/contact')}>{t.footer.support}</Link></li>
                <li><Link to={to('/about')}>{t.footer.privacy}</Link></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-copyright">© {new Date().getFullYear()} Massive Dreamers. {t.footer.rights}</div>
          <LangSwitch up />
        </div>
        
      </div>
    </footer>
  );
}
