import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Gamepad2, Globe, Mail, Newspaper } from 'lucide-react';
import BrandIcon from '../components/BrandIcon';
import SteamCard from '../components/SteamCard';
import studioLogo from '../assets/studio_ship_transparent.png';
import { socials } from '../data/socials';
import { useI18n } from '../i18n';
import LangSwitch from '../components/LangSwitch';
import '../styles/Links.css';

const easeOut = [0.16, 1, 0.3, 1] as const;

const EMAIL = 'info@massivedreamers.com';

export default function Links() {
  const { lang, t, to } = useI18n();
  const l = t.links;

  const sitePages = [
    { icon: Globe, label: l.website, detail: 'massivedreamers.com', to: '/' },
    { icon: Gamepad2, label: l.allGames, detail: l.allGamesDetail, to: '/games' },
    { icon: Newspaper, label: t.nav.news, detail: l.newsDetail, to: '/news' },
  ];

  return (
    <div className="links-page">
      <div className="links-cover" aria-hidden />

      <motion.main
        className="links-main"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: easeOut }}
      >
        <Link to={to('/')} className="links-brand">
          <img src={studioLogo} alt="" className="links-brand-logo" />
          <span>Massive Dreamers</span>
        </Link>

        <section className="links-hero">
          <span className="links-hero-meta">{l.meta}</span>
          <h1 className="links-hero-title">Mind Your Stay</h1>
          <p className="links-hero-copy">
            {l.copy}
          </p>
          <div className="links-hero-actions">
            <SteamCard />
            <Link to={to('/mind-your-stay')} className="links-btn-ghost">
              {l.aboutGame}
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        <nav className="links-group" aria-label={l.followLabel}>
          <h2 className="links-group-title">{l.followTitle}</h2>
          <ul>
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="links-row"
                >
                  <span className="links-row-icon">
                    <BrandIcon name={social.icon} size={20} />
                  </span>
                  <span className="links-row-label">{social.label}</span>
                  <span className="links-row-detail">
                    {lang === 'az' ? (social.handleAz ?? social.handle) : social.handle}
                  </span>
                  <ArrowUpRight size={18} className="links-row-arrow" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="links-group" aria-label={l.studio}>
          <h2 className="links-group-title">{l.studio}</h2>
          <ul>
            {sitePages.map((page) => (
              <li key={page.to}>
                <Link to={to(page.to)} className="links-row">
                  <span className="links-row-icon">
                    <page.icon size={20} strokeWidth={1.75} />
                  </span>
                  <span className="links-row-label">{page.label}</span>
                  <span className="links-row-detail">{page.detail}</span>
                  <ArrowRight size={18} className="links-row-arrow" />
                </Link>
              </li>
            ))}
            <li>
              <a href={`mailto:${EMAIL}`} className="links-row">
                <span className="links-row-icon">
                  <Mail size={20} strokeWidth={1.75} />
                </span>
                <span className="links-row-label">{l.email}</span>
                <span className="links-row-detail">{EMAIL}</span>
                <ArrowUpRight size={18} className="links-row-arrow" />
              </a>
            </li>
          </ul>
        </nav>

        <footer className="links-footer">
          <span>{l.footer}</span>
          <span>© {new Date().getFullYear()} Massive Dreamers</span>
          <LangSwitch up />
        </footer>
      </motion.main>
    </div>
  );
}
