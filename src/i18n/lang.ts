// Language is carried by the URL: English lives at the original paths (/news),
// Azerbaijani under the /az prefix (/az/news). Nothing is auto-detected or
// remembered, so a link always opens in the language it was shared in.

export type Lang = 'en' | 'az';

export const LANGS: Lang[] = ['en', 'az'];

const AZ_PREFIX = /^\/az(?=\/|$)/;

export function langFromPath(pathname: string): Lang {
  return AZ_PREFIX.test(pathname) ? 'az' : 'en';
}

// "/az/news" -> "/news"
export function stripLang(pathname: string): string {
  return pathname.replace(AZ_PREFIX, '') || '/';
}

// Takes a language-less site path ("/news") and returns it in the given language.
export function localizePath(path: string, lang: Lang): string {
  if (lang === 'en') return path;
  return path === '/' ? '/az' : `/az${path}`;
}

// Written out by hand: browsers ship without Azerbaijani month names
// (Chrome renders December as "M12").
export const AZ_MONTHS = [
  'yanvar',
  'fevral',
  'mart',
  'aprel',
  'may',
  'iyun',
  'iyul',
  'avqust',
  'sentyabr',
  'oktyabr',
  'noyabr',
  'dekabr',
];
