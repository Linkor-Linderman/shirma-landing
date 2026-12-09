"use client";

import {
  ArrowRight,
  Calculator,
  CalendarSync,
  EyeOff,
  FileCheck2,
  Presentation,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { scenarios } from "@/lib/content";

const scenarioIcons = {
  pnl: FileCheck2,
  formulas: Calculator,
  monthly: CalendarSync,
  memo: Presentation,
  leaks: EyeOff,
} as const;

export function ScenariosTabs() {
  return (
    <Tabs defaultValue={scenarios.items[0].id} className="w-full">
      <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1.5 rounded-2xl bg-secondary/80 p-1.5">
        {scenarios.items.map((item) => {
          const Icon = scenarioIcons[item.id];
          return (
            <TabsTrigger
              key={item.id}
              value={item.id}
              className="flex-1 basis-[150px] justify-center rounded-xl py-2.5 text-xs font-semibold sm:text-sm"
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{item.tab}</span>
            </TabsTrigger>
          );
        })}
      </TabsList>

      {scenarios.items.map((item) => {
        const Icon = scenarioIcons[item.id];
        return (
          <TabsContent key={item.id} value={item.id} className="mt-6">
            <Card className="overflow-hidden border-border shadow-sm">
              <CardContent className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.15fr_1fr] lg:items-center">
                <div className="space-y-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy/8 text-brand-navy">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-extrabold tracking-tight text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    {item.summary}
                  </p>
                </div>

                <div className="space-y-3 rounded-2xl border border-border bg-background/80 p-5">
                  <div className="space-y-1">
                    <Badge variant="secondary" className="text-[11px]">
                      Вход
                    </Badge>
                    <p className="pt-1 text-sm font-medium text-foreground">
                      {item.input}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-brand-gold">
                    <div className="h-px flex-1 bg-border" />
                    <ArrowRight className="h-4 w-4 rotate-90" aria-hidden="true" />
                    <div className="h-px flex-1 bg-border" />
                  </div>

                  <div className="space-y-1">
                    <Badge variant="gold" className="text-[11px]">
                      Обработка в Ширме (локально)
                    </Badge>
                    <p className="pt-1 text-sm font-medium text-foreground">
                      {item.action}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-brand-emerald">
                    <div className="h-px flex-1 bg-border" />
                    <ArrowRight className="h-4 w-4 rotate-90" aria-hidden="true" />
                    <div className="h-px flex-1 bg-border" />
                  </div>

                  <div className="space-y-1">
                    <Badge variant="emerald" className="text-[11px]">
                      Итоговый результат
                    </Badge>
                    <p className="pt-1 text-sm font-semibold text-brand-navy">
                      {item.output}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
