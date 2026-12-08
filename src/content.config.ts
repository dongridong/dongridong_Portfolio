import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    period: z.coerce.string(), // 따옴표로 감싸 주세요 (예: "2026.04")
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    order: z.number().default(99),
    // YouTube 영상 ID (예: https://youtu.be/AbCdEf → "AbCdEf"). 없으면 비워 두세요.
    youtube: z.string().optional(),
    // public/ 아래 이미지 경로 (예: "/images/xr-teleop.jpg")
    thumbnail: z.string().optional(),
    github: z.string().url().optional(),
  }),
});

export const collections = { projects };
