import { absoluteUrl } from '@/lib/utils';
import type { Link, Nodes, PhrasingContent } from 'mdast';
import remarkGfm from 'remark-gfm';
import remarkMdx from 'remark-mdx';
import remarkParse from 'remark-parse';
import remarkStringify from 'remark-stringify';
import { unified } from 'unified';
import { SKIP, visit } from 'unist-util-visit';
import registry from '../registry.json';

const parser = unified().use(remarkParse).use(remarkGfm).use(remarkMdx);
const serializer = unified().use(remarkStringify, { fences: true }).use(remarkGfm);
const registryNames = new Set(registry.items.map((item) => item.name));
const previewComponents = new Set([
  'BoxComponentPreview',
  'ComponentCodePreview',
  'IframeComponentPrieview',
]);

type MdxElement = Extract<Nodes, { type: 'mdxJsxFlowElement' | 'mdxJsxTextElement' }>;

function stringProp(node: MdxElement, name: string) {
  const attr = node.attributes.find(
    (attribute) => attribute.type === 'mdxJsxAttribute' && attribute.name === name
  );
  if (attr?.type === 'mdxJsxAttribute' && typeof attr.value === 'string') return attr.value;
}

function registryLink(name: string): Link | undefined {
  const item = name.replace(/\.json$/i, '');
  if (!registryNames.has(item)) return;
  return {
    type: 'link',
    url: absoluteUrl(`/r/${item}.json`),
    children: [{ type: 'text', value: `${item} registry source` }],
  };
}

function replaceElement(node: MdxElement): Nodes[] {
  if (node.name === 'TabsList') return [];

  if (node.name === 'a') {
    const href = stringProp(node, 'href');
    const children = node.children.flatMap((child) =>
      child.type === 'paragraph' ? child.children : [child]
    ) as PhrasingContent[];
    if (href) {
      const link = { type: 'link' as const, url: href, children };
      return node.type === 'mdxJsxFlowElement' ? [{ type: 'paragraph', children: [link] }] : [link];
    }
  }

  const name = stringProp(node, 'name');
  if (name && node.name === 'CodeSnippets') {
    const source = registryLink(name);
    return source ? [{ type: 'paragraph', children: [source] }] : [];
  }

  if (name && previewComponents.has(node.name ?? '') && node.type === 'mdxJsxFlowElement') {
    const source = registryLink(stringProp(node, 'jsonName') ?? name);
    const children: PhrasingContent[] = [
      { type: 'text', value: 'Example: ' },
      { type: 'inlineCode', value: name },
    ];
    if (source) children.push({ type: 'text', value: ' · ' }, source);
    return [{ type: 'paragraph', children }, ...node.children];
  }

  return node.children;
}

export function formatComponentMarkdown(
  source: string,
  { title, description, canonical }: { title: string; description: string; canonical: string }
) {
  const tree = parser.parse(source);

  visit(
    tree,
    [
      'mdxjsEsm',
      'mdxFlowExpression',
      'mdxTextExpression',
      'mdxJsxFlowElement',
      'mdxJsxTextElement',
    ],
    (node, index, parent) => {
      if (!parent || index === undefined) return;
      const replacement =
        node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement'
          ? replaceElement(node)
          : [];
      const siblings: Nodes[] = parent.children;
      siblings.splice(index, 1, ...replacement);
      return [SKIP, index];
    }
  );

  visit(tree, (node) => {
    if (
      (node.type === 'definition' || node.type === 'image' || node.type === 'link') &&
      node.url.startsWith('/') &&
      !node.url.startsWith('//')
    ) {
      node.url = absoluteUrl(node.url);
    }
  });

  tree.children.unshift(
    { type: 'heading', depth: 1, children: [{ type: 'text', value: title.trim() }] },
    { type: 'paragraph', children: [{ type: 'text', value: description }] },
    {
      type: 'paragraph',
      children: [
        {
          type: 'link',
          url: canonical,
          children: [{ type: 'text', value: 'Read on UI Layouts' }],
        },
      ],
    }
  );
  return serializer.stringify(tree);
}
