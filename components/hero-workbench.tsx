"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import {
  ArrowLeftRight,
  Check,
  CheckCircle2,
  FileSpreadsheet,
  GripVertical,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { sheetDemo } from "@/lib/content";
import { cn } from "@/lib/utils";

type SheetTab = "pnl" | "onec" | "ai";

type CellInfo = {
  coord: string;
  formula: string;
};

function formatRub(value: number): string {
  const rounded = Math.round(value);
  return `${String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0")}\u00A0₽`;
}

function formatPercent(value: number): string {
  return `${value.toFixed(1).replace(".", ",")}%`;
}

const COL_HEADERS = ["A", "B", "C", "D", "E", "F"] as const;

export function HeroWorkbench() {
  const [activeSheet, setActiveSheet] = useState<SheetTab>("pnl");
  const [split, setSplit] = useState<number>(50);
  const [isDragging, setIsDragging] = useState(false);
  const [kIndex, setKIndex] = useState(0);
  const [sheet2Masked, setSheet2Masked] = useState(true);
  const [aiRestored, setAiRestored] = useState(false);
  const [activeCell, setActiveCell] = useState<CellInfo>({
    coord: sheetDemo.defaultFormulaCell,
    formula: sheetDemo.defaultFormula,
  });

  const stageRef = useRef<HTMLDivElement>(null);

  const k = sheetDemo.kOptions[kIndex];
  const kLabel = k.toFixed(2);

  // Listen to Hero "Попробовать на демо-P&L" CTA click
  useEffect(() => {
    function handleTryDemo() {
      setActiveSheet("pnl");
      setSplit((prev) => (prev > 40 ? 18 : 65));
      document.getElementById("demo")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    window.addEventListener("shirma:try-demo", handleTryDemo);
    return () => window.removeEventListener("shirma:try-demo", handleTryDemo);
  }, []);

  const computedRows = sheetDemo.rows.map((row) => {
    const revenue = row.qty * row.price;
    const margin = ((revenue - row.cost) / revenue) * 100;
    return {
      ...row,
      revenue,
      margin,
    };
  });

  const totalQty = computedRows.reduce((acc, r) => acc + r.qty, 0);
  const totalRevenue = computedRows.reduce((acc, r) => acc + r.revenue, 0);
  const totalCost = computedRows.reduce((acc, r) => acc + r.cost, 0);
  const totalMargin = ((totalRevenue - totalCost) / totalRevenue) * 100;

  const updateSplitFromClientX = useCallback((clientX: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(0, Math.min(100, pct)));
  }, []);

  function onHandlePointerDown(event: PointerEvent<HTMLDivElement>) {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updateSplitFromClientX(event.clientX);
  }

  function onHandlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!isDragging) return;
    updateSplitFromClientX(event.clientX);
  }

  function onHandlePointerUp(event: PointerEvent<HTMLDivElement>) {
    if (!isDragging) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setIsDragging(false);
  }

  function onSliderKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setSplit((v) => Math.max(0, v - 5));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setSplit((v) => Math.min(100, v + 5));
    } else if (event.key === "Home") {
      event.preventDefault();
      setSplit(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setSplit(100);
    }
  }

  function cycleK() {
    setKIndex((current) => (current + 1) % sheetDemo.kOptions.length);
  }

  function selectOriginalMode() {
    if (activeSheet === "pnl") {
      setSplit(100);
    } else if (activeSheet === "onec") {
      setSheet2Masked(false);
    } else {
      setAiRestored(true);
    }
  }

  function selectShirmaMode() {
    if (activeSheet === "pnl") {
      setSplit(0);
    } else if (activeSheet === "onec") {
      setSheet2Masked(true);
    } else {
      setAiRestored(false);
    }
  }

  const isOriginalActive =
    activeSheet === "pnl"
      ? split >= 95
      : activeSheet === "onec"
        ? !sheet2Masked
        : aiRestored;

  const isShirmaActive =
    activeSheet === "pnl"
      ? split <= 5
      : activeSheet === "onec"
        ? sheet2Masked
        : !aiRestored;

  function switchSheet(tab: SheetTab) {
    setActiveSheet(tab);
    if (tab === "pnl") {
      setActiveCell({
        coord: sheetDemo.defaultFormulaCell,
        formula: sheetDemo.defaultFormula,
      });
    } else if (tab === "onec") {
      setActiveCell({
        coord: "E2",
        formula: "=СУММЕСЛИМН(Реестр!E:E; Реестр!A:A; A2)",
      });
    } else {
      setActiveCell({
        coord: "AI",
        formula: "=SHIRMA_RESTORE(Ответ_ИИ; Словарь_RAM)",
      });
    }
  }

  function renderPnlTable(variant: "original" | "masked") {
    const isMasked = variant === "masked";
    return (
      <table className="w-full min-w-[883px] table-fixed border-collapse text-left">
        <colgroup>
          <col className="w-[38px]" />
          <col className="w-[205px]" />
          <col className="w-[74px]" />
          <col className="w-[122px]" />
          <col className="w-[154px]" />
          <col className="w-[144px]" />
          <col className="w-[146px]" />
        </colgroup>
        <thead>
          {/* Excel column letters A..F */}
          <tr className="h-[28px] border-b border-[#E2E6EA] bg-[#F8F9FA] font-mono text-[11px] font-medium text-[#94A3B8]">
            <th
              scope="col"
              className="border-r border-[#E2E6EA] text-center font-normal"
              aria-label="Номер строки"
            />
            {COL_HEADERS.map((letter) => (
              <th
                key={letter}
                scope="col"
                className="border-r border-[#E2E6EA] text-center font-medium last:border-r-0"
              >
                {letter}
              </th>
            ))}
          </tr>

          {/* Row 1: Column titles */}
          <tr className="h-[38px] border-b border-[#E2E6EA] bg-[#FCFDFF] text-xs font-semibold text-[#111827]">
            <th
              scope="row"
              className="border-r border-[#E2E6EA] bg-[#F8F9FA] text-center font-mono text-[11px] font-normal text-[#94A3B8]"
            >
              1
            </th>
            <th className="border-r border-[#E2E6EA] px-3 whitespace-nowrap">
              Контрагент
            </th>
            <th className="border-r border-[#E2E6EA] px-3 text-right whitespace-nowrap">
              Шт.
            </th>
            <th className="border-r border-[#E2E6EA] px-3 text-right whitespace-nowrap">
              Цена
            </th>
            <th className="border-r border-[#E2E6EA] px-3 text-right whitespace-nowrap">
              Выручка{" "}
              <span className="font-mono text-[10px] font-normal text-[#94A3B8]">
                (=B*C)
              </span>
            </th>
            <th className="border-r border-[#E2E6EA] px-3 text-right whitespace-nowrap">
              Себестоимость
            </th>
            <th className="px-3 text-right whitespace-nowrap">
              Маржа{" "}
              <span className="font-mono text-[10px] font-normal text-[#94A3B8]">
                (=(D-E)/D)
              </span>
            </th>
          </tr>
        </thead>

        <tbody className="bg-white text-[13px]">
          {computedRows.map((row) => {
            const revFormula = `=B${row.rowNum}*C${row.rowNum}`;
            const marginFormula = `=(D${row.rowNum}-E${row.rowNum})/D${row.rowNum}`;
            return (
              <tr
                key={row.rowNum}
                className="h-[46px] border-b border-[#E2E6EA]"
              >
                <th
                  scope="row"
                  className="border-r border-[#E2E6EA] bg-[#F8F9FA] text-center font-mono text-[11px] font-normal text-[#94A3B8]"
                >
                  {row.rowNum}
                </th>

                {/* A: Client */}
                <td
                  className={cn(
                    "border-r border-[#E2E6EA] px-3 whitespace-nowrap",
                    !isMasked ? "text-[#111827] font-medium" : "",
                    activeCell.coord === `A${row.rowNum}` &&
                      "ring-1 ring-inset ring-[#0F764A]",
                  )}
                  onMouseEnter={() =>
                    setActiveCell({
                      coord: `A${row.rowNum}`,
                      formula: isMasked ? row.clientAlias : row.clientRaw,
                    })
                  }
                  onClick={() =>
                    setActiveCell({
                      coord: `A${row.rowNum}`,
                      formula: isMasked ? row.clientAlias : row.clientRaw,
                    })
                  }
                >
                  {isMasked ? (
                    <span className="inline-flex items-center rounded border border-[#BFDBFE] bg-[#EFF6FF] px-2 py-0.5 font-mono text-xs font-medium text-[#1E40AF]">
                      {row.clientAlias}
                    </span>
                  ) : (
                    <span>{row.clientRaw}</span>
                  )}
                </td>

                {/* B: Qty */}
                <td
                  className={cn(
                    "border-r border-[#E2E6EA] px-3 text-right font-mono text-xs tabular-nums whitespace-nowrap text-[#374151]",
                    activeCell.coord === `B${row.rowNum}` &&
                      "ring-1 ring-inset ring-[#0F764A]",
                  )}
                  onMouseEnter={() =>
                    setActiveCell({
                      coord: `B${row.rowNum}`,
                      formula: String(row.qty),
                    })
                  }
                >
                  {row.qty}
                </td>

                {/* C: Price */}
                <td
                  className={cn(
                    "border-r border-[#E2E6EA] px-3 text-right font-mono text-xs tabular-nums whitespace-nowrap",
                    activeCell.coord === `C${row.rowNum}` &&
                      "ring-1 ring-inset ring-[#0F764A]",
                  )}
                  onMouseEnter={() =>
                    setActiveCell({
                      coord: `C${row.rowNum}`,
                      formula: isMasked
                        ? `${Math.round(row.price * k)} (×${kLabel})`
                        : String(row.price),
                    })
                  }
                >
                  {isMasked ? (
                    <span className="inline-flex items-center rounded border border-[#A7F3D0] bg-[#ECFDF5] px-1.5 py-0.5 font-medium text-[#065F46]">
                      {formatRub(row.price * k)}
                    </span>
                  ) : (
                    <span className="text-[#111827]">
                      {formatRub(row.price)}
                    </span>
                  )}
                </td>

                {/* D: Revenue (=B*C) */}
                <td
                  className={cn(
                    "border-r border-[#E2E6EA] px-3 text-right font-mono text-xs tabular-nums whitespace-nowrap cursor-pointer",
                    activeCell.coord === `D${row.rowNum}` &&
                      "ring-1 ring-inset ring-[#0F764A]",
                  )}
                  onMouseEnter={() =>
                    setActiveCell({
                      coord: `D${row.rowNum}`,
                      formula: revFormula,
                    })
                  }
                  onClick={() =>
                    setActiveCell({
                      coord: `D${row.rowNum}`,
                      formula: revFormula,
                    })
                  }
                >
                  {isMasked ? (
                    <span className="inline-flex items-center rounded border border-[#A7F3D0] bg-[#ECFDF5] px-1.5 py-0.5 font-medium text-[#065F46]">
                      {formatRub(row.revenue * k)}
                    </span>
                  ) : (
                    <span className="font-medium text-[#111827]">
                      {formatRub(row.revenue)}
                    </span>
                  )}
                </td>

                {/* E: Cost */}
                <td
                  className={cn(
                    "border-r border-[#E2E6EA] px-3 text-right font-mono text-xs tabular-nums whitespace-nowrap",
                    activeCell.coord === `E${row.rowNum}` &&
                      "ring-1 ring-inset ring-[#0F764A]",
                  )}
                  onMouseEnter={() =>
                    setActiveCell({
                      coord: `E${row.rowNum}`,
                      formula: isMasked
                        ? `${Math.round(row.cost * k)} (×${kLabel})`
                        : String(row.cost),
                    })
                  }
                >
                  {isMasked ? (
                    <span className="inline-flex items-center rounded border border-[#A7F3D0] bg-[#ECFDF5] px-1.5 py-0.5 font-medium text-[#065F46]">
                      {formatRub(row.cost * k)}
                    </span>
                  ) : (
                    <span className="text-[#525B65]">
                      {formatRub(row.cost)}
                    </span>
                  )}
                </td>

                {/* F: Margin (=(D-E)/D) */}
                <td
                  className={cn(
                    "px-3 text-right font-mono text-xs tabular-nums whitespace-nowrap cursor-pointer",
                    activeCell.coord === `F${row.rowNum}` &&
                      "ring-1 ring-inset ring-[#0F764A]",
                  )}
                  onMouseEnter={() =>
                    setActiveCell({
                      coord: `F${row.rowNum}`,
                      formula: marginFormula,
                    })
                  }
                  onClick={() =>
                    setActiveCell({
                      coord: `F${row.rowNum}`,
                      formula: marginFormula,
                    })
                  }
                >
                  {isMasked ? (
                    <span className="inline-flex items-center rounded border border-[#E5E7EB] bg-[#F3F4F6] px-2 py-0.5 font-medium text-[#374151]">
                      {formatPercent(row.margin)}
                    </span>
                  ) : (
                    <span className="font-medium text-[#111827]">
                      {formatPercent(row.margin)}
                    </span>
                  )}
                </td>
              </tr>
            );
          })}

          {/* Row 5: Totals */}
          <tr className="h-[46px] bg-[#F8F9FA] font-semibold">
            <th
              scope="row"
              className="border-r border-[#E2E6EA] bg-[#F8F9FA] text-center font-mono text-[11px] font-normal text-[#94A3B8]"
            >
              5
            </th>
            <td className="border-r border-[#E2E6EA] px-3 text-xs font-semibold text-[#111827] whitespace-nowrap">
              Итого
            </td>
            <td
              className={cn(
                "border-r border-[#E2E6EA] px-3 text-right font-mono text-xs tabular-nums text-[#374151] whitespace-nowrap cursor-pointer",
                activeCell.coord === "B5" && "ring-1 ring-inset ring-[#0F764A]",
              )}
              onMouseEnter={() =>
                setActiveCell({ coord: "B5", formula: "=SUM(B2:B4)" })
              }
              onClick={() =>
                setActiveCell({ coord: "B5", formula: "=SUM(B2:B4)" })
              }
            >
              {totalQty}
            </td>
            <td className="border-r border-[#E2E6EA] px-3 text-right font-mono text-xs text-[#94A3B8] whitespace-nowrap">
              —
            </td>
            <td
              className={cn(
                "border-r border-[#E2E6EA] px-3 text-right font-mono text-xs tabular-nums whitespace-nowrap cursor-pointer",
                activeCell.coord === "D5" && "ring-1 ring-inset ring-[#0F764A]",
              )}
              onMouseEnter={() =>
                setActiveCell({ coord: "D5", formula: "=SUM(D2:D4)" })
              }
              onClick={() =>
                setActiveCell({ coord: "D5", formula: "=SUM(D2:D4)" })
              }
            >
              {isMasked ? (
                <span className="inline-flex items-center rounded border border-[#A7F3D0] bg-[#ECFDF5] px-1.5 py-0.5 font-semibold text-[#065F46]">
                  {formatRub(totalRevenue * k)}
                </span>
              ) : (
                <span className="text-[#111827]">
                  {formatRub(totalRevenue)}
                </span>
              )}
            </td>
            <td
              className={cn(
                "border-r border-[#E2E6EA] px-3 text-right font-mono text-xs tabular-nums whitespace-nowrap cursor-pointer",
                activeCell.coord === "E5" && "ring-1 ring-inset ring-[#0F764A]",
              )}
              onMouseEnter={() =>
                setActiveCell({ coord: "E5", formula: "=SUM(E2:E4)" })
              }
              onClick={() =>
                setActiveCell({ coord: "E5", formula: "=SUM(E2:E4)" })
              }
            >
              {isMasked ? (
                <span className="inline-flex items-center rounded border border-[#A7F3D0] bg-[#ECFDF5] px-1.5 py-0.5 font-semibold text-[#065F46]">
                  {formatRub(totalCost * k)}
                </span>
              ) : (
                <span className="text-[#111827]">{formatRub(totalCost)}</span>
              )}
            </td>
            <td
              className={cn(
                "px-3 text-right font-mono text-xs tabular-nums whitespace-nowrap cursor-pointer",
                activeCell.coord === "F5" && "ring-1 ring-inset ring-[#0F764A]",
              )}
              onMouseEnter={() =>
                setActiveCell({ coord: "F5", formula: "=(D5-E5)/D5" })
              }
              onClick={() =>
                setActiveCell({ coord: "F5", formula: "=(D5-E5)/D5" })
              }
            >
              {isMasked ? (
                <span className="inline-flex items-center rounded border border-[#E5E7EB] bg-[#F3F4F6] px-2 py-0.5 font-semibold text-[#374151]">
                  {formatPercent(totalMargin)}
                </span>
              ) : (
                <span className="text-[#0F764A]">
                  {formatPercent(totalMargin)}
                </span>
              )}
            </td>
          </tr>
        </tbody>
      </table>
    );
  }

  const aiCostMasked = formatRub(833_000 * k);
  const aiPriceMasked = formatRub(14_000 * k);

  return (
    <div
      id="demo"
      className="scroll-mt-20 overflow-hidden rounded-xl border border-[#E2E6EA] bg-white"
    >
      {/* Top Excel Window Toolbar */}
      <div className="flex flex-col gap-3 border-b border-[#E2E6EA] bg-[#F8F9FA] px-3.5 py-2.5 lg:flex-row lg:items-center lg:justify-between">
        {/* Left: filename + fx formula bar */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-2 rounded-md border border-[#E2E6EA] bg-white px-2.5 py-1">
            <FileSpreadsheet
              strokeWidth={1.75}
              className="h-4 w-4 shrink-0 text-[#0F764A]"
              aria-hidden="true"
            />
            <span className="font-mono text-xs font-medium text-[#111827]">
              {sheetDemo.fileName}
            </span>
          </div>

          <div
            className="flex min-w-[210px] items-center overflow-hidden rounded-md border border-[#E2E6EA] bg-white font-mono text-xs"
            aria-label="Строка формул"
          >
            <span className="border-r border-[#E2E6EA] bg-[#F8F9FA] px-2 py-1 text-[11px] font-medium text-[#94A3B8]">
              {activeCell.coord}
            </span>
            <span className="border-r border-[#E2E6EA] px-2 py-1 italic text-[#94A3B8]">
              fx
            </span>
            <span className="truncate px-2.5 py-1 text-[#111827]">
              {activeCell.formula}
            </span>
          </div>
        </div>

        {/* Right: Shirma controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Режим отображения"
            className="inline-flex rounded-lg border border-[#E2E6EA] bg-white p-0.5"
          >
            <button
              type="button"
              onClick={selectOriginalMode}
              className={cn(
                "rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                isOriginalActive
                  ? "bg-[#111827] text-white"
                  : "text-[#525B65] hover:text-[#111827]",
              )}
            >
              Оригинал
            </button>
            <button
              type="button"
              onClick={selectShirmaMode}
              className={cn(
                "rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                isShirmaActive
                  ? "bg-[#0F764A] text-white"
                  : "text-[#525B65] hover:text-[#111827]",
              )}
            >
              Под Ширмой
            </button>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={cycleK}
            className="h-[30px] gap-1.5 border-[#E2E6EA] bg-white px-2.5 font-mono text-xs text-[#111827] hover:border-[#0F764A]/40 hover:bg-[#ECFDF5] hover:text-[#065F46]"
          >
            <RefreshCw
              strokeWidth={1.75}
              className="h-3.5 w-3.5 text-[#0F764A]"
              aria-hidden="true"
            />
            <span>Коэффициент ×{kLabel}</span>
          </Button>
        </div>
      </div>

      {/* SHEET 1: P&L + Interactive Curtain */}
      {activeSheet === "pnl" ? (
        <div>
          {/* Curtain side indicator bar */}
          <div className="flex items-center justify-between gap-2 border-b border-[#E2E6EA] bg-white px-3.5 py-2 text-xs">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 font-mono text-[11px] font-medium transition-opacity",
                split > 4 ? "text-[#111827] opacity-100" : "opacity-35",
              )}
            >
              <span className="h-2 w-2 rounded-full bg-[#111827]" aria-hidden="true" />
              Ваш файл
            </span>

            <span className="inline-flex items-center gap-1.5 text-[11px] text-[#94A3B8]">
              <ArrowLeftRight strokeWidth={1.75} className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Перетащите линию «Ширмы»</span>
              <span className="sm:hidden">Свайп ↔ или «Под Ширмой»</span>
            </span>

            <span
              className={cn(
                "inline-flex items-center gap-1.5 font-mono text-[11px] font-medium transition-opacity",
                split < 96 ? "text-[#065F46] opacity-100" : "opacity-35",
              )}
            >
              Видит ИИ · ×{kLabel}
              <span className="h-2 w-2 rounded-full bg-[#0F764A]" aria-hidden="true" />
            </span>
          </div>

          {/* Spreadsheet Curtain Stage */}
          <div className="overflow-x-auto bg-white">
            <div ref={stageRef} className="relative min-w-[883px] select-none">
              {/* Base layer: Anonymized ("Под Ширмой") */}
              <div aria-label="Обезличенная таблица">{renderPnlTable("masked")}</div>

              {/* Overlay layer: Original ("Ваш файл"), clipped cleanly at split% */}
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-0 bg-white",
                  !isDragging && "transition-[clip-path] duration-200 ease-out",
                )}
                style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
              >
                {renderPnlTable("original")}
              </div>

              {/* Draggable Vertical Curtain Divider */}
              <div
                role="slider"
                tabIndex={0}
                aria-label="Шторка сравнения оригинала и обезличенной таблицы"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(split)}
                onPointerDown={onHandlePointerDown}
                onPointerMove={onHandlePointerMove}
                onPointerUp={onHandlePointerUp}
                onPointerCancel={onHandlePointerUp}
                onKeyDown={onSliderKeyDown}
                style={{ left: `clamp(12px, ${split}%, calc(100% - 12px))` }}
                className={cn(
                  "group absolute inset-y-0 z-20 flex w-7 -translate-x-1/2 cursor-ew-resize touch-none items-center justify-center focus-visible:outline-none",
                  !isDragging && "transition-[left] duration-200 ease-out",
                )}
              >
                {/* 2px vertical line */}
                <div className="h-full w-[2px] bg-[#0F764A]" />

                {/* Center tactile handle */}
                <div className="absolute top-1/2 flex h-9 w-6 -translate-y-1/2 items-center justify-center rounded-md border border-[#0F764A] bg-white text-[#0F764A] transition-colors group-hover:bg-[#ECFDF5] group-focus-visible:ring-2 group-focus-visible:ring-[#0F764A] group-focus-visible:ring-offset-1">
                  <GripVertical
                    strokeWidth={1.75}
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Semantic legend strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E6EA] bg-[#FCFDFF] px-3.5 py-2 text-[11px] text-[#525B65]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded border border-[#BFDBFE] bg-[#EFF6FF] px-2 py-0.5 font-mono text-[11px] text-[#1E40AF]">
                Псевдоним · Контрагент
              </span>
              <span className="inline-flex items-center gap-1.5 rounded border border-[#A7F3D0] bg-[#ECFDF5] px-2 py-0.5 font-mono text-[11px] text-[#065F46]">
                ×{kLabel} · Денежные суммы
              </span>
              <span className="inline-flex items-center gap-1.5 rounded border border-[#E5E7EB] bg-[#F3F4F6] px-2 py-0.5 font-mono text-[11px] text-[#374151]">
                Без изменений · Шт. и Маржа %
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#94A3B8]">
              Наведите на ячейку с формулой, чтобы увидеть fx
            </span>
          </div>
        </div>
      ) : null}

      {/* SHEET 2: 1C Export & XML Hidden Leaks Audit */}
      {activeSheet === "onec" ? (
        <div>
          <div className="overflow-x-auto bg-white">
            <table className="w-full min-w-[760px] table-fixed border-collapse text-left">
              <colgroup>
                <col className="w-[38px]" />
                <col className="w-[185px]" />
                <col className="w-[130px]" />
                <col className="w-[110px]" />
                <col className="w-[210px]" />
                <col className="w-[140px]" />
              </colgroup>
              <thead>
                <tr className="h-[28px] border-b border-[#E2E6EA] bg-[#F8F9FA] font-mono text-[11px] font-medium text-[#94A3B8]">
                  <th className="border-r border-[#E2E6EA]" />
                  {["A", "B", "C", "D", "E"].map((letter) => (
                    <th
                      key={letter}
                      className="border-r border-[#E2E6EA] text-center font-medium last:border-r-0"
                    >
                      {letter}
                    </th>
                  ))}
                </tr>
                <tr className="h-[38px] border-b border-[#E2E6EA] bg-[#FCFDFF] text-xs font-semibold text-[#111827]">
                  <th className="border-r border-[#E2E6EA] bg-[#F8F9FA] text-center font-mono text-[11px] font-normal text-[#94A3B8]">
                    1
                  </th>
                  <th className="border-r border-[#E2E6EA] px-3">Контрагент</th>
                  <th className="border-r border-[#E2E6EA] px-3">ИНН</th>
                  <th className="border-r border-[#E2E6EA] px-3">КПП</th>
                  <th className="border-r border-[#E2E6EA] px-3">Договор</th>
                  <th className="px-3 text-right">Оплата, ₽</th>
                </tr>
              </thead>
              <tbody className="bg-white text-[13px]">
                {sheetDemo.sheet1cRows.map((row) => (
                  <tr
                    key={row.rowNum}
                    className="h-[46px] border-b border-[#E2E6EA]"
                  >
                    <th className="border-r border-[#E2E6EA] bg-[#F8F9FA] text-center font-mono text-[11px] font-normal text-[#94A3B8]">
                      {row.rowNum}
                    </th>
                    <td className="border-r border-[#E2E6EA] px-3 whitespace-nowrap">
                      {sheet2Masked ? (
                        <span className="inline-flex rounded border border-[#BFDBFE] bg-[#EFF6FF] px-2 py-0.5 font-mono text-xs font-medium text-[#1E40AF]">
                          {row.companyAlias}
                        </span>
                      ) : (
                        <span className="font-medium text-[#111827]">
                          {row.companyRaw}
                        </span>
                      )}
                    </td>
                    <td className="border-r border-[#E2E6EA] px-3 font-mono text-xs tabular-nums whitespace-nowrap">
                      {sheet2Masked ? (
                        <span className="inline-flex rounded border border-[#BFDBFE] bg-[#EFF6FF] px-2 py-0.5 text-[#1E40AF]">
                          {row.innAlias}
                        </span>
                      ) : (
                        <span className="text-[#525B65]">{row.innRaw}</span>
                      )}
                    </td>
                    <td className="border-r border-[#E2E6EA] px-3 font-mono text-xs tabular-nums whitespace-nowrap">
                      {sheet2Masked && row.kppAlias !== "—" ? (
                        <span className="inline-flex rounded border border-[#BFDBFE] bg-[#EFF6FF] px-2 py-0.5 text-[#1E40AF]">
                          {row.kppAlias}
                        </span>
                      ) : (
                        <span className="text-[#525B65]">{row.kppRaw}</span>
                      )}
                    </td>
                    <td className="border-r border-[#E2E6EA] px-3 font-mono text-xs whitespace-nowrap">
                      {sheet2Masked ? (
                        <span className="inline-flex rounded border border-[#BFDBFE] bg-[#EFF6FF] px-2 py-0.5 text-[#1E40AF]">
                          {row.contractAlias}
                        </span>
                      ) : (
                        <span className="text-[#525B65]">
                          {row.contractRaw}
                        </span>
                      )}
                    </td>
                    <td className="px-3 text-right font-mono text-xs tabular-nums whitespace-nowrap">
                      {sheet2Masked ? (
                        <span className="inline-flex rounded border border-[#A7F3D0] bg-[#ECFDF5] px-1.5 py-0.5 font-medium text-[#065F46]">
                          {formatRub(row.amount * k)}
                        </span>
                      ) : (
                        <span className="font-medium text-[#111827]">
                          {formatRub(row.amount)}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* XML & Hidden Leaks Mini-Audit Report */}
          <div className="border-t border-[#E2E6EA] bg-[#FCFDFF] p-4">
            <div className="mb-3 flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-wider text-[#525B65]">
              <ShieldCheck
                strokeWidth={1.75}
                className="h-4 w-4 text-[#0F764A]"
                aria-hidden="true"
              />
              <span>Отчёт автоматического XML-аудита скрытых утечек</span>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {sheetDemo.xmlAudit.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col justify-between rounded-lg border border-[#E2E6EA] bg-white px-3 py-2.5"
                >
                  <span className="text-xs text-[#525B65]">{item.label}</span>
                  <div className="mt-1.5 flex items-center gap-1.5 font-mono text-xs font-semibold text-[#065F46]">
                    <CheckCircle2
                      strokeWidth={1.75}
                      className="h-3.5 w-3.5 shrink-0 text-[#0F764A]"
                      aria-hidden="true"
                    />
                    <span>{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {/* SHEET 3: AI Response -> Restored Original */}
      {activeSheet === "ai" ? (
        <div className="bg-white p-5 sm:p-6">
          <div className="flex flex-col gap-3 border-b border-[#E2E6EA] pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E6EA] bg-[#F8F9FA] text-[#0F764A]">
                <Sparkles strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#111827]">
                  {aiRestored
                    ? "Восстановленный ответ для отчёта клиенту"
                    : "Ответ ChatGPT / Claude по обезличенной таблице"}
                </p>
                <p className="font-mono text-[11px] text-[#94A3B8]">
                  {aiRestored
                    ? `Словарь применён локально · суммы разделены на ${kLabel}`
                    : `Входящий текст с псевдонимами и масштабом ×${kLabel}`}
                </p>
              </div>
            </div>

            <Button
              type="button"
              variant={aiRestored ? "outline" : "default"}
              size="sm"
              onClick={() => setAiRestored((prev) => !prev)}
              className="gap-1.5 font-mono text-xs"
            >
              {aiRestored ? (
                <>
                  <RotateCcw strokeWidth={1.75} className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Показать ответ ИИ (в масках)</span>
                </>
              ) : (
                <>
                  <Check strokeWidth={1.75} className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Вернуть реальные данные (÷{kLabel})</span>
                </>
              )}
            </Button>
          </div>

          <div className="mt-5 rounded-xl border border-[#E2E6EA] bg-[#F8F9FA] p-5 text-[15px] leading-relaxed text-[#111827]">
            <p>
              «Основной риск — падение маржи по{" "}
              <span
                className={cn(
                  "inline-flex items-center rounded border px-1.5 py-0.5 font-mono text-[13px] font-medium transition-colors",
                  aiRestored
                    ? "border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46]"
                    : "border-[#BFDBFE] bg-[#EFF6FF] text-[#1E40AF]",
                )}
              >
                {aiRestored ? "ГК «Северсталь-Лог»" : "Client_02"}
              </span>{" "}
              до{" "}
              <span className="inline-flex items-center rounded border border-[#E5E7EB] bg-[#F3F4F6] px-1.5 py-0.5 font-mono text-[13px] font-medium tabular-nums text-[#374151]">
                30,0%
              </span>{" "}
              при расходах{" "}
              <span
                className={cn(
                  "inline-flex items-center rounded border px-1.5 py-0.5 font-mono text-[13px] font-medium tabular-nums transition-colors",
                  aiRestored
                    ? "border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46]"
                    : "border-[#A7F3D0] bg-white text-[#065F46]",
                )}
              >
                {aiRestored ? "833\u00A0000\u00A0₽" : aiCostMasked}
              </span>
              . Рекомендую пересмотреть себестоимость или поднять цену выше{" "}
              <span
                className={cn(
                  "inline-flex items-center rounded border px-1.5 py-0.5 font-mono text-[13px] font-medium tabular-nums transition-colors",
                  aiRestored
                    ? "border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46]"
                    : "border-[#A7F3D0] bg-white text-[#065F46]",
                )}
              >
                {aiRestored ? "14\u00A0000\u00A0₽" : aiPriceMasked}
              </span>
              , как у{" "}
              <span
                className={cn(
                  "inline-flex items-center rounded border px-1.5 py-0.5 font-mono text-[13px] font-medium transition-colors",
                  aiRestored
                    ? "border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46]"
                    : "border-[#BFDBFE] bg-[#EFF6FF] text-[#1E40AF]",
                )}
              >
                {aiRestored ? "ИП Морозов А.В." : "Client_03"}
              </span>{" "}
              (маржа{" "}
              <span className="inline-flex items-center rounded border border-[#E5E7EB] bg-[#F3F4F6] px-1.5 py-0.5 font-mono text-[13px] font-medium tabular-nums text-[#374151]">
                50,0%
              </span>
              ).»
            </p>
          </div>
        </div>
      ) : null}

      {/* Bottom Excel Sheet Tabs Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E6EA] bg-[#F8F9FA] px-2 pt-0">
        <div
          role="tablist"
          aria-label="Листы книги"
          className="flex flex-wrap items-center gap-0.5"
        >
          {[
            { id: "pnl" as const, label: "Лист 1: P&L и маржа" },
            { id: "onec" as const, label: "Лист 2: Выгрузка 1С и XML-аудит" },
            { id: "ai" as const, label: "Лист 3: Ответ ИИ → Оригинал" },
          ].map((tab) => {
            const active = activeSheet === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => switchSheet(tab.id)}
                className={cn(
                  "relative -mt-px border-x border-b border-t-2 px-3.5 py-2.5 text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F764A]",
                  active
                    ? "border-x-[#E2E6EA] border-b-white border-t-[#0F764A] bg-white font-semibold text-[#0F764A]"
                    : "border-transparent bg-transparent font-medium text-[#525B65] hover:bg-[#ECEFF2]/70 hover:text-[#111827]",
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 pr-2 font-mono text-[11px] text-[#94A3B8] lg:flex">
          <span>RAM only</span>
          <span aria-hidden="true">·</span>
          <span>0 B sent</span>
        </div>
      </div>
    </div>
  );
}
