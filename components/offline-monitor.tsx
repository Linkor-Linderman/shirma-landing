"use client";

import { ShieldCheck, Wifi, WifiOff } from "lucide-react";
import { useOnlineStatus } from "@/components/use-online-status";
import { offlineCheck } from "@/lib/content";
import { cn } from "@/lib/utils";

export function OfflineMonitor() {
  const isOnline = useOnlineStatus();

  return (
    <div className="overflow-hidden rounded-xl border border-[#1E293B] bg-[#0B1120] text-sm text-slate-300">
      {/* Panel header */}
      <div className="flex items-center justify-between gap-3 border-b border-[#1E293B] bg-[#111C31] px-5 py-3">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
          <ShieldCheck
            strokeWidth={1.75}
            className="h-4 w-4 text-[#10B981]"
            aria-hidden="true"
          />
          <span>{offlineCheck.monitorTitle}</span>
        </div>
        <span className="text-xs text-slate-400">Вкладка браузера</span>
      </div>

      {/* Live connection status */}
      <div className="border-b border-[#1E293B] px-5 py-4">
        <div
          role="status"
          aria-live="polite"
          className={cn(
            "inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors",
            isOnline
              ? "border-[#1E293B] bg-[#0F172A] text-slate-200"
              : "border-[#10B981]/50 bg-[#10B981]/15 text-[#10B981]",
          )}
        >
          {isOnline ? (
            <>
              <Wifi
                strokeWidth={1.75}
                className="h-3.5 w-3.5 shrink-0 text-[#10B981]"
                aria-hidden="true"
              />
              <span>Сеть подключена — отправка файлов: 0 байт</span>
            </>
          ) : (
            <>
              <WifiOff
                strokeWidth={1.75}
                className="h-3.5 w-3.5 shrink-0 text-[#10B981]"
                aria-hidden="true"
              />
              <span>Сеть отключена — Ширма работает автономно</span>
            </>
          )}
        </div>

        <p className="mt-3 text-xs leading-relaxed text-slate-400">
          {isOnline
            ? "Попробуйте отключить Wi-Fi: статус выше обновится мгновенно, а таблица и расчёты продолжат работать без сети."
            : "Интернет отключён. Смена коэффициента, шторка и обратная подстановка продолжают работать полностью автономно."}
        </p>
      </div>

      {/* Clean Russian state summary */}
      <div className="divide-y divide-[#1E293B] px-5 text-xs">
        <div className="flex items-center justify-between gap-4 py-3">
          <span className="text-slate-400">Открытый файл</span>
          <span className="font-medium text-slate-200">
            P&amp;L_Клиент_2026.xlsx (локально)
          </span>
        </div>
        <div className="flex items-center justify-between gap-4 py-3">
          <span className="text-slate-400">Передано на сервер</span>
          <span className="font-medium tabular-nums text-[#10B981]">
            0 байт
          </span>
        </div>
        <div className="flex items-center justify-between gap-4 py-3">
          <span className="text-slate-400">Словарь замен</span>
          <span className="font-medium text-slate-200">
            Только в памяти вкладки
          </span>
        </div>
      </div>

      <div className="border-t border-[#1E293B] bg-[#0F172A]/70 px-5 py-3.5 text-xs leading-relaxed text-slate-300">
        {offlineCheck.note}
      </div>
    </div>
  );
}
