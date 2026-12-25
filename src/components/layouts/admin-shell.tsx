import { AdminSidebar } from "./admin-sidebar";
import { AdminHeader } from "./admin-header";

import { AdminGuard } from "@/features/admin-panel/auth/components/admin-guard";

export function AdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminGuard>
      <div className="flex min-h-screen bg-[#F5FAF7]">
        <AdminSidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          <AdminHeader />

          <main className="flex-1 overflow-x-hidden p-4 md:p-8">
            {children}
          </main>
        </div>
      </div>
    </AdminGuard>
  );
}