"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { adminNavigation } from "../admin/admin-navigation";

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-[#DCEAE2] bg-white md:flex">
      {/* Brand */}
      <div className="flex h-16 items-center gap-3 border-b border-[#DCEAE2] px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F77C11] text-lg font-bold text-white">
          E
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-tight">Educare</h1>
          <p className="text-xs text-muted-foreground">Administration</p>
        </div>
      </div>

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
        <p className="text-xs text-muted-foreground">
          Educare Admin Panel
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Version 1.0.0
        </p>
      </div>
    </aside>
  );
}