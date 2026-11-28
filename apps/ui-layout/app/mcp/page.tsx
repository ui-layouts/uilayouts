import { StructuredData } from '@/components/seo/structured-data';
import { BreadcrumbStructuredData } from '@/components/seo/breadcrumb-structured-data';
import { absoluteUrl } from '@/lib/utils';
import McpPage from '@/components/website/home/mcp-page';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'UI Layouts MCP Server for React and Tailwind Components',
  description:
    'Connect the UI Layouts MCP server to editors like Cursor and Claude to find React components, read the documentation, and use the source code in your app.',
  path: '/mcp',
  image: '/mcp.jpg',
});

export default function Page() {
  return (
    <>
      <StructuredData type='software' componentData={{
        name: 'UI Layouts MCP Server',
        description: 'Search UI components, read documentation, and retrieve React and TypeScript source code with AI assistants.',
        path: '/mcp',
        repository: 'https://github.com/ui-layouts/mcp',
      }} />
      <BreadcrumbStructuredData items={[
        { name: 'Home', url: absoluteUrl('/') },
        { name: 'MCP', url: absoluteUrl('/mcp') },
      ]} />
      <McpPage />
    </>
  );
}
