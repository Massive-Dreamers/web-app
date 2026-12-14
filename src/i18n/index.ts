import { useLocation } from 'react-router-dom';
import { en, type Dictionary } from './en';
import { az } from './az';
import { langFromPath, localizePath, type Lang } from './lang';

export * from './lang';
export type { Dictionary };

const dictionaries: Record<Lang, Dictionary> = { en, az };

/**
 * Everything a component needs to speak the page's language:
 * `t` is the text, `to('/news')` gives the link for the current language.
 */
export function useI18n() {
  const { pathname } = useLocation();
  const lang = langFromPath(pathname);

  return {
    lang,
    t: dictionaries[lang],
    to: (path: string) => localizePath(path, lang),
  };
}
