"use client";

import { useOnlineStatus } from "@/components/use-online-status";
import { cn } from "@/lib/utils";

export function NetworkStatusPill({ className }: { className?: string }) {
  const isOnline = useOnlineStatus();

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium whitespace-nowrap transition-colors lg:min-w-[224px]",
        isOnline
          ? "border-[#E2E6EA] bg-[#F8F9FA] text-[#525B65]"
          : "border-[#059669] bg-[#10B981] text-[#052E16] font-semibold",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-2 w-2 shrink-0 rounded-full",
          isOnline ? "bg-[#10B981]" : "bg-[#052E16]",
        )}
      />
      <span>
        {isOnline ? "Локально · 0 Б в сеть" : "Офлайн · Работает без сети"}
      </span>
    </div>
  );
}
