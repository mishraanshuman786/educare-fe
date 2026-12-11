"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";
import { adminNavigation } from "../admin/admin-navigation";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

export function AdminMobileSidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          type="button"
          aria-label="Open navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCEAE2] bg-white text-[#174735] transition hover:bg-[#EAF3EE]"
        >
          <Menu className="h-5 w-5" />
        </SheetTrigger>

        <SheetContent
          side="left"
          showCloseButton={false}
          className="flex w-[280px] flex-col gap-0 border-r border-[#DCEAE2] bg-white p-0"
        >
          {/* Header */}
          <SheetHeader className="flex h-16 flex-row items-center justify-between border-b border-[#DCEAE2] px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F77C11] text-lg font-bold text-white">
                E
              </div>

              <div className="text-left">
                <SheetTitle className="text-lg font-bold text-[#174735]">
                  Educare
                </SheetTitle>
                <p className="text-xs text-muted-foreground">Administration</p>
              </div>
            </div>

            <SheetClose
              type="button"
              aria-label="Close navigation menu"
              className="rounded-lg p-2 text-[#527363] hover:bg-[#EAF3EE]"
            >
              <X className="h-5 w-5" />
            </SheetClose>
          </SheetHeader>

          {/* Navigation */}
          <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-6">
            {adminNavigation.map((group) => (
              <div key={group.title}>
                <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {group.title}
                </p>

                <div className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;

                    const active =
                      pathname === item.href ||
                      (item.href !== "/dashboard" &&
                        pathname.startsWith(`${item.href}/`));

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                          active
                            ? "bg-[#108960] text-white shadow-sm"
                            : "text-[#527363] hover:bg-[#FFF0E2] hover:text-[#F77C11]",
                        )}
                      >
                        <Icon className="h-4 w-4" />
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          {/* Footer */}
          <div className="border-t border-[#DCEAE2] p-4">
            <p className="text-xs text-muted-foreground">Educare Admin Panel</p>
            <p className="mt-1 text-xs text-muted-foreground">Version 1.0.0</p>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
