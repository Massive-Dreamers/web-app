import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import StudioHeader from '../components/StudioHeader';
import Footer from '../components/Footer';
import AbstractField from '../components/AbstractField';
import {
  dispatches,
  formatDispatchDate,
  formatDispatchTime,
  localizeDispatch,
  type NewsCategory as DispatchCategory,
} from '../data/dispatches';
import { useI18n } from '../i18n';
import '../styles/StudioHome.css';
import '../styles/News.css';

const easeOut = [0.16, 1, 0.3, 1] as const;

type NewsFilter = 'all' | DispatchCategory;

const filters: NewsFilter[] = ['all', 'announcement', 'devlog', 'design', 'tech'];

export default function News() {
  const [filter, setFilter] = useState<NewsFilter>('all');
  const { lang, t, to } = useI18n();

  const visible = useMemo(() => {
    const shown =
      filter === 'all' ? dispatches : dispatches.filter((d) => d.categoryKey === filter);
    return shown.map((d) => localizeDispatch(d, lang));
  }, [filter, lang]);

  return (
    <div className="news-page">
      <StudioHeader />

      <div className="news-content-wrap">
        <div className="news-bg" aria-hidden>
          <AbstractField />
        </div>

        <main className="studio-container news-main">
          <motion.header
            className="news-header"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: easeOut }}
          >
            <h1 className="news-title">{t.common.dispatchesTitle}</h1>
            <p className="news-subtitle">
              {t.news.subtitle}
            </p>
          </motion.header>

          <motion.nav
            className="news-filters"
            aria-label={t.news.filterLabel}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: easeOut }}
          >
            {filters.map((key) => (
              <button
                key={key}
                className={`news-filter-link ${filter === key ? 'active' : ''}`}
                onClick={() => setFilter(key)}
              >
                {t.news.filters[key]}
              </button>
            ))}
          </motion.nav>

          <div className="news-grid">
            {visible.map((article, i) => (
              <motion.article
                key={article.id}
                className="news-card"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.75,
                  delay: 0.25 + i * 0.08,
                  ease: easeOut,
                }}
              >
                <Link to={to(article.href)} className="news-card-inner">
                  <div className="news-card-media">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="news-card-img"
                    />
                    <div className="news-card-scrim" aria-hidden />
                    <span className="news-card-tag">{t.categories[article.categoryKey]}</span>
                  </div>

                  <div className="news-card-body">
                    <div className="news-card-meta">
                      <time dateTime={article.publishedAt}>
                        {formatDispatchDate(article.publishedAt, lang)}, {formatDispatchTime(article.publishedAt)}
                      </time>
                      <span aria-hidden>&middot;</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h2 className="news-card-title" lang={article.contentLang}>{article.title}</h2>

                    <p className="news-card-excerpt" lang={article.contentLang}>{article.excerpt}</p>

                    <span className="news-card-cta">
                      {t.common.read} <ArrowUpRight size={14} />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
