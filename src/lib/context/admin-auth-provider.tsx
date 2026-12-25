"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { usePathname, useRouter } from "next/navigation";

import { authApi } from "../api/admin-panel/auth.api";
import { tokenStore } from "./token-store";

import type { AdminLoginInput, AdminUser } from "@/features/admin-panel/auth/types/auth.types";

interface AdminAuthContextType {
  user: AdminUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (data: AdminLoginInput) => Promise<void>;
  logout: () => Promise<void>;
}

const AdminAuthContext = createContext<
  AdminAuthContextType | undefined
>(undefined);

export function AdminAuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const router = useRouter();
  const pathname = usePathname();

  const isAuthenticated = Boolean(user);

  // Restore the admin session using the HTTP-only refresh cookie.
  useEffect(() => {
    let cancelled = false;

    const restoreSession = async () => {
      try {
        const tokens = await authApi.refresh();

        if (cancelled) return;

        tokenStore.set(tokens.accessToken);

        const admin = await authApi.getMe();

        if (cancelled) return;

        if (admin.role !== "ADMIN" || admin.status !== "ACTIVE") {
          throw new Error("Invalid admin account");
        }

        setUser(admin);
      } catch {
        tokenStore.clear();

        if (!cancelled) {
          setUser(null);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void restoreSession();

    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback(
    async (data: AdminLoginInput) => {
      const result = await authApi.login(data);

      tokenStore.set(result.accessToken);
      setUser(result.user);

      router.replace("/dashboard");
    },
    [router],
  );

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } finally {
      tokenStore.clear();
      setUser(null);
   router.replace("/dashboard/login");
    }
  }, [router]);

  // Keep authenticated users away from the login page.
  useEffect(() => {
    if (isLoading) return;

    if (pathname === "/dashboard/login" && isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isLoading, isAuthenticated, pathname, router]);

  return (
    <AdminAuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);

  if (!context) {
    throw new Error(
      "useAdminAuth must be used within AdminAuthProvider",
    );
  }

  return context;
}