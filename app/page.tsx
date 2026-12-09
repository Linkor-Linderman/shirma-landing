import {
  ArrowRight,
  Briefcase,
  Calculator,
  Check,
  CheckCircle2,
  CloudUpload,
  Code2,
  Cpu,
  FileSpreadsheet,
  GitBranch,
  Layers,
  Laptop,
  Lock,
  Plug,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  TrendingUp,
  UserCheck,
  Users,
  WifiOff,
  X,
} from "lucide-react";
import { CtaLink } from "@/components/cta-link";
import { FaqList } from "@/components/faq-list";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { HeroWorkbench } from "@/components/hero-workbench";
import { LeadForm } from "@/components/lead-form";
import { ScenariosTabs } from "@/components/scenarios-tabs";
import { ScrollDepth } from "@/components/scroll-depth";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  audience,
  faq,
  formCopy,
  hero,
  howItWorks,
  scenarios,
  security,
  workarounds,
} from "@/lib/content";
import { submissionsEnabled } from "@/lib/site";

const stepIcons = [
  FileSpreadsheet,
  SlidersHorizontal,
  CloudUpload,
  RotateCcw,
] as const;

const layerIcons = [GitBranch, Cpu, UserCheck] as const;
const securityIcons = [WifiOff, Code2, ShieldAlert] as const;
const audienceIcons = [Briefcase, TrendingUp, Calculator, Users] as const;
const roadmapIcons = [Layers, Laptop, Plug] as const;

