import Link from 'next/link';
import { cn } from '@/lib/utils';
import NewsletterForm from './newsletter-form';

export default function HomeFooter({ isHideCollaboration = false, className }: {
  isHideCollaboration?: boolean;
  className?: string;
}) {
  return (
    <footer className={cn('mx-auto mt-12 flex w-[94%] max-w-[1100px] flex-wrap items-start justify-between gap-6 border-t py-8 text-sm', className)}>
      <nav aria-label="Footer" className="flex flex-wrap gap-4 text-muted-foreground">
        <Link href="/get-started">Getting started</Link><Link href="/mcp">MCP</Link>
        <Link href="/changelog">Changelog</Link>
        {!isHideCollaboration && <Link href="/work-with-us">Work with us</Link>}
      </nav>
      <section aria-label='Newsletter'>
        <p className='font-medium'>Newsletter</p>
        <NewsletterForm />
      </section>
    </footer>
  );
}
