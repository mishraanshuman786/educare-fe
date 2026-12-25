"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Users,
  UserPlus,
  UserCheck,
  CircleDollarSign,
  CreditCard,
  Bell,
  History,
  ShieldCheck,
  Search,
  ClipboardCheck,
  FileText,
  MapPin,
  Ban,
  ChevronDown,
  ChevronRight,
  LayoutDashboard,
} from "lucide-react";

type NavItem = {
  label: string;
  href?: string;
  icon?: React.ElementType;
  children?: NavItem[];
};

type NavGroup = {
  title: string;
  items: NavItem[];
};

const navigation: NavGroup[] = [
  {
    title: "Tuition Leads",
    items: [
      { label: "Assign", href: "/operations/dashboard/leads/assign", icon: UserPlus },
      { label: "All Leads", href: "/operations/dashboard/leads/all", icon: Users },
      { label: "Available", href: "/operations/dashboard/leads/available", icon: UserCheck },
      { label: "On Demo", href: "/operations/dashboard/leads/on-demo", icon: ClipboardCheck },
      { label: "On Hold", href: "/operations/dashboard/leads/on-hold" },
      { label: "Declined", href: "/operations/dashboard/leads/declined" },
      { label: "Cancelled", href: "/operations/dashboard/leads/cancelled" },
      { label: "Closed", href: "/operations/dashboard/leads/closed" },
    ],
  },
  {
    title: "Payments",
    items: [
      { label: "Set Payment", href: "/operations/dashboard/payments/set", icon: CircleDollarSign },
      { label: "Confirmed", href: "/operations/dashboard/payments/confirmed", icon: CreditCard },
      {
        label: "Payment Alerts",
        icon: Bell,
        children: [
          { label: "One Time", href: "/operations/dashboard/payments/alerts/one-time" },
          { label: "Regular", href: "/operations/dashboard/payments/alerts/regular" },
        ],
      },
      {
        label: "Paid",
        icon: CreditCard,
        children: [
          { label: "One Time", href: "/operations/dashboard/payments/paid/one-time" },
          { label: "Regular", href: "/operations/dashboard/payments/paid/regular" },
        ],
      },
      { label: "Payment History", href: "/operations/dashboard/payments/history", icon: History },
    ],
  },
  {
    title: "Verification & Lookup",
    items: [
      { label: "Demo Verifications", href: "/operations/dashboard/verifications/demos", icon: ShieldCheck },
      { label: "Inquiries & Requirements", href: "/operations/dashboard/inquiries", icon: FileText },
      { label: "Universal Lookup", href: "/operations/dashboard/lookup", icon: Search },
      { label: "User History", href: "/operations/dashboard/users/history", icon: History },
      { label: "User Management", href: "/operations/dashboard/users", icon: Users },
    ],
  },
  {
    title: "Platform & Growth",
    items: [
      { label: "Leads on Sale", href: "/operations/dashboard/leads-on-sale", icon: CircleDollarSign },
      { label: "Blogs & Articles", href: "/operations/dashboard/blogs", icon: FileText },
      { label: "Fee Structures", href: "/operations/dashboard/fee-structures", icon: CreditCard },
      {
        label: "City Pages",
        icon: MapPin,
        children: [
          {
            label: "City Landing Pages Management",
            href: "/operations/dashboard/city-pages",
          },
        ],
      },
      { label: "Blacklist", href: "/operations/dashboard/blacklist", icon: Ban },
    ],
  },
];

function SidebarItem({
  item,
  pathname,
}: {
  item: NavItem;
  pathname: string;
}) {
  const hasChildren = Boolean(item.children?.length);
  const isChildActive = item.children?.some(
    (child) => child.href === pathname,
  );

  const [isOpen, setIsOpen] = useState(Boolean(isChildActive));
  const isActive = item.href === pathname;
  const Icon = item.icon;

  if (hasChildren) {
    return (
      <div>
        <button
          type="button"
          onClick={() => setIsOpen((previous) => !previous)}
          className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
            isChildActive
              ? "bg-[#108960]/10 font-medium text-[#108960]"
              : "text-[#52665D] hover:bg-[#F5FAF7] hover:text-[#108960]"
          }`}
        >
          <span className="flex items-center gap-3">
            {Icon && <Icon className="h-4 w-4 shrink-0" />}
            {item.label}
          </span>

          {isOpen ? (
            <ChevronDown className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          )}
        </button>

        {isOpen && (
          <div className="ml-5 mt-1 space-y-1 border-l border-[#DCEAE2] pl-3">
            {item.children?.map((child) => (
              <Link
                key={child.href}
                href={child.href!}
                className={`block rounded-lg px-3 py-2 text-xs transition-colors ${
                  pathname === child.href
                    ? "bg-[#108960]/10 font-semibold text-[#108960]"
                    : "text-[#64776E] hover:bg-[#F5FAF7] hover:text-[#108960]"
                }`}
              >
                {child.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href!}
      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
        isActive
          ? "bg-[#108960]/10 font-semibold text-[#108960]"
          : "text-[#52665D] hover:bg-[#F5FAF7] hover:text-[#108960]"
      }`}
    >
      {Icon && <Icon className="h-4 w-4 shrink-0" />}
      {item.label}
    </Link>
  );
}

export function OperationsSidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen w-[260px] shrink-0 flex-col border-r border-[#DCEAE2] bg-white lg:flex">
      {/* Logo */}
      <div className="flex h-16 shrink-0 items-center border-b border-[#DCEAE2] px-6">
        <Link
          href="/operations/dashboard"
          className="flex items-center gap-2 text-xl font-bold text-[#108960]"
        >
          <LayoutDashboard className="h-6 w-6" />
          Educare
          <span className="text-xs font-medium text-[#F77C11]">
            Operations
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
        <Link
          href="/operations/dashboard"
          className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
            pathname === "/operations/dashboard"
              ? "bg-[#108960]/10 text-[#108960]"
              : "text-[#52665D] hover:bg-[#F5FAF7]"
          }`}
        >
          <LayoutDashboard className="h-4 w-4" />
          Dashboard
        </Link>

        {navigation.map((group) => (
          <div key={group.title}>
            <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-wider text-[#91A49A]">
              {group.title}
            </p>

            <div className="space-y-1">
              {group.items.map((item) => (
                <SidebarItem
                  key={item.label}
                  item={item}
                  pathname={pathname}
                />
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-[#DCEAE2] p-4">
        <p className="text-xs text-[#91A49A]">Educare Operations Panel</p>
      </div>
    </aside>
  );
}