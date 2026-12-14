import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useI18n } from '../i18n';
import '../styles/NotFound.css';

export default function NotFound() {
  const { t, to } = useI18n();

  return (
    <section className="notfound-page">
      <motion.div
        className="notfound-content"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="notfound-meta">{t.notFound.meta}</div>
        <h1 className="notfound-code">404</h1>
        <p className="notfound-copy">{t.notFound.copy}</p>
        <Link to={to('/')} className="notfound-link">
          <ArrowLeft size={14} /> {t.notFound.back}
        </Link>
      </motion.div>
    </section>
  );
}
