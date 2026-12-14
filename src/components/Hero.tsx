import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import steamLogo from '../assets/steamlogo.png';
import { STEAM_URL } from '../data/games';
import StudioHeader from './StudioHeader';
import { useI18n } from '../i18n';
import '../styles/Hero.css';

export default function Hero() {
  const { t } = useI18n();
  const scrollToTrailer = () => {
    document.getElementById('trailer')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-section-exact">
      <div className="hero-bg">
        <div className="hero-vignette"></div>
      </div>
      
      {/* Studio Header (Massive Dreamers) */}
      <StudioHeader />

      {/* Main Content */}
      <div className="hero-content-wrapper">
        <div className="hero-container">
          <div className="hero-main-text">
            <motion.h1 
              className="hero-huge-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            >
              MIND<br/>YOUR STAY
            </motion.h1>
            
            <motion.p 
              className="hero-subtitle-exact"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
            >
              {t.game.heroSubtitle}
            </motion.p>
            
            <motion.div 
              className="hero-buttons"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <a href={STEAM_URL} target="_blank" rel="noopener noreferrer" className="btn-solid">
                <img src={steamLogo} alt="Steam" className="steam-icon-btn" />
                {t.game.addToWishlist}
              </a>
              <button className="btn-outline" onClick={scrollToTrailer}>
                {t.game.watchTrailer} <Play size={13} fill="currentColor" className="icon-right" />
              </button>
            </motion.div>
          </div>
        </div>
      </div>

    </section>
  );
}
