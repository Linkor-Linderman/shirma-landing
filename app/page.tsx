import {
  Check,
  FileSpreadsheet,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  WifiOff,
} from "lucide-react";
import { DemoTriggerButton } from "@/components/demo-trigger-button";
import { FaqList } from "@/components/faq-list";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { HeroWorkbench } from "@/components/hero-workbench";
import { LeadForm } from "@/components/lead-form";
import { OfflineMonitor } from "@/components/offline-monitor";
import { ScrollDepth } from "@/components/scroll-depth";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  comparison,
  faq,
  formCopy,
  hero,
  howItWorks,
  offlineCheck,
  scenarios,
} from "@/lib/content";
import { submissionsEnabled } from "@/lib/site";

const stepIcons = [SlidersHorizontal, ShieldCheck, RotateCcw] as const;

export default function HomePage() {
  return (
    <>
      <Header ctaHref="#demo" />

      <main id="content" tabIndex={-1}>
        {/* 1. HERO + INTERACTIVE EXCEL WORKBENCH */}
        <section
          aria-labelledby="hero-title"
          className="relative overflow-hidden border-b border-[#E2E6EA] bg-[#F8F9FA]"
        >
          {/* Subtle 1px spreadsheet cell grid fading smoothly to edges */}
          <div
            aria-hidden="true"
            className="hero-sheet-grid pointer-events-none absolute inset-0"
          />

          <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-16">
            {/* Compact centered header */}
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-4 inline-flex items-center gap-2 rounded-md border border-[#E2E6EA] bg-white px-2.5 py-1 font-mono text-[11px] font-medium tracking-wide text-[#525B65]">
                <FileSpreadsheet
                  strokeWidth={1.75}
                  className="h-3.5 w-3.5 text-[#0F764A]"
                  aria-hidden="true"
                />
                <span>{hero.tag}</span>
              </div>

              <h1
                id="hero-title"
                className="text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#111827] text-balance sm:text-[42px] lg:text-[48px]"
              >
                {hero.title}
              </h1>

              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#525B65] sm:text-[18px]">
                {hero.subtitle}
              </p>

              <div className="mt-6 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
                <DemoTriggerButton label={hero.primaryCta} />
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <a href="#offline">
                    <WifiOff
                      strokeWidth={1.75}
                      className="h-4 w-4 text-[#525B65]"
                      aria-hidden="true"
                    />
                    <span>{hero.secondaryCta}</span>
                  </a>
                </Button>
              </div>

              <p className="mt-3.5 text-[13px] text-[#64748B]">
                {hero.microCaption}
              </p>
            </div>

            {/* Interactive Excel Workbench */}
            <div className="mx-auto mt-9 max-w-5xl sm:mt-11">
              <HeroWorkbench />
            </div>
          </div>
        </section>

        {/* 2. HOW IT WORKS (3-column crisp 1px grid) */}
        <section
          id="how"
          data-depth="how_it_works"
          aria-labelledby="how-title"
          className="scroll-mt-16 border-b border-[#E2E6EA] bg-white py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#0F764A]">
                {howItWorks.eyebrow}
              </p>
              <h2
                id="how-title"
                className="mt-2 text-2xl font-bold leading-tight tracking-[-0.025em] text-[#111827] text-balance sm:text-3xl lg:text-[34px]"
              >
                {howItWorks.title}
              </h2>
            </div>

            <ol className="mt-10 grid overflow-hidden rounded-xl border border-[#E2E6EA] bg-[#E2E6EA] gap-px lg:grid-cols-3">
              {howItWorks.steps.map((step, index) => {
                const Icon = stepIcons[index] ?? ShieldCheck;
                return (
                  <li
                    key={step.num}
                    className="flex flex-col justify-between bg-white p-6 sm:p-7"
                  >
                    <div>
                      <div className="mb-5 flex items-center justify-between">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E6EA] bg-[#F8F9FA] text-[#0F764A]">
                          <Icon
                            strokeWidth={1.75}
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="font-mono text-xs font-medium text-[#94A3B8]">
                          ШАГ {step.num}
                        </span>
                      </div>

                      <h3 className="text-base font-semibold tracking-[-0.01em] text-[#111827] sm:text-[17px]">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#525B65]">
                        {step.description}
                      </p>
                    </div>

                    {step.tags.length > 0 ? (
                      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#E2E6EA] pt-4">
                        {step.tags.map((tag) => (
                          <Badge
                            key={tag.label}
                            variant={tag.tone}
                            className="font-mono text-[11px]"
                          >
                            {tag.label}
                          </Badge>
                        ))}
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* 3. DARK TECHNICAL BLOCK: OFFLINE VERIFICATION (#0F172A) */}
        <section
          id="offline"
          aria-labelledby="offline-title"
          className="scroll-mt-16 border-b border-[#1E293B] bg-[#0F172A] py-16 text-white sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-12">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#10B981]">
                  {offlineCheck.eyebrow}
                </p>
                <h2
                  id="offline-title"
                  className="mt-2 text-2xl font-bold leading-tight tracking-[-0.025em] text-white text-balance sm:text-3xl lg:text-[34px]"
                >
                  {offlineCheck.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-300">
                  {offlineCheck.subtitle}
                </p>

                <ol className="mt-7 space-y-3.5">
                  {offlineCheck.steps.map((step) => (
                    <li
                      key={step.num}
                      className="flex items-start gap-3.5 rounded-lg border border-[#1E293B] bg-[#111C31]/70 px-4 py-3 text-sm leading-relaxed text-slate-200"
                    >
                      <span className="mt-0.5 font-mono text-xs font-semibold text-[#10B981]">
                        {step.num}
                      </span>
                      <span>
                        {"boldPrefix" in step ? (
                          <>
                            <strong className="font-semibold text-white">
                              {step.boldPrefix}
                            </strong>
                            {step.rest}
                          </>
                        ) : (
                          step.text
                        )}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <OfflineMonitor />
            </div>
          </div>
        </section>

        {/* 4. COMPARISON TABLE (#compare) */}
        <section
          id="compare"
          aria-labelledby="compare-title"
          className="scroll-mt-16 border-b border-[#E2E6EA] bg-[#F8F9FA] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#0F764A]">
                {comparison.eyebrow}
              </p>
              <h2
                id="compare-title"
                className="mt-2 text-2xl font-bold leading-tight tracking-[-0.025em] text-[#111827] text-balance sm:text-3xl lg:text-[34px]"
              >
                {comparison.title}
              </h2>
            </div>

            <div className="mt-9 overflow-x-auto rounded-xl border border-[#E2E6EA] bg-white">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E2E6EA] bg-[#F8F9FA] text-xs font-semibold text-[#525B65]">
                    <th className="w-[24%] border-r border-[#E2E6EA] px-4 py-3.5">
                      {comparison.columns[0]}
                    </th>
                    <th className="w-[24%] border-r border-[#E2E6EA] px-4 py-3.5">
                      {comparison.columns[1]}
                    </th>
                    <th className="w-[24%] border-r border-[#E2E6EA] px-4 py-3.5">
                      {comparison.columns[2]}
                    </th>
                    <th className="w-[28%] border-x-2 border-t-2 border-[#0F764A] bg-[#ECFDF5] px-4 py-3.5 text-[#065F46]">
                      {comparison.columns[3]}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.rows.map((row, idx) => {
                    const isLast = idx === comparison.rows.length - 1;
                    return (
                      <tr
                        key={row.criterion}
                        className="border-b border-[#E2E6EA] last:border-b-0"
                      >
                        <th
                          scope="row"
                          className="border-r border-[#E2E6EA] px-4 py-4 font-medium text-[#111827]"
                        >
                          {row.criterion}
                        </th>
                        <td className="border-r border-[#E2E6EA] px-4 py-4 text-[#525B65]">
                          {row.manual}
                        </td>
                        <td className="border-r border-[#E2E6EA] px-4 py-4 text-[#525B65]">
                          {row.fake}
                        </td>
                        <td
                          className={`border-x-2 border-[#0F764A] bg-[#ECFDF5]/35 px-4 py-4 font-medium text-[#065F46] ${
                            isLast ? "border-b-2" : ""
                          }`}
                        >
                          <span className="inline-flex items-start gap-2">
                            <Check
                              strokeWidth={2}
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#0F764A]"
                              aria-hidden="true"
                            />
                            <span>{row.shirma}</span>
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 5. SCENARIOS (A1 / B1 / C1 cards) */}
        <section
          id="scenarios"
          aria-labelledby="scenarios-title"
          className="scroll-mt-16 border-b border-[#E2E6EA] bg-white py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#0F764A]">
                {scenarios.eyebrow}
              </p>
              <h2
                id="scenarios-title"
                className="mt-2 text-2xl font-bold leading-tight tracking-[-0.025em] text-[#111827] text-balance sm:text-3xl lg:text-[34px]"
              >
                {scenarios.title}
              </h2>
            </div>

            <div className="mt-9 grid gap-4 md:grid-cols-3">
              {scenarios.items.map((item) => (
                <article
                  key={item.coord}
                  className="flex flex-col justify-between rounded-xl border border-[#E2E6EA] bg-white p-6 transition-colors hover:border-[#CBD5E1]"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between border-b border-[#E2E6EA] pb-3">
                      <span className="font-mono text-xs font-semibold text-[#94A3B8]">
                        {item.coord}
                      </span>
                      <span className="font-mono text-[11px] text-[#0F764A]">
                        .xlsx / .csv
                      </span>
                    </div>
                    <h3 className="text-base font-semibold tracking-[-0.01em] text-[#111827]">
                      {item.role}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#525B65]">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. FAQ + FINAL COMPACT PILOT CTA */}
        <section
          id="faq"
          aria-labelledby="faq-title"
          className="scroll-mt-16 bg-[#F8F9FA] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#0F764A]">
                {faq.eyebrow}
              </p>
              <h2
                id="faq-title"
                className="mt-2 text-2xl font-bold leading-tight tracking-[-0.025em] text-[#111827] sm:text-3xl"
              >
                {faq.title}
              </h2>
            </div>

            <FaqList />

            {/* Final compact CTA block */}
            <div
              id="form"
              data-depth="form"
              className="mt-14 scroll-mt-20 rounded-xl border border-[#E2E6EA] bg-white p-6 sm:p-8"
            >
              <div className="max-w-xl">
                <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#0F764A]">
                  Пилот · Ранний доступ
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-[#111827]">
                  {formCopy.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#525B65] sm:text-[15px]">
                  {formCopy.subtitle}
                </p>
              </div>

              <div className="mt-6">
                <LeadForm submissionsOpen={submissionsEnabled()} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ScrollDepth />
    </>
  );
}
