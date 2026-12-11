import {
  LayoutDashboard,
  BookOpen,
  GraduationCap,
  Users,
  Settings,
  Layers,
  ClipboardList,
} from "lucide-react";

export const adminNavigation = [
  {
    title: "Overview",
    items: [
      {
        label: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "Management",
    items: [
      {
        label: "Categories",
        href: "/dashboard/categories",
        icon: Layers,
      },
      {
        label: "Courses",
        href: "/dashboard/courses",
        icon: BookOpen,
      },
      {
        label: "Subjects",
        href: "/dashboard/subjects",
        icon: GraduationCap,
      },
      {
        label: "Students",
        href: "/dashboard/students",
        icon: Users,
      },
      {
        label: "Teachers",
        href: "/dashboard/teachers",
        icon: ClipboardList,
      },
    ],
  },
  {
    title: "System",
    items: [
      {
        label: "Settings",
        href: "/dashboard/settings",
        icon: Settings,
      },
    ],
  },
] as const;