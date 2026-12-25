"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { usePathname, useRouter } from "next/navigation";

import { operationsAuthApi } from "../api/operations-panel/operations-auth.api";

import { operationsTokenStore } from "./operations-token-store";



import type { OperationsLoginInput, OperationsUser } from "@/features/operations-panel/operations-auth/types/operations-auth.types";

interface OperationsAuthContextType {
  user: OperationsUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (data: OperationsLoginInput) => Promise<void>;
  logout: () => Promise<void>;
}

const OperationsAuthContext = createContext<
  OperationsAuthContextType | undefined
>(undefined);

export function OperationsAuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<OperationsUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const router = useRouter();
  const pathname = usePathname();

  const isAuthenticated = Boolean(user);

  // Restore Operations session using its HTTP-only refresh cookie.
  useEffect(() => {
    let cancelled = false;

    const restoreSession = async () => {
      try {
        const tokens = await operationsAuthApi.refresh();

        if (cancelled) return;

        operationsTokenStore.set(tokens.accessToken);

        const operationsUser = await operationsAuthApi.getMe();

        if (cancelled) return;

        if (
          operationsUser.role !== "MANAGER" ||
          operationsUser.status !== "ACTIVE"
        ) {
          throw new Error("Invalid Operations account");
        }

        setUser(operationsUser);
      } catch {
        operationsTokenStore.clear();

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
    async (data: OperationsLoginInput) => {
      const result = await operationsAuthApi.login(data);

      if (
        result.user.role !== "MANAGER" ||
        result.user.status !== "ACTIVE"
      ) {
        throw new Error("Invalid Operations account");
      }

      operationsTokenStore.set(result.accessToken);
      setUser(result.user);

      router.replace("/operations/dashboard");
    },
    [router],
  );

  const logout = useCallback(async () => {
    try {
      await operationsAuthApi.logout();
    } finally {
      operationsTokenStore.clear();
      setUser(null);

      router.replace("/operations/login");
    }
  }, [router]);

  // Keep authenticated users away from the login page.
  useEffect(() => {
    if (isLoading) return;

    if (pathname === "/operations/login" && isAuthenticated) {
      router.replace("/operations/dashboard");
    }
  }, [isLoading, isAuthenticated, pathname, router]);

  return (
    <OperationsAuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </OperationsAuthContext.Provider>
  );
}

export function useOperationsAuth() {
  const context = useContext(OperationsAuthContext);

  if (!context) {
    throw new Error(
      "useOperationsAuth must be used within OperationsAuthProvider",
    );
  }

  return context;
}