import {
  Users,
  GraduationCap,
  BriefcaseBusiness,
  BookOpen,
  Clock3,
  CheckCircle2,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stats = [
  {
    title: "Total Students",
    value: "0",
    description: "Registered students",
    icon: Users,
  },
  {
    title: "Total Teachers",
    value: "0",
    description: "Registered teachers",
    icon: GraduationCap,
  },
  {
    title: "Job Seekers",
    value: "0",
    description: "Registered job seekers",
    icon: BriefcaseBusiness,
  },
  {
    title: "Total Courses",
    value: "0",
    description: "Available courses",
    icon: BookOpen,
  },
  {
    title: "Pending Verification",
    value: "0",
    description: "Accounts awaiting review",
    icon: Clock3,
  },
  {
    title: "Active Accounts",
    value: "0",
    description: "Currently active accounts",
    icon: CheckCircle2,
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#174735]">
          Dashboard
        </h1>

        <p className="mt-1 text-sm text-[#668174]">
          Welcome to your Educare administration dashboard.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Card
              key={stat.title}
              className="border-[#DCEAE2] bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>

                <div className="rounded-lg bg-[#FFF0E2] p-2 text-[#F77C11]">
                  <Icon className="h-4 w-4" />
                </div>
              </CardHeader>

              <CardContent>
                <div className="text-3xl font-bold">{stat.value}</div>

                <p className="mt-1 text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="border-[#DCEAE2] bg-white shadow-sm transition-shadow hover:shadow-md">
        <CardHeader>
          <CardTitle>Getting started</CardTitle>
        </CardHeader>

        <CardContent>
          <p className="text-sm leading-6 text-muted-foreground">
            Your admin dashboard is ready. Next, configure your course
            categories, courses, subjects, boards, qualifications,
            specializations and experience levels.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
