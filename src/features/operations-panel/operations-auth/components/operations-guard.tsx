"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

import { useOperationsAuth } from "@/lib/context/operations-auth-provider";
import { LoadingScreen } from "@/components/shared/loading-screen";

export function OperationsGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isLoading, isAuthenticated } = useOperationsAuth();

  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace(
        `/operations/login?redirect=${encodeURIComponent(pathname)}`,
      );
    }
  }, [isLoading, isAuthenticated, pathname, router]);

  if (isLoading || !isAuthenticated) {
    return <LoadingScreen />;
  }

  return <>{children}</>;
}