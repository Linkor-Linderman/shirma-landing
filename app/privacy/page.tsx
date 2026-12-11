import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileWarning } from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { privacyCopy } from "@/lib/content";

export const metadata: Metadata = {
  title: privacyCopy.title,
  description: privacyCopy.banner,
};

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="content" tabIndex={-1} className="flex-1 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Button asChild variant="ghost" size="sm" className="mb-6 -ml-3">
            <Link href="/">
              <ArrowLeft strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
              На главную
            </Link>
          </Button>

          <h1 className="text-3xl font-bold tracking-[-0.025em] text-[#111827] sm:text-4xl">
            {privacyCopy.title}
          </h1>

          <div
            role="status"
            className="mt-8 flex items-start gap-3.5 rounded-xl border border-[#E2E6EA] bg-white p-5 sm:p-6"
          >
            <FileWarning
              strokeWidth={1.75}
              className="mt-0.5 h-5 w-5 shrink-0 text-[#0F764A]"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F764A]">
                Черновик
              </p>
              <p className="text-base font-semibold text-[#111827]">
                {privacyCopy.banner}
              </p>
            </div>
          </div>

          <p className="mt-8 text-base leading-relaxed text-[#525B65]">
            {privacyCopy.body}
          </p>
        </div>
      </main>
      <Footer current="privacy" />
    </div>
  );
}
