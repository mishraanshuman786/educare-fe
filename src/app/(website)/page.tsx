import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Users,
  ShieldCheck,
  BriefcaseBusiness,
} from "lucide-react";

const features = [
  {
    title: "Find Courses",
    description: "Explore courses and learning opportunities.",
    icon: BookOpen,
  },
  {
    title: "Connect with Teachers",
    description: "Find teachers who match your learning needs.",
    icon: GraduationCap,
  },
  {
    title: "Career Opportunities",
    description: "Discover opportunities for your professional growth.",
    icon: Users,
  },
];

export default function HomePage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="mx-auto grid min-h-[580px] max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
          <div>
            <p className="mb-5 inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
              Welcome to Educare
            </p>

            <h1 className="max-w-xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Learn, Teach and Grow with Educare
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-muted-foreground">
              Discover learning opportunities, connect with educators and take
              the next step in your career.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/dashboard/login"
                className="inline-flex items-center gap-2 rounded-lg border bg-background px-4 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
              >
                <ShieldCheck className="h-4 w-4" />
                Admin Login
              </Link>

              <Link
                href="/operations/login"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
              >
                <BriefcaseBusiness className="h-4 w-4" />
                Operations Login
              </Link>
            </div>
          </div>

          <div className="hidden items-center justify-center lg:flex">
            <div className="flex h-80 w-80 items-center justify-center rounded-full bg-primary/10">
              <GraduationCap className="h-40 w-40 text-primary" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold">Everything you need to grow</h2>

          <p className="mt-3 text-muted-foreground">
            A platform connecting students, teachers and job seekers.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-2xl border bg-card p-7 transition-shadow hover:shadow-lg"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="text-lg font-semibold">{feature.title}</h3>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

    
    </div>
  );
}
