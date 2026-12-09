"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Lock,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  WifiOff,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { workbenchDemo } from "@/lib/content";
import { cn } from "@/lib/utils";

function formatNumber(value: number): string {
  const rounded = Math.round(value);
  return String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
}

function formatPercent(value: number): string {
  return `${value.toFixed(1).replace(".", ",")}%`;
}

export function HeroWorkbench() {
  const [masked, setMasked] = useState(true);
  const [kIndex, setKIndex] = useState(0);
  const [restoredAi, setRestoredAi] = useState(false);

  const k = workbenchDemo.kOptions[kIndex];

  const rows = workbenchDemo.rows.map((row) => {
    const revenueRaw = row.price * row.qty;
    const marginPct = ((revenueRaw - row.cost) / revenueRaw) * 100;
    const displayPrice = masked ? row.price * k : row.price;
    const displayRevenue = masked ? revenueRaw * k : revenueRaw;
    return {
      ...row,
      revenueRaw,
      marginPct,
      displayPrice,
      displayRevenue,
    };
  });

  const totalRevenueRaw = rows.reduce((sum, r) => sum + r.revenueRaw, 0);
  const totalCostRaw = rows.reduce((sum, r) => sum + r.cost, 0);
  const totalMarginPct =
    ((totalRevenueRaw - totalCostRaw) / totalRevenueRaw) * 100;
  const displayTotalRevenue = masked ? totalRevenueRaw * k : totalRevenueRaw;

  const secondRow = rows[1];
  const aiClientLabel = restoredAi
    ? secondRow.clientRaw
    : secondRow.clientAlias;
  const aiRevenueLabel = formatNumber(
    restoredAi ? secondRow.revenueRaw : secondRow.revenueRaw * k,
  );
  const aiExcessCostRaw = 367_200;
  const aiExcessCostLabel = formatNumber(
    restoredAi ? aiExcessCostRaw : aiExcessCostRaw * k,
  );

  function cycleK() {
    setKIndex((current) => (current + 1) % workbenchDemo.kOptions.length);
    if (!masked) setMasked(true);
  }

  return (
    <div
      id="demo"
      className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_14px_40px_-14px_rgba(19,40,68,0.14)]"
    >
      {/* Window chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-secondary/55 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-navy/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-brand-navy/30" />
            <span className="h-2.5 w-2.5 rounded-full bg-brand-navy/40" />
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-brand-navy">
            <FileSpreadsheet
              className="h-4 w-4 text-brand-emerald"
              aria-hidden="true"
            />
            <span className="font-mono">{workbenchDemo.fileName}</span>
            <span className="hidden text-muted-foreground sm:inline">
              · {workbenchDemo.sheetName}
            </span>
          </div>
        </div>

        <Badge variant="emerald" className="font-mono text-[11px]">
          <WifiOff className="h-3 w-3" aria-hidden="true" />
          0 B в сеть · Локально
        </Badge>
      </div>

      {/* Interactive workbench tabs */}
      <div className="p-4 sm:p-5">
        <Tabs defaultValue="table" className="w-full">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
              <TabsTrigger value="table" className="text-xs sm:text-sm">
                1. Таблица (×k)
              </TabsTrigger>
              <TabsTrigger value="rules" className="text-xs sm:text-sm">
                2. Разметка (5 сек)
              </TabsTrigger>
              <TabsTrigger value="restore" className="text-xs sm:text-sm">
                3. Ответ ИИ → Обратно
              </TabsTrigger>
            </TabsList>
          </div>

          {/* TAB 1: Live math-preserving table */}
          <TabsContent value="table" className="mt-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-secondary/45 px-3.5 py-2.5">
              <label
                htmlFor="demo-mask-switch"
                className="flex cursor-pointer items-center gap-3 text-sm font-medium text-foreground"
              >
                <Switch
                  id="demo-mask-switch"
                  checked={masked}
                  onCheckedChange={setMasked}
                />
                <span className="flex items-center gap-1.5">
                  {masked ? (
                    <>
                      <EyeOff
                        className="h-4 w-4 text-brand-emerald"
                        aria-hidden="true"
                      />
                      <span>
                        Копия для ИИ{" "}
                        <span className="font-mono text-xs text-brand-emerald">
                          (×{k.toFixed(2)})
                        </span>
                      </span>
                    </>
                  ) : (
                    <>
                      <Eye
                        className="h-4 w-4 text-brand-navy"
                        aria-hidden="true"
                      />
                      <span>Исходная таблица (локально)</span>
                    </>
                  )}
                </span>
              </label>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={cycleK}
                className="h-8 gap-1.5 font-mono text-xs"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Сменить ×k
              </Button>
            </div>

            <div className="overflow-hidden rounded-xl border border-border">
              <Table className="min-w-[560px] table-fixed">
                <TableHeader className="bg-secondary/40">
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-[33%]">
                      <div className="flex flex-col gap-1 py-0.5">
                        <span>Контрагент</span>
                        <span className="w-fit rounded bg-brand-gold-soft px-1.5 py-0.5 font-mono text-[10px] font-semibold normal-case text-brand-navy">
                          Псевдоним
                        </span>
                      </div>
                    </TableHead>
                    <TableHead className="w-[17%] text-right">
                      <div className="flex flex-col items-end gap-1 py-0.5">
                        <span>Цена, ₽</span>
                        <span className="w-fit rounded bg-brand-emerald-soft px-1.5 py-0.5 font-mono text-[10px] font-semibold normal-case text-brand-emerald">
                          ×k
                        </span>
                      </div>
                    </TableHead>
                    <TableHead className="w-[14%] text-right">
                      <div className="flex flex-col items-end gap-1 py-0.5">
                        <span>Кол-во</span>
                        <span className="w-fit rounded bg-secondary px-1.5 py-0.5 font-mono text-[10px] font-semibold normal-case text-muted-foreground">
                          Не трогать
                        </span>
                      </div>
                    </TableHead>
                    <TableHead className="w-[22%] text-right">
                      <div className="flex flex-col items-end gap-1 py-0.5">
                        <span>Выручка (=B*C)</span>
                        <span className="w-fit rounded bg-brand-emerald-soft px-1.5 py-0.5 font-mono text-[10px] font-semibold normal-case text-brand-emerald">
                          ×k · формула
                        </span>
                      </div>
                    </TableHead>
                    <TableHead className="w-[14%] text-right">
                      <div className="flex flex-col items-end gap-1 py-0.5">
                        <span>Маржа</span>
                        <span className="w-fit rounded bg-secondary px-1.5 py-0.5 font-mono text-[10px] font-semibold normal-case text-muted-foreground">
                          Точная %
                        </span>
                      </div>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell className="font-medium">
                        {masked ? (
                          <span className="inline-flex items-center rounded-md border border-brand-gold/45 bg-brand-gold-soft px-2 py-0.5 font-mono text-xs font-semibold text-brand-navy-deep">
                            {row.clientAlias}
                          </span>
                        ) : (
                          <span className="text-foreground">
                            {row.clientRaw}
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="text-right font-mono text-xs tabular-nums sm:text-sm">
                        <span
                          className={cn(
                            "rounded px-1.5 py-0.5 transition-colors",
                            masked
                              ? "bg-brand-emerald-soft/75 font-medium text-brand-emerald"
                              : "text-foreground",
                          )}
                        >
                          {formatNumber(row.displayPrice)}
                        </span>
                      </TableCell>
                      <TableCell className="text-right font-mono text-xs tabular-nums text-muted-foreground sm:text-sm">
                        {row.qty}
                      </TableCell>
                      <TableCell className="text-right font-mono text-xs font-semibold tabular-nums sm:text-sm">
                        <span
                          className={cn(
                            "rounded px-1.5 py-0.5 transition-colors",
                            masked
                              ? "bg-brand-emerald-soft/75 text-brand-emerald"
                              : "text-brand-navy",
                          )}
                        >
                          {formatNumber(row.displayRevenue)}
                        </span>
                      </TableCell>
                      <TableCell className="text-right font-mono text-xs font-semibold tabular-nums text-brand-navy sm:text-sm">
                        {formatPercent(row.marginPct)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
                <TableFooter>
                  <TableRow className="hover:bg-secondary/50">
                    <TableCell className="text-xs font-semibold text-brand-navy">
                      Итого{" "}
                      <span className="font-mono font-normal text-muted-foreground">
                        =SUM(D2:D4)
                      </span>
                    </TableCell>
                    <TableCell />
                    <TableCell className="text-right font-mono text-xs tabular-nums text-muted-foreground">
                      117
                    </TableCell>
                    <TableCell className="text-right font-mono text-xs font-bold tabular-nums text-brand-navy sm:text-sm">
                      {formatNumber(displayTotalRevenue)}
                    </TableCell>
                    <TableCell className="text-right font-mono text-xs font-bold tabular-nums text-brand-emerald sm:text-sm">
                      {formatPercent(totalMarginPct)}
                    </TableCell>
                  </TableRow>
                </TableFooter>
              </Table>
            </div>

            <p className="text-xs leading-relaxed text-muted-foreground">
              Попробуйте переключить тумблер или сменить <span className="font-mono text-brand-navy">×k</span>:
              количество штук не трогается (чтобы <span className="font-mono">Цена × Кол-во</span> не
              исказилась в <span className="font-mono">k²</span>), а итоговая маржа{" "}
              <span className="font-mono font-semibold text-brand-emerald">
                {formatPercent(totalMarginPct)}
              </span>{" "}
              остаётся неизменной.
            </p>
          </TabsContent>

          {/* TAB 2: 5-second Human-in-the-Loop classification */}
          <TabsContent value="rules" className="mt-4 space-y-3.5">
            <div className="grid gap-3 sm:grid-cols-3">
              {workbenchDemo.columnRules.map((group) => (
                <div
                  key={group.group}
                  className="flex flex-col justify-between rounded-xl border border-border bg-background/70 p-3.5"
                >
                  <div className="space-y-2.5">
                    <Badge
                      variant={
                        group.tone === "emerald"
                          ? "emerald"
                          : group.tone === "gold"
                            ? "gold"
                            : "navySoft"
                      }
                      className="text-[11px]"
                    >
                      {group.group}
                    </Badge>
                    <div className="flex flex-wrap gap-1.5">
                      {group.columns.map((col) => (
                        <span
                          key={col}
                          className="rounded-md border border-border bg-card px-2 py-1 font-mono text-[11px] font-medium text-foreground shadow-2xs"
                        >
                          {col}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                    {group.rule}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-brand-gold/45 bg-brand-gold-soft/65 px-3.5 py-2.5 text-xs">
              <div className="flex items-center gap-2 text-brand-navy-deep">
                <ShieldAlert
                  className="h-4 w-4 shrink-0 text-brand-navy"
                  aria-hidden="true"
                />
                <span>
                  <strong>Аудит скрытых утечек:</strong> найдено 1 скрытый лист,
                  3 примечания к ячейкам и ФИО автора в метаданных — будут
                  удалены при экспорте.
                </span>
              </div>
              <Badge variant="emerald" className="text-[11px]">
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                Очистится автоматически
              </Badge>
            </div>
          </TabsContent>

          {/* TAB 3: Reverse deanonymization of AI response */}
          <TabsContent value="restore" className="mt-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-secondary/45 px-3.5 py-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-brand-navy sm:text-sm">
                <Sparkles
                  className="h-4 w-4 text-brand-gold"
                  aria-hidden="true"
                />
                <span>{workbenchDemo.aiInsightTemplate.heading}</span>
              </div>

              <Button
                type="button"
                variant={restoredAi ? "outline" : "default"}
                size="sm"
                onClick={() => setRestoredAi((v) => !v)}
                className="h-8 text-xs"
              >
                {restoredAi
                  ? "Показать ответ ИИ (в масках)"
                  : "Восстановить реальные данные"}
              </Button>
            </div>

            <div className="rounded-xl border border-border bg-background/80 p-4 text-sm leading-relaxed text-foreground">
              <p>
                «У контрагента{" "}
                <span
                  className={cn(
                    "inline-block rounded px-1.5 py-0.5 font-mono text-xs font-semibold transition-colors",
                    restoredAi
                      ? "bg-brand-emerald-soft text-brand-emerald"
                      : "border border-brand-gold/50 bg-brand-gold-soft text-brand-navy-deep",
                  )}
                >
                  {aiClientLabel}
                </span>{" "}
                при выручке{" "}
                <span
                  className={cn(
                    "inline-block rounded px-1.5 py-0.5 font-mono text-xs font-semibold tabular-nums transition-colors",
                    restoredAi
                      ? "bg-brand-emerald-soft text-brand-emerald"
                      : "bg-secondary text-brand-navy",
                  )}
                >
                  {aiRevenueLabel} ₽
                </span>{" "}
                валовая маржа просела до{" "}
                <span className="font-mono font-semibold text-brand-navy">
                  27,0%
                </span>{" "}
                против средней{" "}
                <span className="font-mono font-semibold text-brand-navy">
                  {formatPercent(totalMarginPct)}
                </span>{" "}
                по портфелю. Приведение себестоимости к средней доле вернёт{" "}
                <span
                  className={cn(
                    "inline-block rounded px-1.5 py-0.5 font-mono text-xs font-semibold tabular-nums transition-colors",
                    restoredAi
                      ? "bg-brand-emerald-soft text-brand-emerald"
                      : "bg-secondary text-brand-navy",
                  )}
                >
                  +{aiExcessCostLabel} ₽
                </span>{" "}
                к валовой прибыли за квартал.»
              </p>
            </div>

            <p className="text-xs leading-relaxed text-muted-foreground">
              {workbenchDemo.aiInsightTemplate.note}
            </p>
          </TabsContent>
        </Tabs>
      </div>

      {/* Bottom DevTools / Local status bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-brand-navy-deep px-4 py-2.5 font-mono text-[11px] text-white/80">
        <div className="flex items-center gap-2">
          <Lock className="h-3.5 w-3.5 text-brand-gold" aria-hidden="true" />
          <span>Словарь сессии: только в RAM вкладки</span>
        </div>
        <div className="flex items-center gap-3 text-white/65">
          <span>DevTools Network: 0 req</span>
          <span aria-hidden="true">·</span>
          <span className="text-brand-gold">k = {k.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
