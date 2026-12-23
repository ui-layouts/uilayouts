'use client'
import React, { useState } from 'react'
import {
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionPanel,
} from '@repo/shadcn'
import { LayoutGrid, ShieldCheck, Cpu, CreditCard } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FAQItem {
  id: string
  question: string
  answer: string
  category: 'general' | 'technical' | 'billing' | 'account'
}

type FAQCategory = FAQItem['category']

const FAQ_DATA: FAQItem[] = [
  // ───────────────── GENERAL ─────────────────
  {
    id: 'g1',
    category: 'general',
    question: 'What is this platform about?',
    answer:
      'This is a premium showcase platform designed to demonstrate modern UI patterns, including sophisticated accordions and AI-driven features.',
  },
  {
    id: 'g2',
    category: 'general',
    question: 'How do I get started?',
    answer:
      'Simply browse through our various sections. If you have a specific question, use our AI Assistant at the bottom of the page.',
  },
  {
    id: 'g3',
    category: 'general',
    question: 'Who is this platform for?',
    answer:
      'This platform is built for designers, developers, founders, and teams who want high-quality UI patterns and modern interaction examples.',
  },
  {
    id: 'g4',
    category: 'general',
    question: 'Do I need an account to explore the content?',
    answer:
      'No account is required to explore public sections. An account is only needed for premium features and saved configurations.',
  },
  {
    id: 'g5',
    category: 'general',
    question: 'Is this platform suitable for production use?',
    answer:
      'Yes. All components follow production-ready patterns and can be adapted directly into real-world applications.',
  },

  // ───────────────── TECHNICAL ─────────────────
  {
    id: 't1',
    category: 'technical',
    question: 'Is it mobile responsive?',
    answer:
      'Absolutely. Every component is built with a mobile-first approach using Tailwind CSS, ensuring a seamless experience across all devices.',
  },
  {
    id: 't2',
    category: 'technical',
    question: 'What technologies are used?',
    answer:
      'We use React 18, TypeScript, Framer Motion for animations, and modern API integrations for intelligent features.',
  },
  {
    id: 't3',
    category: 'technical',
    question: 'Can I customize the components?',
    answer:
      'Yes. All components are designed to be customizable through props, Tailwind utility classes, and configuration options.',
  },
  {
    id: 't4',
    category: 'technical',
    question: 'Does this support dark mode?',
    answer:
      'Yes. Dark mode is fully supported and follows system preferences or manual user selection.',
  },
  {
    id: 't5',
    category: 'technical',
    question: 'Is server-side rendering supported?',
    answer:
      'Yes. The platform is compatible with Next.js and supports both server-side rendering and static generation.',
  },

  // ───────────────── BILLING ─────────────────
  {
    id: 'b1',
    category: 'billing',
    question: 'What payment methods are accepted?',
    answer:
      'We accept all major credit cards and PayPal for paid plans. Enterprise billing options are available on request.',
  },
  {
    id: 'b2',
    category: 'billing',
    question: 'Can I cancel my subscription anytime?',
    answer:
      'Yes, you can cancel your subscription from your account dashboard at any time. Access remains until the billing period ends.',
  },
  {
    id: 'b3',
    category: 'billing',
    question: 'Do you offer refunds?',
    answer:
      'Refunds are handled on a case-by-case basis. Please contact support if you believe you were charged incorrectly.',
  },
  {
    id: 'b4',
    category: 'billing',
    question: 'Are there team or enterprise plans?',
    answer:
      'Yes. We offer team and enterprise plans with additional features, priority support, and flexible billing.',
  },
  {
    id: 'b5',
    category: 'billing',
    question: 'Will I be charged automatically?',
    answer:
      'Yes. Subscriptions renew automatically unless canceled before the next billing cycle.',
  },

  // ───────────────── ACCOUNT ─────────────────
  {
    id: 'a1',
    category: 'account',
    question: 'How do I reset my password?',
    answer:
      'Go to the login page and click on "Forgot Password". You will receive an email with reset instructions.',
  },
  {
    id: 'a2',
    category: 'account',
    question: 'Can I share my account?',
    answer:
      'Sharing accounts is against our terms of service. Team plans are available for collaborative use.',
  },
  {
    id: 'a3',
    category: 'account',
    question: 'How do I delete my account?',
    answer:
      'You can request account deletion from the account settings page or by contacting support.',
  },
  {
    id: 'a4',
    category: 'account',
    question: 'Can I change my email address?',
    answer:
      'Yes. Email addresses can be updated from the account settings section after verification.',
  },
  {
    id: 'a5',
    category: 'account',
    question: 'How is my data secured?',
    answer:
      'We use industry-standard security practices, including encryption and secure authentication, to protect user data.',
  },
]

export const FaqTabbedExplorer = () => {
  const [activeTab, setActiveTab] = useState<FAQCategory>('general')
  const categories: { id: FAQCategory; icon: any; label: string }[] = [
    { id: 'general', icon: LayoutGrid, label: 'General' },
    { id: 'technical', icon: Cpu, label: 'Technical' },
    { id: 'billing', icon: CreditCard, label: 'Billing' },
    { id: 'account', icon: ShieldCheck, label: 'Account' },
  ]

  const filteredItems = FAQ_DATA.filter((item) => item.category === activeTab)

  return (
    <section className="bg-background px-5 py-12 text-foreground sm:px-8 sm:py-20">
      <div className="mx-auto grid max-w-5xl rounded-xl border border-border bg-card md:grid-cols-[13.5rem_minmax(0,1fr)]">
        <div className="rounded-t-xl border-b border-border bg-muted/50 p-4 md:rounded-l-xl md:rounded-tr-none md:border-r md:border-b-0">
          <p className="mb-3 px-2 text-xs font-medium text-muted-foreground">
            Knowledge Base
          </p>
          <nav aria-label="FAQ categories" className="grid grid-cols-2 gap-1 md:grid-cols-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                aria-pressed={activeTab === cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={cn(
                  'flex min-h-10 cursor-pointer items-center gap-2 rounded-md px-2 text-left text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                  activeTab === cat.id
                    ? 'bg-primary/10 text-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                <cat.icon size={16} aria-hidden="true" className="shrink-0" />
                {cat.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="min-w-0 p-4 sm:p-8">
          <div className="mb-5 space-y-1">
            <h2 className="text-2xl font-semibold tracking-tight capitalize">
              {activeTab} Questions
            </h2>
            <p className="text-sm text-muted-foreground">
              Find answers specifically related to your {activeTab} inquiries.
            </p>
          </div>
          <Accordion key={activeTab} multiple={false} defaultValue={filteredItems.slice(0, 1).map(({ id }) => id)}>
            {filteredItems.map((item) => (
              <AccordionItem key={item.id} value={item.id} className="border-t border-border">
                <AccordionHeader className="min-h-11 px-2 py-3 hover:bg-muted/50 motion-reduce:transition-none">
                  {item.question}
                </AccordionHeader>
                <AccordionPanel className="px-2 text-muted-foreground motion-reduce:transition-none">
                  <p className="max-w-prose pb-1 leading-relaxed">{item.answer}</p>
                </AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
