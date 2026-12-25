
"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { operationsUsersApi } from "@/lib/api/admin-panel/operations-users.api";

import type {
  CreateOperationsUserInput,
  UpdateOperationsUserInput,
  UpdateOperationsUserPasswordInput,
} from "../types/operations-user.types";

export const operationsUsersKeys = {
  all: ["operations-users"] as const,
  lists: () => [...operationsUsersKeys.all, "list"] as const,
  list: (params: {
    page: number;
    limit: number;
    search: string;
  }) => [...operationsUsersKeys.lists(), params] as const,
  details: () => [...operationsUsersKeys.all, "detail"] as const,
  detail: (id: string) => [...operationsUsersKeys.details(), id] as const,
};

export function useOperationsUsers(params: {
  page: number;
  limit: number;
  search: string;
}) {
  return useQuery({
    queryKey: operationsUsersKeys.list(params),
    queryFn: () => operationsUsersApi.getAll(params),
  });
}

export function useOperationsUser(id: string) {
  return useQuery({
    queryKey: operationsUsersKeys.detail(id),
    queryFn: () => operationsUsersApi.getById(id),
    enabled: Boolean(id),
  });
}

export function useCreateOperationsUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateOperationsUserInput) =>
      operationsUsersApi.create(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: operationsUsersKeys.lists(),
      });
    },
  });
}

export function useUpdateOperationsUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdateOperationsUserInput;
    }) => operationsUsersApi.update(id, data),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: operationsUsersKeys.lists(),
      });

      queryClient.invalidateQueries({
        queryKey: operationsUsersKeys.detail(variables.id),
      });
    },
  });
}

export function useUpdateOperationsUserStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      isActive,
    }: {
      id: string;
      isActive: boolean;
    }) =>
      operationsUsersApi.updateStatus(id, { isActive }),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: operationsUsersKeys.lists(),
      });

      queryClient.invalidateQueries({
        queryKey: operationsUsersKeys.detail(variables.id),
      });
    },
  });
}

export function useUpdateOperationsUserPassword() {
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdateOperationsUserPasswordInput;
    }) => operationsUsersApi.updatePassword(id, data),
  });
}
