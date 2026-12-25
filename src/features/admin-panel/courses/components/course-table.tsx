
"use client";

import {
  Search,
  Pencil,
  ChevronLeft,
  ChevronRight,
  Loader2,
  BookOpen,
  XCircle,
  RefreshCw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { CourseStatusBadge } from "./course-status-badge";
import { CourseStatusToggle } from "./course-status-toggle";

import type { Course } from "@/features/admin-panel/courses/types/course.types";

type StatusFilter = "all" | "active" | "inactive";

interface CourseTableProps {
  courses: Course[];
  search: string;
  statusFilter: StatusFilter;
  page: number;
  pageSize: number;
  totalCourses: number;
  totalPages: number;
  isLoading: boolean;
  isError: boolean;
  error: unknown;
  isStatusUpdating: boolean;
  onSearchChange: (value: string) => void;
  onStatusFilterChange: (value: StatusFilter) => void;
  onRetry: () => void;
  onEdit: (course: Course) => void;
  onStatusChange: (course: Course) => void;
  onPageChange: (page: number) => void;
  onAdd: () => void;
}

export function CourseTable({
  courses,
  search,
  statusFilter,
  page,
  pageSize,
  totalCourses,
  totalPages,
  isLoading,
  isError,
  error,
  isStatusUpdating,
  onSearchChange,
  onStatusFilterChange,
  onRetry,
  onEdit,
  onStatusChange,
  onPageChange,
  onAdd,
}: CourseTableProps) {
  const hasFilters = Boolean(search.trim()) || statusFilter !== "all";

  const formatDate = (date: string | Date) => {
    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "—";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const startItem = totalCourses === 0 ? 0 : (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, totalCourses);

  return (
    <div className="overflow-hidden rounded-xl border border-[#DCEAE2] bg-white shadow-sm">
      {/* Header and filters */}
      <div className="flex flex-col gap-5 border-b border-[#DCEAE2] p-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-base font-semibold text-[#174735]">
            All Courses
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            View and manage your courses.
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
          <div className="relative w-full sm:min-w-64">
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search courses..."
              className="h-11 w-full rounded-lg pl-9"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) =>
              onStatusFilterChange(event.target.value as StatusFilter)
            }
            aria-label="Filter courses by status"
            className="h-11 w-full rounded-lg border border-[#DCEAE2] bg-white px-3 text-sm text-[#174735] outline-none transition-colors focus:border-[#108960] focus:ring-2 focus:ring-[#108960]/15 sm:w-44"
          >
            <option value="all">ALL</option>
            <option value="active">ACTIVE</option>
            <option value="inactive">INACTIVE</option>
          </select>
        </div>
      </div>

      {/* Error */}
      {isError && (
        <div className="flex flex-col items-center justify-center gap-4 p-10 text-center">
          <XCircle className="size-10 text-red-500" />

          <div>
            <p className="font-semibold text-[#174735]">
              Unable to load courses
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              {error instanceof Error
                ? error.message
                : "Please check your connection and try again."}
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={onRetry}
            className="h-10 gap-2 px-5"
          >
            <RefreshCw className="size-4" />
            Retry
          </Button>
        </div>
      )}

      {/* Loading */}
      {isLoading && (
        <div className="flex min-h-64 items-center justify-center">
          <Loader2 className="size-8 animate-spin text-[#108960]" />
        </div>
      )}

      {/* Data */}
      {!isLoading && !isError && (
        <>
          {courses.length === 0 ? (
            <div className="flex min-h-72 flex-col items-center justify-center px-4 text-center">
              <div className="flex size-14 items-center justify-center rounded-full bg-[#108960]/10 text-[#108960]">
                <BookOpen className="size-7" />
              </div>

              <h3 className="mt-4 font-semibold text-[#174735]">
                {hasFilters ? "No matching courses" : "No courses found"}
              </h3>

              <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                {hasFilters
                  ? "Try changing your search or status filter."
                  : "Create your first course to get started."}
              </p>

              {!hasFilters && (
                <Button
                  type="button"
                  onClick={onAdd}
                  className="mt-5 h-11 gap-2 bg-[#F77C11] px-6 font-semibold text-white hover:bg-[#e66e08]"
                >
                  <BookOpen className="size-4" />
                  Add Course
                </Button>
              )}
            </div>
          ) : (
            <>
              {/* Desktop table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#DCEAE2] bg-[#F5FAF7] text-left text-xs uppercase tracking-wide text-[#174735]/70">
                      <th className="px-6 py-4 font-semibold">Course</th>
                      <th className="px-6 py-4 font-semibold">Slug</th>
                      <th className="px-6 py-4 font-semibold">Categories</th>
                      <th className="px-6 py-4 font-semibold">Status</th>
                      <th className="px-6 py-4 font-semibold">Created</th>
                      <th className="px-6 py-4 text-right font-semibold">
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {courses.map((course) => (
                      <tr
                        key={course.id}
                        className="border-b border-[#DCEAE2] transition-colors last:border-0 hover:bg-[#F5FAF7]/70"
                      >
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#108960]/10 text-sm font-semibold text-[#108960]">
                              {course.name.charAt(0).toUpperCase()}
                            </div>

                            <span className="font-medium text-[#174735]">
                              {course.name}
                            </span>
                          </div>
                        </td>

                        <td className="px-6 py-5 text-muted-foreground">
                          {course.slug || "—"}
                        </td>

                        <td className="px-6 py-5">
                          <div className="flex flex-wrap gap-1.5">
                            {course.categories?.length ? (
                              course.categories.map((category) => (
                                <span
                                  key={category.id}
                                  className="inline-flex items-center rounded-full bg-[#108960]/10 px-2.5 py-0.5 text-xs font-medium text-[#108960]"
                                >
                                  {category.name}
                                </span>
                              ))
                            ) : (
                              <span className="text-xs text-muted-foreground">
                                —
                              </span>
                            )}
                          </div>
                        </td>

                        <td className="px-6 py-5">
                          <CourseStatusBadge isActive={course.isActive} />
                        </td>

                        <td className="px-6 py-5 text-muted-foreground">
                          {formatDate(course.createdAt)}
                        </td>

                        <td className="px-6 py-5">
                          <div className="flex items-center justify-end gap-3">
                            <CourseStatusToggle
                              course={course}
                              disabled={isStatusUpdating}
                              onToggle={onStatusChange}
                            />

                            <Button
                              type="button"
                              variant="outline"
                              size="icon"
                              onClick={() => onEdit(course)}
                              aria-label={`Edit ${course.name}`}
                              className="size-9 border-[#DCEAE2] text-[#174735] hover:bg-[#F5FAF7]"
                            >
                              <Pencil className="size-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile cards */}
              <div className="divide-y divide-[#DCEAE2] md:hidden">
                {courses.map((course) => (
                  <div key={course.id} className="space-y-4 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-[#108960]/10 font-semibold text-[#108960]">
                          {course.name.charAt(0).toUpperCase()}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate font-semibold text-[#174735]">
                            {course.name}
                          </p>

                          <p className="mt-1 break-all text-xs text-muted-foreground">
                            {course.slug || "—"}
                          </p>
                        </div>
                      </div>

                      <CourseStatusBadge isActive={course.isActive} />
                    </div>

                    <div>
                      <p className="mb-2 text-xs font-medium text-muted-foreground">
                        Categories
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {course.categories?.length ? (
                          course.categories.map((category) => (
                            <span
                              key={category.id}
                              className="inline-flex items-center rounded-full bg-[#108960]/10 px-2.5 py-1 text-xs font-medium text-[#108960]"
                            >
                              {category.name}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-muted-foreground">
                            No categories assigned
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCEAE2] pt-3">
                      <p className="text-xs text-muted-foreground">
                        Created: {formatDate(course.createdAt)}
                      </p>

                      <div className="flex items-center gap-3">
                        <CourseStatusToggle
                          course={course}
                          disabled={isStatusUpdating}
                          onToggle={onStatusChange}
                        />

                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={() => onEdit(course)}
                          aria-label={`Edit ${course.name}`}
                          className="size-9 border-[#DCEAE2] text-[#174735] hover:bg-[#F5FAF7]"
                        >
                          <Pencil className="size-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </>
      )}

      {/* Pagination */}
      {!isLoading && !isError && totalCourses > 0 && (
        <div className="flex flex-col gap-3 border-t border-[#DCEAE2] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            Showing{" "}
            <span className="font-medium text-[#174735]">{startItem}</span> to{" "}
            <span className="font-medium text-[#174735]">{endItem}</span> of{" "}
            <span className="font-medium text-[#174735]">{totalCourses}</span>{" "}
            courses
          </p>

          {totalPages > 1 && (
            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <span className="text-sm text-muted-foreground">
                Page {page} of {totalPages}
              </span>

              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => onPageChange(page - 1)}
                  className="h-9 gap-1 border-[#DCEAE2] text-[#174735]"
                >
                  <ChevronLeft className="size-4" />
                  Previous
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={page >= totalPages}
                  onClick={() => onPageChange(page + 1)}
                  className="h-9 gap-1 border-[#DCEAE2] text-[#174735]"
                >
                  Next
                  <ChevronRight className="size-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
