"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useOperationsAuth } from "@/lib/context/operations-auth-provider";

export function OperationsAuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isLoading, isAuthenticated } = useOperationsAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/operations/login");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5FAF7]">
        <div className="text-sm font-medium text-[#174735]">
          Loading Operations Panel...
        </div>
      </div>
    );
  }

  return <>{children}</>;
}