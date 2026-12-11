import Link from "next/link";
import { Logo } from "@/components/logo";
import { footer, navLinks } from "@/lib/content";

export function Footer({ current }: { current?: "privacy" }) {
  return (
    <footer className="border-t border-[#E2E6EA] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="space-y-1.5">
            <Link
              href="/"
              className="inline-flex w-fit items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Logo />
            </Link>
            <p className="text-sm text-[#525B65]">{footer.tagline}</p>
          </div>

          <nav
            aria-label="Навигация в подвале"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm md:pt-0.5"
          >
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[#525B65] transition-colors hover:text-[#111827]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-[#E2E6EA] pt-6 text-xs text-[#64748B] sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/privacy"
              aria-current={current === "privacy" ? "page" : undefined}
              className="transition-colors hover:text-[#111827]"
            >
              {footer.privacy}
            </Link>
            <Link
              href="/#form"
              className="transition-colors hover:text-[#111827]"
            >
              {footer.contactLabel}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