export default function HomePage() {
  return (
    <>
      <Header ctaHref="#form" />

      <main id="content" tabIndex={-1}>
        {/* HERO */}
        <section
          aria-labelledby="hero-title"
          className="relative overflow-hidden border-b border-border/80 bg-grid-subtle"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-background/95 via-background/70 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-12 h-80 w-80 rounded-full bg-brand-gold/12 blur-3xl"
          />

          <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-11 lg:px-8 lg:pb-24 lg:pt-12">
            <div className="mx-auto max-w-3xl text-center">
              <Badge
                variant="emerald"
                className="mb-4 px-3.5 py-1 text-xs shadow-2xs"
              >
                <span
                  className="h-2 w-2 rounded-full bg-brand-emerald"
                  aria-hidden="true"
                />
                {hero.badge}
              </Badge>

              <h1
                id="hero-title"
                className="font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-brand-navy-deep text-balance sm:text-5xl lg:text-[48px]"
              >
                {hero.title}
              </h1>

              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {hero.subtitle}
              </p>

              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button asChild size="lg" className="w-full sm:w-auto">
                  <CtaLink href="#form" location="hero">
                    {hero.primaryCta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </CtaLink>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <a href="#how">{hero.secondaryCta}</a>
                </Button>
              </div>

              <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground sm:text-sm">
                {hero.trustPoints.map((point) => (
                  <li key={point} className="inline-flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-brand-emerald"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mx-auto mt-8 max-w-5xl lg:mt-9">
              <HeroWorkbench />
            </div>
          </div>
        </section>

        {/* HOW IT WORKS + 3-LAYER CLASSIFICATION */}
        <section
          id="how"
          data-depth="how_it_works"
          aria-labelledby="how-title"
          className="scroll-mt-20 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-3">
              <Badge variant="navySoft">{howItWorks.eyebrow}</Badge>
              <h2
                id="how-title"
                className="font-display text-3xl font-extrabold tracking-tight text-brand-navy-deep text-balance sm:text-4xl"
              >
                {howItWorks.title}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                {howItWorks.subtitle}
              </p>
            </div>

            <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {howItWorks.steps.map((step, index) => {
                const Icon = stepIcons[index] ?? FileSpreadsheet;
                return (
                  <li key={step.num}>
                    <Card className="h-full border-border transition-shadow hover:shadow-md">
                      <CardHeader className="pb-3">
                        <div className="mb-3 flex items-center justify-between">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy/7 text-brand-navy">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="font-mono text-xs font-semibold text-brand-haze">
                            {step.num}
                          </span>
                        </div>
                        <CardTitle className="text-base sm:text-lg">
                          {step.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-sm leading-relaxed">
                          {step.description}
                        </CardDescription>
                      </CardContent>
                    </Card>
                  </li>
                );
              })}
            </ol>

            {/* 3-Layer Classification */}
            <div className="mt-16 rounded-3xl border border-border bg-secondary/50 p-6 sm:p-8 lg:p-10">
              <div className="max-w-2xl space-y-2">
                <h3 className="font-display text-2xl font-extrabold tracking-tight text-brand-navy-deep sm:text-3xl">
                  {howItWorks.layersTitle}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {howItWorks.layersSubtitle}
                </p>
              </div>

              <div className="mt-8 grid gap-5 lg:grid-cols-3">
                {howItWorks.layers.map((layer, index) => {
                  const Icon = layerIcons[index] ?? GitBranch;
                  return (
                    <Card key={layer.layer} className="border-border bg-card">
                      <CardHeader className="pb-3">
                        <div className="mb-2 flex items-center gap-2.5">
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-gold-soft text-brand-navy">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="font-mono text-xs font-semibold text-brand-haze">
                            {layer.layer}
                          </span>
                        </div>
                        <CardTitle className="text-lg">{layer.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                          {layer.points.map((point) => (
                            <li key={point} className="flex items-start gap-2.5">
                              <Check
                                className="mt-1 h-4 w-4 shrink-0 text-brand-emerald"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* SCENARIOS (TO-BE) */}
        <section
          id="scenarios"
          aria-labelledby="scenarios-title"
          className="scroll-mt-20 border-y border-border/80 bg-secondary/40 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-3">
              <Badge variant="gold">{scenarios.eyebrow}</Badge>
              <h2
                id="scenarios-title"
                className="font-display text-3xl font-extrabold tracking-tight text-brand-navy-deep text-balance sm:text-4xl"
              >
                {scenarios.title}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                {scenarios.subtitle}
              </p>
            </div>

            <div className="mt-10">
              <ScenariosTabs />
            </div>
          </div>
        </section>

        {/* AS-IS VS SHIRMA */}
        <section
          id="compare"
          aria-labelledby="compare-title"
          className="scroll-mt-20 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-3">
              <Badge variant="navySoft">{workarounds.eyebrow}</Badge>
              <h2
                id="compare-title"
                className="font-display text-3xl font-extrabold tracking-tight text-brand-navy-deep text-balance sm:text-4xl"
              >
                {workarounds.title}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                {workarounds.subtitle}
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-[1.45fr_1fr] lg:items-start">
              <div className="grid gap-4 sm:grid-cols-2">
                {workarounds.items.map((item) => (
                  <Card
                    key={item.name}
                    className="border-border bg-card last:sm:col-span-2"
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between gap-2">
                        <CardTitle className="text-base">{item.name}</CardTitle>
                        <Badge
                          variant="secondary"
                          className="shrink-0 text-[11px] text-muted-foreground"
                        >
                          {item.tag}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-2.5 text-sm">
                      <p className="text-muted-foreground">{item.how}</p>
                      <div className="flex items-start gap-2 rounded-lg bg-destructive/6 px-3 py-2 text-xs leading-relaxed text-destructive">
                        <X
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item.loss}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-brand-navy/25 bg-brand-navy-deep text-white shadow-lg lg:sticky lg:top-24">
                <CardHeader className="space-y-3 pb-4">
                  <Badge className="w-fit border border-brand-gold/40 bg-brand-gold/15 text-brand-gold">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    {workarounds.shirmaSolution.badge}
                  </Badge>
                  <CardTitle className="text-2xl leading-snug text-white">
                    {workarounds.shirmaSolution.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <ul className="space-y-3.5 text-sm leading-relaxed text-white/85">
                    {workarounds.shirmaSolution.points.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-emerald/25 text-emerald-300">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    asChild
                    size="lg"
                    className="w-full bg-brand-gold text-brand-navy-deep hover:bg-brand-gold/90"
                  >
                    <a href="#form">
                      {hero.primaryCta}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* SECURITY & DATA BOUNDARY */}
        <section
          id="security"
          aria-labelledby="security-title"
          className="scroll-mt-20 bg-brand-navy-deep py-16 text-white sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-3">
              <Badge className="border border-brand-gold/40 bg-brand-gold/15 text-brand-gold">
                {security.eyebrow}
              </Badge>
              <h2
                id="security-title"
                className="font-display text-3xl font-extrabold tracking-tight text-white text-balance sm:text-4xl"
              >
                {security.title}
              </h2>
              <p className="text-base leading-relaxed text-white/75 sm:text-lg">
                {security.subtitle}
              </p>
            </div>

            {/* Local vs Cloud boundary */}
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-white/15 bg-background p-6 text-foreground shadow-lg sm:p-8">
                <div className="mb-5 flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-emerald-soft text-brand-emerald">
                    <Lock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-emerald">
                      Локальный периметр
                    </p>
                    <h3 className="font-display text-xl font-bold text-brand-navy">
                      {security.staysLabel}
                    </h3>
                  </div>
                </div>
                <ul className="space-y-3 text-sm leading-relaxed text-foreground">
                  {security.stays.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-emerald"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-xs sm:p-8">
                <div className="mb-5 flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gold/20 text-brand-gold">
                    <CloudUpload className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-gold">
                      Обезличенный файл
                    </p>
                    <h3 className="font-display text-xl font-bold text-white">
                      {security.leavesLabel}
                    </h3>
                  </div>
                </div>
                <ul className="space-y-3 text-sm leading-relaxed text-white/85">
                  {security.leaves.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <ArrowRight
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 3 Trust Pillars */}
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {security.pillars.map((pillar, index) => {
                const Icon = securityIcons[index] ?? ShieldCheck;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-white/12 bg-white/[0.04] p-6"
                  >
                    <Icon
                      className="mb-4 h-5 w-5 text-brand-gold"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-lg font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 inline-flex max-w-3xl items-start gap-3 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-xs leading-relaxed text-white/75">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300"
                aria-hidden="true"
              />
              <span>{security.disclaimer}</span>
            </div>
          </div>
        </section>

        {/* AUDIENCE & ROADMAP */}
        <section
          aria-labelledby="audience-title"
          className="border-b border-border/80 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-3">
              <Badge variant="navySoft">{audience.eyebrow}</Badge>
              <h2
                id="audience-title"
                className="font-display text-3xl font-extrabold tracking-tight text-brand-navy-deep text-balance sm:text-4xl"
              >
                {audience.title}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                {audience.subtitle}
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {audience.roles.map((role, index) => {
                const Icon = audienceIcons[index] ?? Briefcase;
                return (
                  <Card key={role.title} className="border-border bg-card">
                    <CardHeader className="pb-2">
                      <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-brand-navy">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <CardTitle className="text-base sm:text-lg">
                        {role.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-sm leading-relaxed">
                        {role.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Roadmap */}
            <div className="mt-16 space-y-6">
              <div className="max-w-2xl space-y-2">
                <h3 className="font-display text-2xl font-extrabold tracking-tight text-brand-navy-deep">
                  {audience.roadmapTitle}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {audience.roadmapSubtitle}
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-3">
                {audience.roadmap.map((item, index) => {
                  const Icon = roadmapIcons[index] ?? Layers;
                  return (
                    <Card
                      key={item.stage}
                      className={
                        item.current
                          ? "border-brand-navy/35 bg-card shadow-md ring-1 ring-brand-navy/10"
                          : "border-border bg-secondary/35"
                      }
                    >
                      <CardHeader className="pb-2">
                        <div className="mb-2 flex items-center justify-between gap-2">
                          <Badge
                            variant={item.current ? "emerald" : "secondary"}
                            className="text-[11px]"
                          >
                            {item.stage}
                          </Badge>
                          <Icon
                            className="h-4 w-4 text-brand-haze"
                            aria-hidden="true"
                          />
                        </div>
                        <CardTitle className="text-lg">{item.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-sm leading-relaxed">
                          {item.description}
                        </CardDescription>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          aria-labelledby="faq-title"
          className="scroll-mt-20 bg-secondary/40 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 space-y-3 text-center">
              <Badge variant="navySoft">{faq.eyebrow}</Badge>
              <h2
                id="faq-title"
                className="font-display text-3xl font-extrabold tracking-tight text-brand-navy-deep text-balance sm:text-4xl"
              >
                {faq.title}
              </h2>
            </div>
            <FaqList />
          </div>
        </section>

        {/* LEAD / EARLY ACCESS FORM */}
        <section
          id="form"
          data-depth="form"
          aria-labelledby="form-title"
          className="scroll-mt-20 border-t border-border/80 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-start lg:gap-14">
              <div className="space-y-6 lg:pt-4">
                <Badge variant="gold">{formCopy.eyebrow}</Badge>
                <h2
                  id="form-title"
                  className="font-display text-3xl font-extrabold leading-tight tracking-tight text-brand-navy-deep text-balance sm:text-4xl"
                >
                  {formCopy.title}
                </h2>
                <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {formCopy.subtitle}
                </p>

                <ul className="space-y-3 pt-2 text-sm text-foreground">
                  {formCopy.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-brand-emerald"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <LeadForm submissionsOpen={submissionsEnabled()} />
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ScrollDepth />
    </>
  );
}
