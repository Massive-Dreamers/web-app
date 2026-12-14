import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { defineConfig, runnerImport, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const SITE_URL = 'https://massivedreamers.com'
const DEFAULT_IMAGE = '/og/default.jpg'

type Lang = 'en' | 'az'
const LANGS: Lang[] = ['en', 'az']
const OG_LOCALE: Record<Lang, string> = { en: 'en_US', az: 'az_AZ' }

interface PageMeta {
  path: string
  title: string
  description: string
  image?: string
  type?: 'website' | 'article'
  publishedAt?: string
  // Azerbaijani title and description, used for the copy under /az.
  // Without it the /az copy keeps the English text.
  az?: { title: string; description: string }
}

// Social sites (Facebook, X, LinkedIn, Telegram...) don't run JavaScript, so link
// previews only see the static HTML. Each route below gets its own HTML file with
// its own title, description and image, once in English at its original path and
// once in Azerbaijani under /az.
const PAGES: PageMeta[] = [
  {
    path: '/',
    title: 'Massive Dreamers | Independent Game Studio',
    description:
      'Massive Dreamers is an independent game studio making Mind Your Stay, a noir narrative RPG coming to PC in 2027.',
    az: {
      title: 'Massive Dreamers | Müstəqil Oyun Studiyası',
      description:
        'Massive Dreamers 2027-ci ildə PC-yə çıxacaq nuar hekayə RPG-si Mind Your Stay-i hazırlayan müstəqil oyun studiyasıdır.',
    },
  },
  {
    path: '/games',
    title: 'Games | Massive Dreamers',
    description:
      'Small, dense, handcrafted games. One in development, two in planning, all built for players who remember the games they finish.',
    az: {
      title: 'Oyunlar | Massive Dreamers',
      description:
        'Kiçik, sıx, əl əməyi ilə hazırlanan oyunlar. Biri hazırlanır, ikisi planlaşdırılır — hamısı bitirdiyi oyunları unutmayan oyunçular üçündür.',
    },
  },
  {
    path: '/mind-your-stay',
    title: 'Mind Your Stay | Massive Dreamers',
    description:
      'A noir management adventure inside Hotel Safe Haven during an escalating revolution. Talk to guests, weigh moral tradeoffs, and see who you are when the corridors get quiet.',
    image: '/og/mind-your-stay.jpg',
    az: {
      title: 'Mind Your Stay | Massive Dreamers',
      description:
        'Güclənən inqilab dövründə Safe Haven otelində cərəyan edən nuar idarəetmə macərası. Qonaqlarla danışın, mənəvi seçimləri ölçüb-biçin və dəhlizlər səssizləşəndə kim olduğunuzu görün.',
    },
  },
  {
    path: '/news',
    title: 'News | Massive Dreamers',
    description:
      'Development writing, announcements, and design diaries from Massive Dreamers.',
    az: {
      title: 'Xəbərlər | Massive Dreamers',
      description:
        'Massive Dreamers-dən hazırlanma prosesi haqqında yazılar, elanlar və dizayn gündəlikləri.',
    },
  },
  {
    path: '/about',
    title: 'About | Massive Dreamers',
    description:
      'We build worlds not to be completed, but to be felt and remembered. Meet the team behind Massive Dreamers.',
    az: {
      title: 'Haqqımızda | Massive Dreamers',
      description:
        'Biz dünyaları bitirilmək üçün yox, hiss edilmək və xatırlanmaq üçün qururuq. Massive Dreamers komandası ilə tanış olun.',
    },
  },
  {
    path: '/contact',
    title: 'Contact | Massive Dreamers',
    description: 'Press, publishing, playtesting, or a note. We read everything.',
    az: {
      title: 'Əlaqə | Massive Dreamers',
      description: 'Mətbuat, nəşriyyat, pleytest və ya sadəcə bir məktub. Hamısını oxuyuruq.',
    },
  },
  {
    path: '/links',
    title: 'Mind Your Stay | Links',
    description:
      'A noir narrative RPG inside Hotel Safe Haven, during an escalating revolution. Wishlist on Steam and follow the studio.',
    image: '/og/mind-your-stay.jpg',
    az: {
      title: 'Mind Your Stay | Keçidlər',
      description:
        'Güclənən inqilab dövründə Safe Haven otelində cərəyan edən nuar hekayə RPG-si. Steam-də wishlist-ə əlavə edin və studiyanı izləyin.',
    },
  },
]

interface DispatchMeta {
  id: string
  title: string
  excerpt: string
  publishedAt: string
  ogImage?: string
  az?: { title: string; excerpt: string }
}

async function loadArticlePages(root: string): Promise<PageMeta[]> {
  try {
    // configFile: false so this doesn't load vite.config.ts again.
    const { module } = await runnerImport<{ dispatches: DispatchMeta[] }>(
      path.join(root, 'src/data/dispatches.ts'),
      { root, configFile: false, logLevel: 'silent' },
    )
    return module.dispatches.map((d) => ({
      path: `/news/${d.id}`,
      title: `${d.title} | Massive Dreamers`,
      description: d.excerpt,
      image: d.ogImage,
      type: 'article',
      publishedAt: d.publishedAt,
      az: d.az && { title: `${d.az.title} | Massive Dreamers`, description: d.az.excerpt },
    }))
  } catch (err) {
    // A broken preview shouldn't break the deploy: articles fall back to the default tags.
    console.warn('[seo] could not load articles for link previews:', err)
    return []
  }
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

// "/news" -> "https://massivedreamers.com/news/" or ".../az/news/"
function pageUrl(pagePath: string, lang: Lang) {
  const prefix = lang === 'az' ? '/az' : ''
  return `${SITE_URL}${prefix}${pagePath === '/' ? '/' : `${pagePath}/`}`
}

function seoTags(page: PageMeta, lang: Lang) {
  const text = lang === 'az' && page.az ? page.az : page
  const title = escapeHtml(text.title)
  const description = escapeHtml(text.description)
  const url = pageUrl(page.path, lang)
  const image = `${SITE_URL}${page.image ?? DEFAULT_IMAGE}`
  // An /az page with no translation is a copy of the English one: point search
  // engines at the original.
  const canonical = lang === 'az' && !page.az ? pageUrl(page.path, 'en') : url

  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<link rel="alternate" hreflang="en" href="${pageUrl(page.path, 'en')}" />`,
    `<link rel="alternate" hreflang="az" href="${pageUrl(page.path, 'az')}" />`,
    `<link rel="alternate" hreflang="x-default" href="${pageUrl(page.path, 'en')}" />`,
    `<meta property="og:type" content="${page.type ?? 'website'}" />`,
    `<meta property="og:locale" content="${OG_LOCALE[lang]}" />`,
    `<meta property="og:site_name" content="Massive Dreamers" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ]
  if (page.publishedAt) {
    tags.push(`<meta property="article:published_time" content="${escapeHtml(page.publishedAt)}" />`)
  }
  return tags.join('\n    ')
}

const SEO_BLOCK = /<!--seo:start-->[\s\S]*?<!--seo:end-->/

// GitHub Pages has no server-side rewrite: a direct hit on /games serves 404.html.
// Shipping a copy of index.html there lets BrowserRouter resolve the route client-side.
// Every known route also gets a real file (so it answers 200, which link-preview
// crawlers require) with its own preview tags.
function spaFallback(): Plugin {
  let root = process.cwd()
  let outDir = 'dist'

  return {
    name: 'spa-404-fallback',
    apply: 'build',
    configResolved(config) {
      root = config.root
      outDir = config.build.outDir
    },
    async closeBundle() {
      const dir = path.resolve(root, outDir)
      const indexPath = path.join(dir, 'index.html')
      copyFileSync(indexPath, path.join(dir, '404.html'))

      const template = readFileSync(indexPath, 'utf8')
      if (!SEO_BLOCK.test(template)) {
        console.warn('[seo] <!--seo:start--> marker missing from index.html; skipping page tags')
        return
      }

      const pages = [...PAGES, ...(await loadArticlePages(root))]
      for (const page of pages) {
        for (const lang of LANGS) {
          const html = template
            .replace('<html lang="en">', () => `<html lang="${lang}">`)
            .replace(SEO_BLOCK, () => `<!--seo:start-->\n    ${seoTags(page, lang)}\n    <!--seo:end-->`)
          const pageDir = path.join(dir, lang === 'az' ? 'az' : '', page.path)
          mkdirSync(pageDir, { recursive: true })
          writeFileSync(path.join(pageDir, 'index.html'), html)
        }
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), spaFallback()],
  server: {
    host: '::',
    port: 5173,
    strictPort: true,
  },
})
