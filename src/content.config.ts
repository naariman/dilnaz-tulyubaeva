import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Пустое поле в .md (например «year:» без значения) приходит как null.
// Все необязательные поля это допускают: чего нет, то просто не выводится.
const text = z.string().trim().nullish().transform((v) => v || undefined);
const list = z
  .array(z.string())
  .nullish()
  .transform((v) => (v && v.length ? v : undefined));

// Перевод текстов проекта на другой язык (блоки «kk:» и «en:» в .md).
// Чего в переводе нет, то берётся из русской версии.
const translation = z
  .object({
    title: text,
    role: text,
    tags: list,
    summary: text,
    task: text,
    solution: text,
    coverAlt: text,
    // Свободный текст под таблицей: абзацы разделяются пустой строкой.
    body: text,
  })
  .nullish();

const caption = z.object({ alt: text, caption: text }).nullish();

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // Порядок в списке: меньше число, выше проект.
      order: z.number().default(100),
      // draft: true — проект не попадает в опубликованный сайт.
      draft: z.boolean().default(false),
      year: z
        .union([z.number(), z.string()])
        .nullish()
        .transform((v) => (v === null || v === undefined || v === '' ? undefined : String(v))),
      role: text,
      tags: z
        .array(z.string())
        .nullish()
        .transform((v) => v ?? []),
      // Короткое описание для списка на главной и для превью в мессенджерах.
      summary: text,
      task: text,
      solution: text,
      cover: image().nullish(),
      coverAlt: text,
      gallery: z
        .array(
          z.object({
            src: image(),
            alt: z.string().min(1, 'У каждого изображения должен быть alt'),
            caption: text,
            // wide: true — картинка встаёт во всю ширину (для листов с чертежами).
            wide: z.boolean().nullish(),
            kk: caption,
            en: caption,
          }),
        )
        .nullish()
        .transform((v) => v ?? []),
      kk: translation,
      en: translation,
    }),
});

export const collections = { projects };
