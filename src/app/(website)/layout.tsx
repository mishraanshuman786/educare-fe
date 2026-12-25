import { BriefcaseBusiness, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function WebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="sticky top-0 z-40 border-b bg-white">
        <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
          <Link href="/" className="text-xl font-bold text-primary">
            Educare
          </Link>

          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
            <Link href="/courses" className="hover:text-primary">
              Courses
            </Link>
            <Link href="/about" className="hover:text-primary">
              About
            </Link>
            <Link href="/contact" className="hover:text-primary">
              Contact
            </Link>
          </nav>

          <div className="flex gap-2">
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
      </header>

      <main className="min-h-[calc(100vh-64px)]">{children}</main>

      <footer className="border-t bg-white py-8">
        <div className="mx-auto max-w-7xl px-5 text-sm text-muted-foreground">
          © 2026 Educare. All rights reserved.
        </div>
      </footer>
    </>
  );
}