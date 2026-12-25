import { useMutation, useQuery } from "@tanstack/react-query";

import { operationsAuthApi } from "@/lib/api/operations-panel/operations-auth.api";

import type { OperationsLoginInput } from "../types/operations-auth.types";

export const operationsAuthKeys = {
  all: ["operations-auth"] as const,
  me: () => [...operationsAuthKeys.all, "me"] as const,
};

export const useOperationsLogin = () => {
  return useMutation({
    mutationFn: (data: OperationsLoginInput) =>
      operationsAuthApi.login(data),
  });
};

export const useOperationsRefresh = () => {
  return useMutation({
    mutationFn: () => operationsAuthApi.refresh(),
  });
};

export const useOperationsLogout = () => {
  return useMutation({
    mutationFn: () => operationsAuthApi.logout(),
  });
};

export const useOperationsMe = (enabled = true) => {
  return useQuery({
    queryKey: operationsAuthKeys.me(),
    queryFn: () => operationsAuthApi.getMe(),
    enabled,
    retry: false,
  });
};