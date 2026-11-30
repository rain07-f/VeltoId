import type { APIRoute } from 'astro';
import { docPath, getDocs, getCategory } from '../../lib/docs';

/** Strips Markdown/HTML syntax so the client only receives readable text. */
function toPlainText(markdown: string): string {
  return markdown
    .replace(/<figure[\s\S]*?<\/figure>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^\s*\|?[\s:|-]{3,}\|?\s*$/gm, ' ')
    .replace(/\|/g, ' ')
    .replace(/^#{1,6}\s+/gm, ' ')
    .replace(/^>\s?/gm, ' ')
    .replace(/\*\*|~~/g, '')
    .replace(/\*/g, '')
    .replace(/\r/g, '')
    .replace(/\n{2,}/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractHeadings(markdown: string): string[] {
  return markdown
    .replace(/\r/g, '')
    .split('\n')
    .map((line) => line.match(/^#{2,3}\s+(.+?)\s*$/))
    .filter((match): match is RegExpMatchArray => Boolean(match))
    .map((match) => match[1]?.replace(/[*`]/g, '').trim() ?? '')
    .filter(Boolean);
}

export const GET: APIRoute = async () => {
  const docs = await getDocs();
  const payload = {
    generatedAt: new Date().toISOString(),
    docs: docs.map((doc) => ({
      id: doc.id,
      url: docPath(doc.id),
      title: doc.data.title,
      description: doc.data.description,
      category: getCategory(doc.data.category).title,
      headings: extractHeadings(doc.body ?? ''),
      keywords: doc.data.keywords,
      text: toPlainText(doc.body ?? ''),
    })),
  };

  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
    },
  });
};
