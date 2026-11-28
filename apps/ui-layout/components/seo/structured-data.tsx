import { serializeJsonLd } from '@/lib/seo';
import { absoluteUrl, siteConfig } from '@/lib/utils';

interface StructuredDataProps {
  type: 'homepage' | 'component' | 'organization' | 'website' | 'collection' | 'software';
  componentData?: {
    name: string;
    description: string;
    image?: string;
    path?: string;
    itemType?: 'component' | 'block';
    items?: { name: string; path: string }[];
    repository?: string;
  };
}

export function StructuredData({ type, componentData }: StructuredDataProps) {
  const organization = {
    '@type': 'Organization',
    '@id': `${siteConfig.url}/#organization`,
    name: 'UI Layouts',
    url: siteConfig.url,
    description: siteConfig.description,
    alternateName: 'UI-Layouts',
    logo: { '@type': 'ImageObject', url: absoluteUrl('/icon-512.png'), width: 512, height: 512 },
    sameAs: ['https://github.com/ui-layouts/uilayouts'],
  };
  const website = {
    '@type': 'WebSite',
    '@id': `${siteConfig.url}/#website`,
    name: 'UI Layouts',
    url: siteConfig.url,
    description: siteConfig.description,
    alternateName: 'UI-Layouts',
    inLanguage: 'en',
    publisher: { '@id': organization['@id'] },
  };
  let data: Record<string, unknown>;
  if (type === 'homepage') {
    data = { '@context': 'https://schema.org', '@graph': [organization, website] };
  } else if (type === 'organization') {
    data = { '@context': 'https://schema.org', ...organization };
  } else if (type === 'website') {
    data = { '@context': 'https://schema.org', '@graph': [organization, website] };
  } else {
    if (!componentData?.path) return null;
    const url = absoluteUrl(componentData.path);
    const isBlockCollection = type === 'collection' || componentData.itemType === 'block';
    const isSoftware = type === 'software';
    data = {
      '@context': 'https://schema.org',
      '@type': isBlockCollection ? 'CollectionPage' : isSoftware ? 'WebPage' : 'TechArticle',
      '@id': `${url}#page`,
      url,
      name: componentData.name,
      headline: componentData.name,
      description: componentData.description,
      inLanguage: 'en',
      isPartOf: {
        '@type': 'WebSite',
        '@id': website['@id'],
        url: siteConfig.url,
        name: 'UI Layouts',
      },
      publisher: {
        '@type': 'Organization',
        '@id': organization['@id'],
        name: 'UI Layouts',
        url: siteConfig.url,
      },
      ...(componentData.image ? { image: absoluteUrl(componentData.image) } : {}),
      ...(isBlockCollection && componentData.items?.length
        ? {
            mainEntity: {
              '@type': 'ItemList',
              '@id': `${url}#items`,
              numberOfItems: componentData.items.length,
              itemListElement: componentData.items.map(({ name, path }, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name,
                url: absoluteUrl(path),
              })),
            },
          }
        : {}),
      ...(!isBlockCollection
        ? {
            mainEntity: {
              '@type': 'SoftwareSourceCode',
              '@id': `${url}#source-code`,
              url,
              name: componentData.name,
              description: componentData.description,
              codeRepository: componentData.repository ?? 'https://github.com/ui-layouts/uilayouts',
              programmingLanguage: 'TypeScript',
              ...(!isSoftware ? {
                runtimePlatform: 'React',
                license: 'https://github.com/ui-layouts/uilayouts/blob/main/LICENSE',
                codeSampleType: 'code snippet',
              } : {}),
            },
          }
        : {}),
    };
  }
  return (
    <script
      type='application/ld+json'
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
