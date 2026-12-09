import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileWarning } from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              На главную
            </Link>
          </Button>

          <h1 className="font-display text-3xl font-extrabold tracking-tight text-brand-navy-deep sm:text-4xl">
            {privacyCopy.title}
          </h1>

          <Card
            role="status"
            className="mt-8 border-brand-gold/50 bg-brand-gold-soft/60"
          >
            <CardContent className="flex items-start gap-3.5 p-5 sm:p-6">
              <FileWarning
                className="mt-0.5 h-5 w-5 shrink-0 text-brand-navy"
                aria-hidden="true"
              />
              <div className="space-y-1.5">
                <Badge variant="gold" className="text-[11px]">
                  Черновик
                </Badge>
                <p className="font-display text-lg font-bold text-brand-navy-deep">
                  {privacyCopy.banner}
                </p>
              </div>
            </CardContent>
          </Card>

          <p className="mt-8 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {privacyCopy.body}
          </p>
        </div>
      </main>
      <Footer current="privacy" />
    </div>
  );
}
