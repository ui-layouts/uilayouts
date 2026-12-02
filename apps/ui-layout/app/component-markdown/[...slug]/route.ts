import { formatComponentMarkdown } from '@/lib/docs-markdown';
import { getAllDocSlugs, getDocBySlug } from '@/lib/docs';
import { absoluteUrl } from '@/lib/utils';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllDocSlugs().map((slug) => ({ slug: slug.split('/') }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  if (!slug.every((segment) => /^[a-z0-9-]+$/.test(segment))) {
    return new Response(null, { status: 404 });
  }

  const doc = await getDocBySlug(slug.join('/'));
  if (!doc?.content.metadata) return new Response(null, { status: 404 });

  const { title, description } = doc.content.metadata;
  const canonical = absoluteUrl(`/components/${doc.slug}`);
  return new Response(formatComponentMarkdown(doc.source, { title, description, canonical }), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      Link: `<${canonical}>; rel="canonical"`,
      'X-Robots-Tag': 'noindex, follow',
    },
  });
}
