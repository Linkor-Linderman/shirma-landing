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
        "inline-flex items-center justify-center gap-2 rounded-full border px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors lg:min-w-[164px]",
        isOnline
          ? "border-transparent bg-transparent text-[#525B65]"
          : "border-[#059669] bg-[#10B981] text-[#052E16]",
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
      <span>{isOnline ? "Работает локально" : "Офлайн-режим"}</span>
    </div>
  );
}
