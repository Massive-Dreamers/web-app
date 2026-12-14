import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X, CheckCircle2 } from 'lucide-react';
import steamLogo from '../assets/steamlogo.png';
import { STEAM_URL } from '../data/games';
import { useNewsletterSignup } from '../hooks/useNewsletterSignup';
import { useI18n } from '../i18n';
import '../styles/Release.css';

export default function Release() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const signup = useNewsletterSignup('release-modal');
  const { t } = useI18n();

  const isSubmitted = signup.status === 'success';

  const handleSubmit = async (e: React.FormEvent) => {
    await signup.submit(e);
  };

  // Keep the original behaviour: the modal closes itself once the visitor
  // has had a few seconds to read the confirmation.
  useEffect(() => {
    if (!isSubmitted) return;
    const timer = setTimeout(() => setIsModalOpen(false), 3000);
    return () => clearTimeout(timer);
  }, [isSubmitted]);

  return (
    <section className="release-section" id="release">
      {/* Background Image & Vignette */}
      <div className="release-bg"></div>
      <div className="release-vignette"></div>
      
      <div className="release-container">
        <motion.div 
          className="release-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="release-tag">{t.game.releaseTag}</div>
          <h1 className="release-year">2027</h1>
          
          <div className="release-action">
            <a href={STEAM_URL} target="_blank" rel="noopener noreferrer" className="wishlist-btn">
              <img src={steamLogo} alt="Steam" className="steam-btn-icon" />
              {t.game.wishlistNow} <span>→</span>
            </a>
            <button className="notify-btn" onClick={() => setIsModalOpen(true)}>
              <Bell size={15} /> {t.game.getNotified}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Notification Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="notify-modal-backdrop" onClick={() => setIsModalOpen(false)}>
            <motion.div 
              className="notify-modal-content"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.25 }}
            >
              <button className="notify-modal-close" onClick={() => setIsModalOpen(false)}>
                <X size={18} />
              </button>

              {!isSubmitted ? (
                <>
                  <div className="notify-modal-icon">
                    <Bell size={24} />
                  </div>
                  <h3 className="notify-modal-title">{t.game.notifyTitle}</h3>
                  <p className="notify-modal-desc">
                    {t.game.notifyDesc}
                  </p>
                  <form onSubmit={handleSubmit} className="notify-modal-form">
                    <input 
                      type="email" 
                      placeholder={t.game.emailPlaceholder}
                      value={signup.email}
                      onChange={(e) => signup.updateEmail(e.target.value)}
                      required
                      className="notify-modal-input" 
                      aria-label={t.common.emailAddress}
                    />
                    <input
                      type="text"
                      name="botcheck"
                      className="newsletter-botcheck"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      value={signup.botcheck}
                      onChange={(e) => signup.setBotcheck(e.target.value)}
                    />
                    <button type="submit" className="notify-modal-submit" disabled={signup.sending}>
                      {signup.sending ? t.game.notifySending : t.game.notifyMe}
                    </button>
                    {signup.status !== 'success' && signup.message && (
                      <p className="notify-modal-msg" role="status" aria-live="polite">
                        {signup.message}
                      </p>
                    )}
                  </form>
                </>
              ) : (
                <div className="notify-modal-success">
                  <CheckCircle2 size={36} color="var(--accent-orange)" />
                  <h3 className="notify-modal-title">{t.game.notifySuccessTitle}</h3>
                  <p className="notify-modal-desc">
                    {t.game.notifySuccessDesc}
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
