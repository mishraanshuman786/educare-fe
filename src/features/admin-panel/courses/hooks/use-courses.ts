
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { courseApi } from "@/lib/api/admin-panel/course.api";

import type {
  CourseListParams,
  CreateCourseInput,
  UpdateCourseInput,
  UpdateCourseStatusInput,
} from "@/features/admin-panel/courses/types/course.types";

export const courseKeys = {
  all: ["courses"] as const,
  lists: () => [...courseKeys.all, "list"] as const,
  list: (params?: CourseListParams) =>
    [...courseKeys.lists(), params] as const,
  details: () => [...courseKeys.all, "detail"] as const,
  detail: (id: string) => [...courseKeys.details(), id] as const,
};

export function useCourses(params?: CourseListParams) {
  return useQuery({
    queryKey: courseKeys.list(params),
    queryFn: () => courseApi.list(params),
  });
}

export function useCourse(id: string) {
  return useQuery({
    queryKey: courseKeys.detail(id),
    queryFn: () => courseApi.getById(id),
    enabled: Boolean(id),
  });
}

export function useCreateCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateCourseInput) =>
      courseApi.create(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: courseKeys.lists(),
      });
    },
  });
}

export function useUpdateCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdateCourseInput;
    }) => courseApi.update(id, data),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: courseKeys.lists(),
      });

      queryClient.invalidateQueries({
        queryKey: courseKeys.detail(variables.id),
      });
    },
  });
}

export function useUpdateCourseStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdateCourseStatusInput;
    }) => courseApi.updateStatus(id, data),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: courseKeys.lists(),
      });

      queryClient.invalidateQueries({
        queryKey: courseKeys.detail(variables.id),
      });
    },
  });
}

export function useDeleteCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => courseApi.delete(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: courseKeys.lists(),
      });
    },
  });
}
