"use client";

import { Bell, Menu, UserCircle } from "lucide-react";
import { useOperationsAuth } from "@/lib/context/operations-auth-provider";

export function OperationsHeader() {
  const { user, logout } = useOperationsAuth();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#DCEAE2] bg-white px-4 md:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="rounded-lg p-2 text-[#52665D] hover:bg-[#F5FAF7] lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div>
          <h1 className="text-base font-semibold text-[#174735]">
            Operations Panel
          </h1>
          <p className="hidden text-xs text-[#91A49A] sm:block">
            Manage Educare operations
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          className="relative rounded-lg p-2 text-[#52665D] hover:bg-[#F5FAF7]"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
        </button>

        <div className="hidden items-center gap-2 sm:flex">
          <UserCircle className="h-8 w-8 text-[#108960]" />
          <div>
            <p className="text-sm font-semibold text-[#174735]">
              {user?.fullName}
            </p>
            <p className="text-xs text-[#91A49A]">Operations</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void logout()}
          className="rounded-lg border border-[#DCEAE2] px-3 py-2 text-sm font-medium text-[#52665D] transition-colors hover:bg-[#F5FAF7] hover:text-red-600"
        >
          Logout
        </button>
      </div>
    </header>
  );
}