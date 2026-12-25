
"use client";

import Link from "next/link";
import {
  Users,
  UserCheck,
  CalendarCheck,
  CreditCard,
  IndianRupee,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Plus,
  Eye,
  ClipboardList,
  Bell,
  CheckCircle2,
  CircleAlert,
  BookOpen,
  TrendingUp,
} from "lucide-react";

import { useOperationsAuth } from "@/lib/context/operations-auth-provider";

const stats = [
  {
    title: "Total Tuition Leads",
    value: "1,284",
    change: "+12.8%",
    trend: "up",
    description: "Compared to last month",
    icon: Users,
    color: "blue",
    href: "/operations/dashboard/leads",
  },
  {
    title: "Available Leads",
    value: "186",
    change: "+8.2%",
    trend: "up",
    description: "Ready for assignment",
    icon: UserCheck,
    color: "green",
    href: "/operations/dashboard/leads/available",
  },
  {
    title: "Demo Scheduled",
    value: "94",
    change: "+5.4%",
    trend: "up",
    description: "Currently scheduled",
    icon: CalendarCheck,
    color: "orange",
    href: "/operations/dashboard/leads/on-demo",
  },
  {
    title: "Pending Payments",
    value: "₹48,500",
    change: "-3.2%",
    trend: "down",
    description: "Awaiting confirmation",
    icon: IndianRupee,
    color: "purple",
    href: "/operations/dashboard/payments/confirmed",
  },
];

const leadStatuses = [
  { label: "Available", count: 186, color: "bg-blue-500", percentage: 35 },
  { label: "Assigned", count: 142, color: "bg-[#108960]", percentage: 27 },
  { label: "On Demo", count: 94, color: "bg-[#F77C11]", percentage: 18 },
  { label: "On Hold", count: 48, color: "bg-yellow-500", percentage: 9 },
  { label: "Closed", count: 36, color: "bg-purple-500", percentage: 7 },
  { label: "Other", count: 21, color: "bg-gray-400", percentage: 4 },
];

const weeklyLeads = [
  { day: "Mon", leads: 32 },
  { day: "Tue", leads: 48 },
  { day: "Wed", leads: 40 },
  { day: "Thu", leads: 65 },
  { day: "Fri", leads: 52 },
  { day: "Sat", leads: 78 },
  { day: "Sun", leads: 58 },
];

const recentLeads = [
  {
    name: "Aarav Sharma",
    subject: "Mathematics",
    location: "Noida, Sector 62",
    date: "Today, 10:30 AM",
    status: "Available",
    statusColor: "blue",
  },
  {
    name: "Priya Verma",
    subject: "Physics",
    location: "Delhi, Rohini",
    date: "Today, 09:45 AM",
    status: "On Demo",
    statusColor: "orange",
  },
  {
    name: "Rahul Singh",
    subject: "Chemistry",
    location: "Ghaziabad",
    date: "Yesterday",
    status: "Assigned",
    statusColor: "green",
  },
  {
    name: "Ananya Gupta",
    subject: "English",
    location: "Noida, Sector 18",
    date: "Yesterday",
    status: "On Hold",
    statusColor: "yellow",
  },
];

const activities = [
  {
    title: "New tuition lead received",
    description: "A new Mathematics inquiry was submitted.",
    time: "10 minutes ago",
    icon: Users,
    color: "blue",
  },
  {
    title: "Demo scheduled",
    description: "A demo has been scheduled for Priya Verma.",
    time: "35 minutes ago",
    icon: CalendarCheck,
    color: "orange",
  },
  {
    title: "Payment confirmed",
    description: "A payment of ₹2,500 was confirmed.",
    time: "1 hour ago",
    icon: CheckCircle2,
    color: "green",
  },
  {
    title: "New inquiry received",
    description: "A new teacher requirement was submitted.",
    time: "2 hours ago",
    icon: ClipboardList,
    color: "purple",
  },
];

const quickActions = [
  {
    title: "All Tuition Leads",
    description: "View and manage leads",
    icon: Users,
    href: "/operations/dashboard/leads",
  },
  {
    title: "Set Payments",
    description: "Manage payment records",
    icon: CreditCard,
    href: "/operations/dashboard/payments/set",
  },
  {
    title: "Demo Verifications",
    description: "Review pending demos",
    icon: CheckCircle2,
    href: "/operations/dashboard/verifications/demos",
  },
  {
    title: "User Management",
    description: "Manage platform users",
    icon: UserCheck,
    href: "/operations/dashboard/users",
  },
];

const colorStyles: Record<string, string> = {
  blue: "bg-blue-50 text-blue-600",
  green: "bg-[#108960]/10 text-[#108960]",
  orange: "bg-orange-50 text-[#F77C11]",
  purple: "bg-purple-50 text-purple-600",
  yellow: "bg-yellow-50 text-yellow-600",
};

