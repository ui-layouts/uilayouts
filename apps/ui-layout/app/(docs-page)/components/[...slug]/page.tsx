import { BreadcrumbStructuredData } from '@/components/seo/breadcrumb-structured-data';
import { StructuredData } from '@/components/seo/structured-data';
import { GapPattern } from '@/components/ui/gap-pattern';
import { ComponentPagination } from '@/components/website/code-components/pagination';
import CopyPage from '@/components/website/copy-page';
import Footer from '@/components/website/footer';
import TableOfContents from '@/components/website/tableof-compoents';
import { getAllDocs, getDocBySlug } from '@/lib/docs';
import { absoluteUrl } from '@/lib/utils';
import { Component } from 'lucide-react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export const dynamic = 'force-static';
export const dynamicParams = false;

export async function generateStaticParams() {
  const docs = await getAllDocs();
  return docs.map((doc) => ({
    slug: doc.slug === 'index' ? [] : doc.slug.split('/'),
  }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const params = await props.params;
  const slug = params.slug?.join('/') || '';

  const doc = await getDocBySlug(slug);
  if (!doc?.content?.metadata) return {};

  const md = doc.content.metadata;

  const title = md?.title ?? '';

  const description = md.description ?? '';
  const canonicalPath = `/components/${doc.slug.replace(/^\/+/, '')}`;

  return {
    metadataBase: md.metadataBase,
    title: `${title} | UI Layouts`,
    description,
    keywords: md.keywords ?? [],
    authors: [{ name: 'Naymur Rahman', url: 'https://twitter.com/naymur_dev' }],
    creator: '@naymur_dev',
    publisher: 'UI Layouts',
    category: 'technology',
    alternates: {
      canonical: absoluteUrl(canonicalPath),
      types: { 'text/markdown': absoluteUrl(`${canonicalPath}.md`) },
    },
    openGraph: {
      title: `${title} | UI Layouts`,
      description: description,
      url: absoluteUrl(canonicalPath),
      images: [
        {
          url: `/og?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      siteName: 'UI Layouts',
      locale: 'en_US',
      type: 'website',
    },

    twitter: {
      card: 'summary_large_image',
      site: '@naymur_dev',
      title: `${title} | UI Layouts`,
      description: description,
      images: [
        {
          url: `/og?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`,
          alt: title,
        },
      ],
      creator: '@naymur_dev',
    },
  };
}

export default async function DocPage(props: { params: Promise<{ slug?: string[] }> }) {
  const params = await props.params;
  const slug = params.slug?.join('/') || '';
  const doc = await getDocBySlug(slug);

  if (!doc) notFound();

  const { default: Content } = doc.content;

  return (
    <>
      <StructuredData
        type='component'
        componentData={{
          name: doc.content.metadata.title,
          description: doc.content.metadata.description,
          path: `/components/${doc.slug.replace(/^\/+/, '')}`,
          itemType: 'component',
        }}
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: absoluteUrl('/') },
          { name: 'Components', url: absoluteUrl('/components') },
          {
            name: doc.content.metadata.title,
            url: absoluteUrl(`/components/${doc.slug.replace(/^\/+/, '')}`),
          },
        ]}
      />
      <div className='lg:px-0 lg:pt-0 pt-6 px-3 mt-0 flex w-full lg:gap-10 '>
        <div className='w-full relative xl:pl-0 lg:pl-4 pl-0'>
          <article
            aria-labelledby='component-title'
            className='3xl:max-w-5xl 2xl:max-w-210 xl:max-w-190 lg:max-w-140 max-w-5xl mx-auto prose prose-theme pb-5 prose-h1:text-2xl prose-h1:font-semibold prose-h2:text-3xl prose-h2:mt-4 prose-h2:mb-4 prose-h2:pt-4 prose-h3:py-1 prose-h2:font-medium prose-h3:text-2xl prose-h3:text-foreground prose-h3:mt-4 prose-h3:mb-2 prose-h3:font-medium prose-strong:font-medium prose-table:block prose-table:overflow-y-auto lg:pt-4'
          >
            <header className='mb-4 mt-0 rounded-lg bg-card text-card-foreground p-4 border'>
              <div className='space-y-2 rounded-md text-foreground'>
                <div className='flex items-center gap-2 justify-between'>
                  <div className='flex items-center gap-2'>
                    <span
                      aria-hidden='true'
                      className='lg:w-9 w-8 lg:h-9 h-8 shrink-0 bg-muted grid place-content-center text-muted-foreground rounded-lg'
                    >
                      <Component size={20} />
                    </span>
                    <h1
                      id='component-title'
                      className='m-0 scroll-m-20 not-prose lg:text-3xl text-2xl font-medium tracking-tight'
                    >
                      {doc.content.metadata.title}
                    </h1>
                  </div>
                  <CopyPage />
                </div>
                <p className='sm:text-sm text-xs pt-2'>{doc.content.metadata.description}</p>
              </div>
            </header>
            <Content />
            <ComponentPagination doc={doc} />
          </article>
          <Footer />
          <GapPattern className='2xl:h-full lg:h-full h-full lg:block hidden 2xl:w-10 lg:w-7 w-5 border-x border-y-0 absolute -right-8 top-0' />
        </div>
        <TableOfContents toc={doc.toc} />
      </div>
    </>
  );
}
