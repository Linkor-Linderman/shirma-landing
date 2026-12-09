import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaLink } from "@/components/cta-link";
import { Logo } from "@/components/logo";
import { MobileNav } from "@/components/mobile-nav";
import { Button } from "@/components/ui/button";
import { footer, navLinks } from "@/lib/content";

export function Header({ ctaHref = "/#form" }: { ctaHref?: string }) {
  return (
    <header
      id="top"
      className="sticky top-0 z-30 border-b border-border/80 bg-background/85 backdrop-blur-md"
    >
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-18 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Logo on="light" />
        </Link>

        <nav
          aria-label="Основная навигация"
          className="hidden items-center gap-1 md:flex"
        >
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/80 hover:text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="shrink-0 rounded-lg px-3.5 sm:px-4">
            <CtaLink href={ctaHref} location="header">
              {footer.headerCta}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </CtaLink>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
