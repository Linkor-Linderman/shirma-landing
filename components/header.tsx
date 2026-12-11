import Link from "next/link";
import { CtaLink } from "@/components/cta-link";
import { Logo } from "@/components/logo";
import { MobileNav } from "@/components/mobile-nav";
import { NetworkStatusPill } from "@/components/network-status";
import { Button } from "@/components/ui/button";
import { footer, navLinks } from "@/lib/content";

export function Header({ ctaHref = "/#demo" }: { ctaHref?: string }) {
  return (
    <header
      id="top"
      className="sticky top-0 z-30 h-[60px] border-b border-[#E2E6EA] bg-white/85 backdrop-blur-md"
    >
      <div className="relative mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Logo />
        </Link>

        <nav
          aria-label="Основная навигация"
          className="hidden items-center gap-1 md:flex"
        >
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-1.5 text-sm font-medium text-[#525B65] transition-colors hover:bg-[#F3F4F6] hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <NetworkStatusPill className="hidden lg:inline-flex" />
          <Button asChild size="sm" className="shrink-0">
            <CtaLink href={ctaHref} location="header">
              {footer.headerCta}
            </CtaLink>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
