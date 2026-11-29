import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Пустое поле в .md (например «year:» без значения) приходит как null.
// Все необязательные поля это допускают: чего нет, то просто не выводится.
const text = z.string().trim().nullish().transform((v) => v || undefined);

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
          }),
        )
        .nullish()
        .transform((v) => v ?? []),
    }),
});

export const collections = { projects };
