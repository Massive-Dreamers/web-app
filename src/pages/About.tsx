import { motion } from 'framer-motion';
import StudioHeader from '../components/StudioHeader';
import Footer from '../components/Footer';
import AbstractField from '../components/AbstractField';
import { useI18n } from '../i18n';
import '../styles/StudioHome.css';
import '../styles/About.css';

const easeOut = [0.16, 1, 0.3, 1] as const;

export default function About() {
  const { t } = useI18n();
  const pillars = t.about.pillars.map((p, i) => ({ ...p, number: `0${i + 1}` }));

  return (
    <div className="about-page">
      <StudioHeader />

      <div className="about-content-wrap">
        <div className="about-bg" aria-hidden>
          <AbstractField />
        </div>

        <main className="studio-container about-main">
          <motion.section
            className="about-hero"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: easeOut }}
          >
            <h1 className="about-hero-statement">
              {t.about.heroLines.map((line, i) => (
                <span
                  key={i}
                  className={`about-hero-line${i === 1 ? ' about-hero-line-em' : ''}`}
                >
                  {line}
                </span>
              ))}
            </h1>
          </motion.section>

          <motion.section
            className="about-narrative"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.85, ease: easeOut }}
          >
            <div className="about-narrative-label">{t.about.studioLabel}</div>
            <div className="about-narrative-body">
              {t.about.narrative.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </motion.section>

          <section className="about-pillars">
            <motion.h2
              className="about-pillars-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.75, ease: easeOut }}
            >
              {t.about.pillarsHeading}
            </motion.h2>

            <ol className="about-pillars-list">
              {pillars.map((p, i) => (
                <motion.li
                  key={p.number}
                  className="about-pillar"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.7, delay: i * 0.12, ease: easeOut }}
                >
                  <div className="about-pillar-num">{p.number}</div>
                  <div className="about-pillar-content">
                    <h3 className="about-pillar-title">{p.title}</h3>
                    <p className="about-pillar-body">{p.body}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </section>
        </main>
      </div>

      <Footer />
    </div>
  );
}
