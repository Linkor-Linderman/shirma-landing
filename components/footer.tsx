import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Logo } from "@/components/logo";
import { Separator } from "@/components/ui/separator";
import { footer, navLinks } from "@/lib/content";

export function Footer({ current }: { current?: "privacy" }) {
  return (
    <footer className="bg-brand-navy-deep text-white/80">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm space-y-4">
            <Link
              href="/"
              className="inline-flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              <Logo on="navy" className="w-[144px]" />
            </Link>
            <p className="text-sm leading-relaxed text-white/80">
              {footer.tagline}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/8 px-3 py-1 text-xs font-medium text-white/90">
              <ShieldCheck
                className="h-3.5 w-3.5 text-brand-gold"
                aria-hidden="true"
              />
              <span>Local-First · JS / WebAssembly · 0 байт на сервер</span>
            </div>
          </div>

          <nav
            aria-label="Навигация в подвале"
            className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm sm:flex sm:flex-wrap sm:gap-6"
          >
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-medium text-white/85 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-sm"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#form"
              className="font-medium text-brand-gold transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-sm"
            >
              {footer.headerCta}
            </Link>
          </nav>
        </div>

        <Separator className="my-8 bg-white/15" />

        <div className="flex flex-col gap-3 text-xs text-white/75 sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.copyright}</p>
          <Link
            href="/privacy"
            aria-current={current === "privacy" ? "page" : undefined}
            className="font-medium text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-sm"
          >
            {footer.privacy}
          </Link>
        </div>
      </div>
    </footer>
  );
}
