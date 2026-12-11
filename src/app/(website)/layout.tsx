import Link from "next/link";

export default function WebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="sticky top-0 z-40 border-b bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
          <Link href="/" className="text-xl font-bold text-primary">
            Educare
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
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

          <Link
            href="/dashboard/login"
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Admin Login
          </Link>
        </div>
      </header>

      <main className="min-h-[calc(100vh-64px)]">
        {children}
      </main>

      <footer className="border-t bg-white py-8">
        <div className="mx-auto max-w-7xl px-5 text-sm text-muted-foreground">
         © 2026 Educare. All rights reserved.
        </div>
      </footer>
    </>
  );
}