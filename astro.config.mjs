// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// Адрес сайта и базовый путь приходят из окружения, чтобы один и тот же
// конфиг работал и на GitHub Pages, и на Vercel, и локально.
//   SITE_URL  — полный адрес, например https://username.github.io
//   BASE_PATH — подпапка, например /portfolio (для GitHub Pages)
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined;

export default defineConfig({
  site: process.env.SITE_URL || vercelUrl || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  // Шрифты Google Fonts скачиваются при сборке и раздаются с того же домена:
  // без запросов к сторонним серверам страница быстрее открывается с телефона.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Inter Tight',
      cssVariable: '--font-inter-tight',
      weights: [500, 800, 900],
      styles: ['normal'],
      // cyrillic-ext нужен для казахских букв (ә, ғ, қ, ң, ө, ұ, ү, һ, і)
      subsets: ['latin', 'cyrillic', 'cyrillic-ext'],
      fallbacks: ['Arial Black', 'Arial', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains-mono',
      weights: [400, 500, 700],
      styles: ['normal'],
      // cyrillic-ext нужен для казахских букв (ә, ғ, қ, ң, ө, ұ, ү, һ, і)
      subsets: ['latin', 'cyrillic', 'cyrillic-ext'],
      fallbacks: ['ui-monospace', 'Menlo', 'Consolas', 'monospace'],
    },
    // В JetBrains Mono нет части казахских букв (ә, ғ, қ, ң, ұ, һ), поэтому
    // казахская версия сайта набирается близким по рисунку Roboto Mono.
    {
      provider: fontProviders.google(),
      name: 'Roboto Mono',
      cssVariable: '--font-roboto-mono',
      weights: [400, 500, 700],
      styles: ['normal'],
      subsets: ['latin', 'cyrillic', 'cyrillic-ext'],
      fallbacks: ['ui-monospace', 'Menlo', 'Consolas', 'monospace'],
    },
  ],
});
