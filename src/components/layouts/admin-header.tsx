
"use client";

import { useRouter } from "next/navigation";
import { Bell, LogOut } from "lucide-react";

import { useAdminAuth } from "@/lib/context/admin-auth-provider";
import { AdminMobileSidebar } from "./admin-mobile-sidebar";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuGroup,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function AdminHeader() {
  const router = useRouter();
  const { user, logout } = useAdminAuth();

  const initials =
    user?.fullName
      ?.trim()
      .split(/\s+/)
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "AD";

  return (
    <header className="flex h-16 items-center justify-between border-b border-[#DCEAE2] bg-white px-4 md:px-8">
      <div className="flex items-center gap-3">
        <AdminMobileSidebar />

        <div>
          <p className="text-sm font-semibold text-[#174735]">
            Admin Dashboard
          </p>
          <p className="hidden text-xs text-[#668174] sm:block">
            Manage your Educare platform
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="text-[#174735]"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger
            className="flex items-center gap-2 rounded-md px-2 py-1.5 outline-none hover:bg-[#F5FAF7] focus-visible:ring-2 focus-visible:ring-[#F77C11]"
          >
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-[#FFF0E2] font-semibold text-[#F77C11]">
                {initials}
              </AvatarFallback>
            </Avatar>

            <span className="hidden text-sm font-medium text-[#174735] sm:block">
              {user?.fullName || "Administrator"}
            </span>
          </DropdownMenuTrigger>

         <DropdownMenuContent align="end"  className="w-56 mt-1 -mr-5">
  <DropdownMenuGroup>
    <DropdownMenuLabel>
      <div className="flex flex-col">
        <span className="font-semibold text-[#174735]">
          {user?.fullName || "Administrator"}
        </span>

        <span className="text-xs font-normal text-[#668174]">
          {user?.email}
        </span>
      </div>
    </DropdownMenuLabel>
  </DropdownMenuGroup>

  <DropdownMenuSeparator />

  <DropdownMenuItem
    onClick={() => router.push("/dashboard/profile")}
    className="cursor-pointer"
  >
    Profile
  </DropdownMenuItem>

  <DropdownMenuSeparator />

  <DropdownMenuItem
    onClick={logout}
    className="cursor-pointer text-red-600 focus:bg-red-50 focus:text-red-600"
  >
    <LogOut className="mr-2 h-4 w-4" />
    Logout
  </DropdownMenuItem>
</DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
