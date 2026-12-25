"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { authApi } from "@/lib/api/admin-panel/auth.api";
import { tokenStore } from "@/lib/context/token-store";


import type { AdminLoginInput } from "../types/auth.types";

export function useAdminLogin() {
  const router = useRouter();

  return useMutation({
    mutationFn: (data: AdminLoginInput) => authApi.login(data),

    onSuccess: (result) => {
      tokenStore.set(result.accessToken);
      router.replace("/admin/dashboard");
    },
  });
}

export function useAdminLogout() {
  const router = useRouter();

  return useMutation({
    mutationFn: () => authApi.logout(),

    onSettled: () => {
      tokenStore.clear();
      router.replace("/admin/login");
    },
  });
}