import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { subjectApi } from "@/lib/api/admin-panel/subject.api";

import type {
  SubjectListParams,
  CreateSubjectInput,
  UpdateSubjectInput,
  UpdateSubjectStatusInput,
} from "@/features/admin-panel/subjects/types/subject.types";

export const subjectKeys = {
  all: ["subjects"] as const,

  lists: () => [...subjectKeys.all, "list"] as const,

  list: (params?: SubjectListParams) =>
    [...subjectKeys.lists(), params] as const,

  details: () => [...subjectKeys.all, "detail"] as const,

  detail: (id: string) => [...subjectKeys.details(), id] as const,
};

export function useSubjects(params?: SubjectListParams) {
  return useQuery({
    queryKey: subjectKeys.list(params),
    queryFn: () => subjectApi.list(params),
  });
}

export function useSubject(id: string) {
  return useQuery({
    queryKey: subjectKeys.detail(id),
    queryFn: () => subjectApi.getById(id),
    enabled: Boolean(id),
  });
}

export function useCreateSubject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateSubjectInput) =>
      subjectApi.create(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: subjectKeys.lists(),
      });
    },
  });
}

export function useUpdateSubject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdateSubjectInput;
    }) => subjectApi.update(id, data),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: subjectKeys.lists(),
      });

      queryClient.invalidateQueries({
        queryKey: subjectKeys.detail(variables.id),
      });
    },
  });
}

export function useUpdateSubjectStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdateSubjectStatusInput;
    }) => subjectApi.updateStatus(id, data),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: subjectKeys.lists(),
      });

      queryClient.invalidateQueries({
        queryKey: subjectKeys.detail(variables.id),
      });
    },
  });
}