const statusStyles: Record<string, string> = {
  Available: "bg-blue-50 text-blue-700",
  "On Demo": "bg-orange-50 text-orange-700",
  Assigned: "bg-[#108960]/10 text-[#108960]",
  "On Hold": "bg-yellow-50 text-yellow-700",
};

export default function OperationsDashboardPage() {
  const { user } = useOperationsAuth();

  const maxLeads = Math.max(...weeklyLeads.map((item) => item.leads));

  return (
    <div className="space-y-6">
      {/* Welcome section */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-[#DCEAE2] bg-white p-5 md:flex-row md:items-center md:p-6">
        <div>
          <p className="text-sm font-medium text-[#108960]">
            Operations Overview
          </p>
          <h1 className="mt-1 text-2xl font-bold text-[#174735]">
            Welcome back, {user?.fullName?.split(" ")[0] || "User"}!
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Here&apos;s what&apos;s happening across Educare today.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/operations/dashboard/leads/assign"
            className="inline-flex items-center gap-2 rounded-lg bg-[#108960] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#0c7550]"
          >
            <Plus className="h-4 w-4" />
            Assign Lead
          </Link>

          <Link
            href="/operations/dashboard/leads"
            className="inline-flex items-center gap-2 rounded-lg border border-[#DCEAE2] px-4 py-2.5 text-sm font-medium text-[#174735] transition hover:bg-[#F5FAF7]"
          >
            <Eye className="h-4 w-4" />
            View Leads
          </Link>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Link
              key={stat.title}
              href={stat.href}
              className="rounded-xl border border-[#DCEAE2] bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${colorStyles[stat.color]}`}>
                  <Icon className="h-5 w-5" />
                </div>

                <span
                  className={`inline-flex items-center gap-1 text-xs font-semibold ${
                    stat.trend === "up" ? "text-[#108960]" : "text-red-500"
                  }`}
                >
                  {stat.trend === "up" ? (
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  ) : (
                    <ArrowDownRight className="h-3.5 w-3.5" />
                  )}
                  {stat.change}
                </span>
              </div>

              <p className="mt-4 text-sm font-medium text-gray-500">
                {stat.title}
              </p>

              <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#174735]">
                {stat.value}
              </h2>

              <p className="mt-1 text-xs text-gray-400">
                {stat.description}
              </p>
            </Link>
          );
        })}
      </section>

      {/* Charts */}
      <section className="grid gap-6 xl:grid-cols-3">
        {/* Weekly leads chart */}
        <div className="rounded-xl border border-[#DCEAE2] bg-white p-5 xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-[#174735]">
                Tuition Leads Overview
              </h2>
              <p className="mt-1 text-xs text-gray-400">
                Weekly lead activity
              </p>
            </div>

            <span className="rounded-lg bg-[#F5FAF7] px-3 py-2 text-xs font-medium text-[#52665D]">
              This Week
            </span>
          </div>

          <div className="mt-7 flex h-52 items-end justify-between gap-3 border-b border-[#DCEAE2] px-2">
            {weeklyLeads.map((item) => (
              <div
                key={item.day}
                className="flex h-full flex-1 flex-col items-center justify-end gap-2"
              >
                <span className="text-xs font-semibold text-[#52665D]">
                  {item.leads}
                </span>

                <div
                  className="w-full max-w-12 rounded-t-md bg-[#108960]/80 transition-all hover:bg-[#108960]"
                  style={{
                    height: `${(item.leads / maxLeads) * 75}%`,
                  }}
                />

                <span className="text-xs text-gray-400">{item.day}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#108960]" />
            <span className="text-xs text-gray-500">New leads received</span>
          </div>
        </div>

        {/* Lead status */}
        <div className="rounded-xl border border-[#DCEAE2] bg-white p-5">
          <div>
            <h2 className="font-semibold text-[#174735]">
              Lead Status Breakdown
            </h2>
            <p className="mt-1 text-xs text-gray-400">
              Current lead distribution
            </p>
          </div>

          <div className="mt-6 space-y-5">
            {leadStatuses.map((status) => (
              <div key={status.label}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm text-[#52665D]">
                    {status.label}
                  </span>
                  <span className="text-sm font-semibold text-[#174735]">
                    {status.count}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-[#F1F5F2]">
                  <div
                    className={`h-full rounded-full ${status.color}`}
                    style={{ width: `${status.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/operations/dashboard/leads"
            className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-[#108960] hover:underline"
          >
            View all leads
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Payment and quick actions */}
      <section className="grid gap-6 xl:grid-cols-3">
        <div className="rounded-xl border border-[#DCEAE2] bg-white p-5 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-[#174735]">
                Payment Overview
              </h2>
              <p className="mt-1 text-xs text-gray-400">
                Summary of payment activity
              </p>
            </div>

            <Link
              href="/operations/dashboard/payments/history"
              className="text-sm font-medium text-[#108960] hover:underline"
            >
              View history
            </Link>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-[#F5FAF7] p-4">
              <p className="text-xs text-gray-500">Total Collected</p>
              <h3 className="mt-2 text-xl font-bold text-[#174735]">
                ₹2,84,500
              </h3>
              <p className="mt-1 text-xs text-[#108960]">
                This month
              </p>
            </div>

            <div className="rounded-xl bg-orange-50 p-4">
              <p className="text-xs text-gray-500">Pending Payments</p>
              <h3 className="mt-2 text-xl font-bold text-[#174735]">
                ₹48,500
              </h3>
              <p className="mt-1 text-xs text-[#F77C11]">
                24 transactions
              </p>
            </div>

            <div className="rounded-xl bg-blue-50 p-4">
              <p className="text-xs text-gray-500">Confirmed Payments</p>
              <h3 className="mt-2 text-xl font-bold text-[#174735]">
                ₹1,92,000
              </h3>
              <p className="mt-1 text-xs text-blue-600">
                86 transactions
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCEAE2] pt-5">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Clock className="h-4 w-4 text-[#F77C11]" />
              12 payments awaiting verification
            </div>

            <Link
              href="/operations/dashboard/payments/confirmed"
              className="text-sm font-semibold text-[#108960] hover:underline"
            >
              Review payments
            </Link>
          </div>
        </div>

        {/* Quick actions */}
        <div className="rounded-xl border border-[#DCEAE2] bg-white p-5">
          <h2 className="font-semibold text-[#174735]">Quick Actions</h2>
          <p className="mt-1 text-xs text-gray-400">
            Frequently used sections
          </p>

          <div className="mt-5 space-y-2">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  key={action.title}
                  href={action.href}
                  className="flex items-center gap-3 rounded-lg border border-transparent p-3 transition hover:border-[#DCEAE2] hover:bg-[#F5FAF7]"
                >
                  <div className="rounded-lg bg-[#108960]/10 p-2.5 text-[#108960]">
                    <Icon className="h-4 w-4" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#174735]">
                      {action.title}
                    </p>
                    <p className="mt-0.5 text-xs text-gray-400">
                      {action.description}
                    </p>
                  </div>

                  <ArrowUpRight className="h-4 w-4 text-gray-400" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent leads and activity */}
      <section className="grid gap-6 xl:grid-cols-3">
        {/* Recent leads */}
        <div className="overflow-hidden rounded-xl border border-[#DCEAE2] bg-white xl:col-span-2">
          <div className="flex items-center justify-between border-b border-[#DCEAE2] p-5">
            <div>
              <h2 className="font-semibold text-[#174735]">
                Recent Tuition Leads
              </h2>
              <p className="mt-1 text-xs text-gray-400">
                Latest inquiries received
              </p>
            </div>

            <Link
              href="/operations/dashboard/leads"
              className="text-sm font-semibold text-[#108960] hover:underline"
            >
              View all
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead className="bg-[#F8FBF9] text-xs text-gray-500">
                <tr>
                  <th className="px-5 py-3 font-medium">Student</th>
                  <th className="px-5 py-3 font-medium">Subject</th>
                  <th className="px-5 py-3 font-medium">Location</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Received</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#DCEAE2]">
                {recentLeads.map((lead) => (
                  <tr
                    key={lead.name}
                    className="transition hover:bg-[#F8FBF9]"
                  >
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-[#174735]">
                        {lead.name}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-500">
                      {lead.subject}
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-500">
                      {lead.location}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                          statusStyles[lead.status]
                        }`}
                      >
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs text-gray-400">
                      {lead.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent activity */}
        <div className="rounded-xl border border-[#DCEAE2] bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-[#174735]">
                Recent Activity
              </h2>
              <p className="mt-1 text-xs text-gray-400">
                Latest platform updates
              </p>
            </div>

            <button
              type="button"
              aria-label="More activity options"
              className="rounded-lg p-2 text-gray-400 hover:bg-[#F5FAF7]"
            >
              <MoreHorizontal className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-5 space-y-5">
            {activities.map((activity, index) => {
              const Icon = activity.icon;

              return (
                <div key={activity.title} className="flex gap-3">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                      colorStyles[activity.color]
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#174735]">
                      {activity.title}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      {activity.description}
                    </p>
                    <p className="mt-1 text-[11px] text-gray-400">
                      {activity.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom information */}
      <section className="flex flex-col gap-3 rounded-xl border border-[#DCEAE2] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-orange-50 p-2.5 text-[#F77C11]">
            <Bell className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#174735]">
              Operations notifications
            </p>
            <p className="text-xs text-gray-500">
              You have 8 items that may require your attention.
            </p>
          </div>
        </div>

        <Link
          href="/operations/dashboard/payments/confirmed"
          className="text-sm font-semibold text-[#108960] hover:underline"
        >
          Review pending items
        </Link>
      </section>
    </div>
  );
}
