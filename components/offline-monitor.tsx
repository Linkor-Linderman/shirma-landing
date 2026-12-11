"use client";

import { Terminal, Wifi, WifiOff } from "lucide-react";
import { useOnlineStatus } from "@/components/use-online-status";
import { offlineCheck } from "@/lib/content";
import { cn } from "@/lib/utils";

export function OfflineMonitor() {
  const isOnline = useOnlineStatus();

  return (
    <div className="overflow-hidden rounded-xl border border-[#1E293B] bg-[#0B1120] font-mono text-xs text-slate-300">
      {/* DevTools top bar */}
      <div className="flex items-center justify-between gap-3 border-b border-[#1E293B] bg-[#111C31] px-4 py-2.5">
        <div className="flex items-center gap-2 text-slate-200">
          <Terminal
            strokeWidth={1.75}
            className="h-3.5 w-3.5 text-[#10B981]"
            aria-hidden="true"
          />
          <span>{offlineCheck.monitorTitle}</span>
        </div>
        <span className="text-[11px] text-slate-400">Network · Fetch/XHR</span>
      </div>

      {/* Live navigator.onLine status row */}
      <div className="border-b border-[#1E293B] px-4 py-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] uppercase tracking-wider text-slate-400">
            navigator.onLine
          </span>
          <span
            role="status"
            aria-live="polite"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
              isOnline
                ? "border-[#1E293B] bg-[#0F172A] text-slate-200"
                : "border-[#10B981]/50 bg-[#10B981]/15 text-[#10B981]",
            )}
          >
            {isOnline ? (
              <>
                <Wifi strokeWidth={1.75} className="h-3 w-3 text-[#10B981]" aria-hidden="true" />
                <span>ONLINE · 0 B отправлено</span>
              </>
            ) : (
              <>
                <WifiOff strokeWidth={1.75} className="h-3 w-3 text-[#10B981]" aria-hidden="true" />
                <span>OFFLINE VERIFIED — Ширма работает автономно</span>
              </>
            )}
          </span>
        </div>

        <p className="mt-2.5 text-[11px] leading-relaxed text-slate-400">
          {isOnline
            ? "Выключите Wi-Fi или переведите вкладку в Offline в DevTools — статус выше мгновенно переключится на OFFLINE VERIFIED."
            : "Соединение разорвано. Все расчёты, смена ×k и шторка работают полностью автономно в памяти вкладки."}
        </p>
      </div>

      {/* Minimal DevTools log table */}
      <div className="px-4 py-3.5">
        <div className="grid grid-cols-[1fr_auto_auto] gap-3 border-b border-[#1E293B] pb-2 text-[11px] font-medium text-slate-400">
          <span>Name</span>
          <span>Status</span>
          <span>Transferred</span>
        </div>

        <div className="grid grid-cols-[1fr_auto_auto] items-center gap-3 border-b border-[#1E293B]/70 py-2.5 text-[11px] text-slate-300">
          <span className="truncate">P&amp;L_Клиент_2026.xlsx (local)</span>
          <span className="text-[#10B981]">RAM · no HTTP</span>
          <span className="tabular-nums text-[#10B981]">0 B</span>
        </div>

        <div className="mt-3 rounded-lg border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-2.5 text-[11px] leading-relaxed text-[#10B981]">
          {offlineCheck.logLine}
        </div>
      </div>
    </div>
  );
}
