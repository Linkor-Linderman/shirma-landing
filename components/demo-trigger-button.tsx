"use client";

import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics/track";

export function DemoTriggerButton({ label }: { label: string }) {
  return (
    <Button
      type="button"
      size="lg"
      className="w-full sm:w-auto"
      onClick={() => {
        track("cta_click", { location: "hero" });
        window.dispatchEvent(new CustomEvent("shirma:try-demo"));
      }}
    >
      <span>{label}</span>
      <ArrowDown strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
    </Button>
  );
}
