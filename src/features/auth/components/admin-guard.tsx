"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

import { useAdminAuth } from "@/lib/context/admin-auth-provider";
import { LoadingScreen } from "@/components/shared/loading-screen";

export function AdminGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isLoading, isAuthenticated } = useAdminAuth();

  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace(
        `/dashboard/login?redirect=${encodeURIComponent(pathname)}`,
      );
    }
  }, [isLoading, isAuthenticated, pathname, router]);

  if (isLoading || !isAuthenticated) {
    return <LoadingScreen />;
  }

  return <>{children}</>;
}