import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n';

export type Project = CollectionEntry<'projects'>;

/**
 * Проекты в порядке показа. Черновики (draft: true) видны только
 * при локальной разработке (npm run dev) и не попадают в сборку.
 */
export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort(
    (a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title, 'ru'),
  );
}

export const pad2 = (n: number) => String(n).padStart(2, '0');

/**
 * Тексты проекта на нужном языке. Перевод берётся из блоков «kk:» и «en:»
 * в .md-файле; если какого-то поля в переводе нет, остаётся русский текст.
 */
export function localize(project: Project, locale: Locale) {
  const { data } = project;
  const tr = locale === 'ru' ? undefined : (data[locale] ?? undefined);
  return {
    title: tr?.title ?? data.title,
    year: data.year,
    role: tr?.role ?? data.role,
    tags: tr?.tags ?? data.tags,
    summary: tr?.summary ?? data.summary,
    task: tr?.task ?? data.task,
    solution: tr?.solution ?? data.solution,
    cover: data.cover ?? undefined,
    coverAlt: tr?.coverAlt ?? data.coverAlt,
    draft: data.draft,
    // Переведённый свободный текст. Для русского используется тело .md-файла.
    body: tr?.body,
    gallery: data.gallery.map((item) => {
      const itemTr = locale === 'ru' ? undefined : (item[locale] ?? undefined);
      return {
        src: item.src,
        alt: itemTr?.alt ?? item.alt,
        caption: itemTr?.caption ?? item.caption,
        wide: item.wide ?? false,
      };
    }),
  };
}
