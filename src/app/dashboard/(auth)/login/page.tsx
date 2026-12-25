import { Suspense } from "react";

import { AdminLoginForm } from "@/features/admin-panel/auth/components/admin-login-form";
import { LoadingScreen } from "@/components/shared/loading-screen";

export default function DashboardLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5FAF7] px-4 py-10">
      <Suspense fallback={<LoadingScreen />}>
        <AdminLoginForm />
      </Suspense>
    </main>
  );
}