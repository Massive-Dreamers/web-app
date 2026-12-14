import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import StudioHeader from '../components/StudioHeader';
import Footer from '../components/Footer';
import AbstractField from '../components/AbstractField';
import NotFound from '../components/NotFound';
import {
  dispatches,
  formatDispatchDate,
  formatDispatchTime,
  localizeDispatch,
  type DispatchBlock,
} from '../data/dispatches';
import { useI18n } from '../i18n';
import { STEAM_URL } from '../data/games';
import '../styles/StudioHome.css';
import '../styles/News.css';

const easeOut = [0.16, 1, 0.3, 1] as const;

function Block({ block }: { block: DispatchBlock }) {
  const { to } = useI18n();

  switch (block.type) {
    case 'p':
      return <p>{block.text}</p>;
    case 'h2':
      return <h2>{block.text}</h2>;
    case 'list':
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case 'button':
      return (
        <p>
          <Link to={to(block.to)} className="article-inline-btn">
            {block.label} <ArrowRight size={15} />
          </Link>
        </p>
      );
    case 'image':
      return (
        <figure className="article-figure">
          <img src={block.src} alt={block.alt} loading="lazy" />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );
  }
}

export default function NewsArticle() {
  const { id } = useParams();
  const { lang, t, to } = useI18n();
  const found = dispatches.find((d) => d.id === id);

  if (!found) return <NotFound />;

  const article = localizeDispatch(found, lang);
  // On the Azerbaijani site, an article without a translation is shown in English.
  const untranslated = article.contentLang !== lang;

  return (
    <div className="news-page">
      <StudioHeader />

      <div className="news-content-wrap">
        <div className="news-bg" aria-hidden>
          <AbstractField />
        </div>

        <motion.main
          className="studio-container article-main"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: easeOut }}
        >
          <Link to={to('/news')} className="article-back">
            <ArrowLeft size={14} /> {t.common.allDispatches}
          </Link>

          <header className="article-header">
            <div className="news-card-meta">
              <span className="article-tag">{t.categories[article.categoryKey]}</span>
              <time dateTime={article.publishedAt}>
                {formatDispatchDate(article.publishedAt, lang)}, {formatDispatchTime(article.publishedAt)}
              </time>
              <span aria-hidden>&middot;</span>
              <span>{article.readTime}</span>
            </div>
            <h1 className="article-title" lang={article.contentLang}>{article.title}</h1>
            {untranslated && <p className="article-lang-note">{t.article.untranslated}</p>}
          </header>

          <article className="article-body" lang={article.contentLang}>
            {article.body.map((block, i) => (
              <Block key={i} block={block} />
            ))}

            {article.author && (
              <p className="article-signoff">
                {article.signoff ?? (untranslated ? 'Cheers,' : t.article.defaultSignoff)}
                <br />
                {article.author}
              </p>
            )}
          </article>

          <a
            href={STEAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="article-cta"
          >
            {t.article.wishlistCta} <ArrowUpRight size={16} />
          </a>
        </motion.main>
      </div>

      <Footer />
    </div>
  );
}
