import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { notFoundCopy } from "@/lib/content";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main
        id="content"
        tabIndex={-1}
        className="flex flex-1 items-center py-20 sm:py-28"
      >
        <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
          <p className="font-mono text-sm font-semibold text-brand-haze">404</p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-navy-deep sm:text-4xl">
            {notFoundCopy.title}
          </h1>
          <p className="mt-4 text-base text-muted-foreground">
            {notFoundCopy.description}
          </p>
          <div className="mt-8">
            <Button asChild variant="outline" size="lg">
              <Link href="/">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {notFoundCopy.home}
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
