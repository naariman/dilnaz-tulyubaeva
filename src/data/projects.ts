import { getCollection, type CollectionEntry } from 'astro:content';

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
