import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const docsPos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/docs-pos' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** Category id from src/lib/docs.ts */
    category: z.enum([
      'mulai',
      'setup-awal',
      'dashboard',
      'produk',
      'inventaris',
      'pos',
      'pesanan',
      'pelanggan',
      'shift',
      'laporan',
      'pengguna',
      'pengaturan',
      'bantuan',
    ]),
    order: z.number().int(),
    /** ISO date of the source manual revision this article is based on */
    updated: z.string(),
    /** Source manual file and section, kept for traceability */
    source: z.string(),
    /** Original screenshot filenames from the source manual */
    screenshots: z.array(z.string()).default([]),
    keywords: z.array(z.string()).default([]),
    related: z.array(z.string()).default([]),
  }),
});

export const collections = { docsPos };
