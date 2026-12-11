import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  Cloud,
  Cpu,
  EyeOff,
  FileSearch,
  Laptop,
  Lock,
  Shield,
  Trash2,
} from "lucide-react";
import { securityArchitecture } from "@/lib/content";

const principleIcons = [Cpu, Trash2, FileSearch] as const;

export function SecurityArchitecture() {
  return (
    <section
      id="security"
      aria-labelledby="security-title"
      className="scroll-mt-16 border-b border-[#1E293B] bg-[#0F172A] py-14 text-white sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#10B981]">
            {securityArchitecture.eyebrow}
          </p>
          <h2
            id="security-title"
            className="mt-2 text-2xl font-bold leading-tight tracking-[-0.025em] text-white text-balance sm:text-3xl lg:text-[34px]"
          >
            {securityArchitecture.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            {securityArchitecture.subtitle}
          </p>
        </div>

        {/* 3-Zone Architectural Data Flow Diagram */}
        <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_290px_1fr] lg:items-stretch lg:gap-0">
          {/* ZONE 1: Local browser */}
          <div className="flex flex-col justify-between rounded-xl border border-[#10B981]/40 bg-[#111827] p-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E293B] pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]">
                    <Laptop strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold text-white">
                    {securityArchitecture.localZone.title}
                  </h3>
                </div>
                <span className="rounded-md border border-[#10B981]/30 bg-[#10B981]/10 px-2 py-0.5 text-xs font-medium text-[#10B981]">
                  {securityArchitecture.localZone.badge}
                </span>
              </div>

              <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-slate-200">
                {securityArchitecture.localZone.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Lock
                      strokeWidth={1.75}
                      className="mt-1 h-4 w-4 shrink-0 text-[#10B981]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
                <li className="flex items-start gap-2.5">
                  <Lock
                    strokeWidth={1.75}
                    className="mt-1 h-4 w-4 shrink-0 text-[#10B981]"
                    aria-hidden="true"
                  />
                  <span>
                    {securityArchitecture.localZone.dictionaryPrefix}
                    <span className="whitespace-nowrap font-medium text-slate-100">
                      {securityArchitecture.localZone.dictionaryExample}
                    </span>
                    {securityArchitecture.localZone.dictionaryMiddle}
                    <strong className="font-semibold text-white">
                      {securityArchitecture.localZone.dictionaryEmphasis}
                    </strong>
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* CENTER BARRIER: Shirma */}
          <div className="relative flex flex-col items-center justify-center py-2 lg:px-5 lg:py-4">
            {/* Desktop vertical barrier line */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute inset-y-2 left-1/2 w-px -translate-x-1/2 bg-[#10B981]/45"
            />
            {/* Mobile horizontal barrier line */}
            <div
              aria-hidden="true"
              className="pointer-events-none lg:hidden absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[#10B981]/45"
            />

            <div className="relative z-10 flex w-full flex-col gap-3">
              {/* Outbound arrow */}
              <div className="rounded-lg border border-[#10B981]/35 bg-[#0B1221] px-4 py-3 text-[13px] leading-snug text-slate-200">
                <div className="mb-1 flex items-center justify-between gap-2 text-xs text-[#10B981]">
                  <span className="font-medium">Наружу</span>
                  <ArrowRight
                    strokeWidth={1.75}
                    className="hidden h-4 w-4 lg:block"
                    aria-hidden="true"
                  />
                  <ArrowDown
                    strokeWidth={1.75}
                    className="h-4 w-4 lg:hidden"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-slate-200">
                  {securityArchitecture.barrier.outbound}
                </p>
              </div>

              {/* Center Shield label */}
              <div className="mx-auto inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/60 bg-[#0F172A] px-3.5 py-1 text-xs font-semibold text-[#10B981]">
                <Shield strokeWidth={1.75} className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{securityArchitecture.barrier.label}</span>
              </div>

              {/* Inbound arrow */}
              <div className="rounded-lg border border-[#1E293B] bg-[#0B1221] px-4 py-3 text-[13px] leading-snug text-slate-200">
                <div className="mb-1 flex items-center justify-between gap-2 text-xs text-slate-300">
                  <ArrowLeft
                    strokeWidth={1.75}
                    className="hidden h-4 w-4 lg:block"
                    aria-hidden="true"
                  />
                  <ArrowUp
                    strokeWidth={1.75}
                    className="h-4 w-4 lg:hidden"
                    aria-hidden="true"
                  />
                  <span className="font-medium">Обратно</span>
                </div>
                <p className="text-slate-200">
                  {securityArchitecture.barrier.inbound}
                </p>
              </div>
            </div>
          </div>

          {/* ZONE 2: External LLM */}
          <div className="flex flex-col justify-between rounded-xl border border-dashed border-slate-600/80 bg-[#1E293B]/60 p-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700/80 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-[#0F172A]/80 text-slate-300">
                    <Cloud strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold text-white">
                    {securityArchitecture.cloudZone.title}
                  </h3>
                </div>
                <span className="rounded-md border border-slate-700 bg-[#0F172A]/70 px-2 py-0.5 text-xs font-medium text-slate-300">
                  {securityArchitecture.cloudZone.badge}
                </span>
              </div>

              <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-slate-200">
                <li className="flex items-start gap-2.5">
                  <Check
                    strokeWidth={1.75}
                    className="mt-1 h-4 w-4 shrink-0 text-slate-400"
                    aria-hidden="true"
                  />
                  <span>{securityArchitecture.cloudZone.providers}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    strokeWidth={1.75}
                    className="mt-1 h-4 w-4 shrink-0 text-[#10B981]"
                    aria-hidden="true"
                  />
                  <span>{securityArchitecture.cloudZone.sees}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <EyeOff
                    strokeWidth={1.75}
                    className="mt-1 h-4 w-4 shrink-0 text-slate-400"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-white">
                      {securityArchitecture.cloudZone.doesNotSeePrefix}
                    </strong>
                    {securityArchitecture.cloudZone.doesNotSeeRest}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 3 Key Architectural Principles */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {securityArchitecture.principles.map((item, index) => {
            const Icon = principleIcons[index] ?? Cpu;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-[#1E293B] bg-[#111827]/75 p-5 sm:p-6"
              >
                <span className="mb-3.5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E293B] bg-[#0F172A] text-[#10B981]">
                  <Icon strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
