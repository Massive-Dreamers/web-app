import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { LANGS, localizePath, stripLang, useI18n, type Lang } from '../i18n';

const LABELS: Record<Lang, string> = {
  en: 'English',
  az: 'Azərbaycanca',
};

// Language dropdown. Each option links to the page you are on, in that language.
// `up` opens the menu upwards, for the footers.
export default function LangSwitch({ up = false }: { up?: boolean }) {
  const { lang, t } = useI18n();
  const { pathname, search, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const page = stripLang(pathname);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div className={`lang-switch${up ? ' lang-switch--up' : ''}`} ref={ref}>
      <button
        type="button"
        className="lang-switch-btn"
        aria-label={t.nav.language}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        {lang.toUpperCase()}
        <ChevronDown size={14} className="lang-switch-chevron" aria-hidden />
      </button>

      {open && (
        <ul className="lang-switch-menu">
          {LANGS.map((code) => (
            <li key={code}>
              <Link
                to={`${localizePath(page, code)}${search}${hash}`}
                className={code === lang ? 'active' : ''}
                aria-current={code === lang ? 'true' : undefined}
                hrefLang={code}
                lang={code}
                onClick={() => setOpen(false)}
              >
                {LABELS[code]}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
