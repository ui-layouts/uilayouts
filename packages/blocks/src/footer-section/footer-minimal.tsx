import React from 'react'
import { Mail } from 'lucide-react'
import { Github, Linkedin, Twitter } from '@repo/ui'

export const MinimalFooter = () => {
  return (
    <footer className="w-full border-t border-border bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        {/* Main Content */}
        <div className="mb-8 grid gap-8 md:grid-cols-3">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div aria-hidden="true" className="size-5 rounded bg-foreground" />
              <span className="text-sm font-semibold tracking-tight">
                Minimal Inc.
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Creating beautiful, functional digital experiences with attention
              to detail and user-centric design.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                aria-label="X"
                className="grid size-8 place-items-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Twitter className="size-4" />
              </a>
              <a
                href="#"
                aria-label="GitHub"
                className="grid size-8 place-items-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Github className="size-4" />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="grid size-8 place-items-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Linkedin className="size-4" />
              </a>
              <a
                href="#"
                aria-label="Email"
                className="grid size-8 place-items-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Mail className="size-4" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">
              Explore
            </h4>
            <nav aria-label="Explore" className="grid grid-cols-2 gap-2">
              <a
                href="#"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current duration-150"
              >
                About
              </a>
              <a
                href="#"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current duration-150"
              >
                Journal
              </a>
              <a
                href="#"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current duration-150"
              >
                Works
              </a>
              <a
                href="#"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current duration-150"
              >
                Services
              </a>
              <a
                href="#"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current duration-150"
              >
                Contact
              </a>
              <a
                href="#"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current duration-150"
              >
                Careers
              </a>
            </nav>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">
              Stay Updated
            </h4>
            <p className="text-sm text-muted-foreground">
              Get the latest insights and updates delivered to your inbox.
            </p>
            <div className="relative">
              <input
                type="email"
                aria-label="Email address"
                placeholder="Enter your email"
                className="h-11 w-full rounded-md border border-input bg-background px-3 pr-12 text-sm placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              />
              <button type="button" aria-label="Subscribe" className="absolute top-1/2 right-1.5 flex size-8 -translate-y-1/2 items-center justify-center rounded bg-primary text-primary-foreground transition-colors duration-150 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                <svg
                  className="size-3"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col gap-3 border-t border-border pt-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="text-xs text-muted-foreground">© 2026 Minimal Inc.</span>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#"
                className="text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current duration-150"
              >
                Privacy
              </a>
              <a
                href="#"
                className="text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current duration-150"
              >
                Terms
              </a>
              <a
                href="#"
                className="text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current duration-150"
              >
                Cookies
              </a>
            </div>
          </div>
          <span className="text-xs text-muted-foreground">Crafted with intention</span>
        </div>
      </div>
    </footer>
  )
}
