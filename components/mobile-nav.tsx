"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NetworkStatusPill } from "@/components/network-status";
import { Button } from "@/components/ui/button";
import { navLinks } from "@/lib/content";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={open ? "Закрыть меню" : "Открыть меню"}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? (
          <X strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Menu strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
        )}
      </Button>

      {open ? (
        <nav
          id="mobile-nav-panel"
          aria-label="Мобильная навигация"
          className="absolute inset-x-0 top-full border-b border-[#E2E6EA] bg-white px-4 py-3"
        >
          <div className="mb-2.5 pb-2.5 border-b border-[#E2E6EA]">
            <NetworkStatusPill />
          </div>
          <ul className="flex flex-col gap-0.5">
            {navLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-[#111827] transition-colors hover:bg-[#F8F9FA] hover:text-[#0F764A]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </div>
  );
}
