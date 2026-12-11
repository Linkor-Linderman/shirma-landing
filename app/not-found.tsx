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
          <p className="text-sm font-medium tabular-nums text-[#64748B]">404</p>
          <h1 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#111827] sm:text-4xl">
            {notFoundCopy.title}
          </h1>
          <p className="mt-4 text-base text-[#525B65]">
            {notFoundCopy.description}
          </p>
          <div className="mt-8">
            <Button asChild variant="outline" size="lg">
              <Link href="/">
                <ArrowLeft strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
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
