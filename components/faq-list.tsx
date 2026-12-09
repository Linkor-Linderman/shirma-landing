"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faq } from "@/lib/content";

export function FaqList() {
  return (
    <div className="rounded-2xl border border-border bg-card px-6 shadow-[0_1px_2px_rgba(19,40,68,0.04)] sm:px-8">
      <Accordion type="single" collapsible className="w-full">
        {faq.items.map((item, index) => (
          <AccordionItem key={item.question} value={`item-${index}`}>
            <AccordionTrigger>{item.question}</AccordionTrigger>
            <AccordionContent>{item.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
