
"use client";

import {
  Mail,
  Phone,
  ShieldCheck,
  UserRound,
  CalendarDays,
} from "lucide-react";

import { useAdminAuth } from "@/lib/context/admin-auth-provider";

export default function ProfilePage() {
  const { user } = useAdminAuth();

  if (!user) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <p className="text-sm text-[#668174]">
          Loading profile...
        </p>
      </div>
    );
  }

  const initials = user.fullName
    ?.split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const profileDetails = [
    {
      label: "Full Name",
      value: user.fullName,
      icon: UserRound,
    },
    {
      label: "Email Address",
      value: user.email,
      icon: Mail,
    },
    {
      label: "Mobile Number",
      value: user.mobile || "Not provided",
      icon: Phone,
    },
    {
      label: "Account Role",
      value: user.role,
      icon: ShieldCheck,
    },
    {
      label: "Account Status",
      value: user.status,
      icon: CalendarDays,
    },
  ];

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-[#174735]">
          My Profile
        </h1>
        <p className="mt-1 text-sm text-[#668174]">
          View your account information and administrator details.
        </p>
      </div>

      {/* Profile Overview */}
      <div className="rounded-2xl border border-[#DCEAE2] bg-white p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#EAF3EE] text-2xl font-bold text-[#108960]">
            {initials || "A"}
          </div>

          <div className="min-w-0">
            <h2 className="text-xl font-semibold text-[#174735]">
              {user.fullName}
            </h2>

            <p className="mt-1 break-all text-sm text-[#668174]">
              {user.email}
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              <span className="rounded-full bg-[#FFF0E2] px-3 py-1 text-xs font-semibold text-[#C7650B]">
                {user.role}
              </span>

              <span className="rounded-full bg-[#EAF5EF] px-3 py-1 text-xs font-semibold text-[#108960]">
                {user.status}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Account Information */}
      <div className="rounded-2xl border border-[#DCEAE2] bg-white p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-[#174735]">
            Account Information
          </h2>
          <p className="mt-1 text-sm text-[#668174]">
            Your registered administrator details.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {profileDetails.map((detail) => {
            const Icon = detail.icon;

            return (
              <div
                key={detail.label}
                className="flex min-w-0 items-start gap-3 rounded-xl border border-[#E7F0EA] p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5FAF7] text-[#108960]">
                  <Icon className="h-5 w-5" />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#668174]">
                    {detail.label}
                  </p>
                  <p className="mt-1 break-words text-sm font-semibold text-[#174735]">
                    {detail.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Security Information */}
      <div className="rounded-2xl border border-[#DCEAE2] bg-white p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF5EF] text-[#108960]">
            <ShieldCheck className="h-5 w-5" />
          </div>

          <div>
            <h2 className="font-semibold text-[#174735]">
              Account Security
            </h2>
            <p className="mt-1 text-sm leading-6 text-[#668174]">
              Your account is protected by administrator
              authentication. Profile editing and password
              management can be enabled once the corresponding
              backend endpoints are available.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
