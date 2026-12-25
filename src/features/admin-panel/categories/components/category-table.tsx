
"use client";

import {
  Search,
  Pencil,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Layers,
  XCircle,
  RefreshCw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { CategoryStatusBadge } from "./category-status-badge";

import type { Category } from "@/features/admin-panel/categories/types/category.types";

type StatusFilter = "all" | "active" | "inactive";

interface CategoryTableProps {
  categories: Category[];
  search: string;
  statusFilter: StatusFilter;
  page: number;
  pageSize: number;
  totalCategories: number;
  totalPages: number;
  isLoading: boolean;
  isError: boolean;
  error: unknown;
  isStatusUpdating: boolean;
  onSearchChange: (value: string) => void;
  onStatusFilterChange: (value: StatusFilter) => void;
  onRetry: () => void;
  onEdit: (category: Category) => void;
  onStatusChange: (category: Category) => void;
  onPageChange: (page: number) => void;
  onAdd: () => void;
}

export function CategoryTable({
  categories,
  search,
  statusFilter,
  page,
  pageSize,
  totalCategories,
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
}: CategoryTableProps) {
  const hasFilters = Boolean(search.trim()) || statusFilter !== "all";

  const formatDate = (date: string | Date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const StatusToggle = ({ category }: { category: Category }) => (
    <button
      type="button"
      role="switch"
      aria-checked={category.isActive}
      aria-label={`Set ${category.name} ${
        category.isActive ? "inactive" : "active"
      }`}
      disabled={isStatusUpdating}
      onClick={() => onStatusChange(category)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#108960] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${
        category.isActive ? "bg-[#108960]" : "bg-gray-300"
      }`}
    >
      <span
        className={`inline-block size-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${
          category.isActive ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );

  return (
    <div className="overflow-hidden rounded-xl border border-[#DCEAE2] bg-white shadow-sm">
      {/* Header and filters */}
      <div className="flex flex-col gap-5 border-b border-[#DCEAE2] p-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-base font-semibold text-[#174735]">
            All Categories
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            View and manage your categories.
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
          {/* Search */}
          <div className="relative w-full sm:min-w-64">
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search categories..."
              className="h-11 w-full rounded-lg pl-9"
            />
          </div>

          {/* Status filter */}
          <select
            value={statusFilter}
            onChange={(event) =>
              onStatusFilterChange(event.target.value as StatusFilter)
            }
            aria-label="Filter categories by status"
            className="h-11 w-full rounded-lg border border-[#DCEAE2] bg-white px-3 text-sm text-[#174735] outline-none transition-colors focus:border-[#108960] focus:ring-2 focus:ring-[#108960]/15 sm:w-44"
          >
            <option value="all">ALL</option>
            <option value="active">ACTIVE</option>
            <option value="inactive">INACTIVE</option>
          </select>
        </div>
      </div>

      {/* Error state */}
      {isError && (
        <div className="flex flex-col items-center justify-center gap-4 p-10 text-center">
          <XCircle className="size-10 text-red-500" />

          <div>
            <p className="font-semibold text-[#174735]">
              Unable to load categories
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              {error instanceof Error
                ? error.message
                : "Please check your connection and try again."}
            </p>
          </div>

          <Button
            variant="outline"
            onClick={onRetry}
            className="h-10 gap-2 px-5"
          >
            <RefreshCw className="size-4" />
            Retry
          </Button>
        </div>
      )}

      {/* Loading state */}
      {isLoading && (
        <div className="flex min-h-64 items-center justify-center">
          <Loader2 className="size-8 animate-spin text-[#108960]" />
        </div>
      )}

      {/* Data state */}
      {!isLoading && !isError && (
        <>
          {categories.length === 0 ? (
            <div className="flex min-h-72 flex-col items-center justify-center px-4 text-center">
              <div className="flex size-14 items-center justify-center rounded-full bg-[#108960]/10 text-[#108960]">
                <Layers className="size-7" />
              </div>

              <h3 className="mt-4 font-semibold text-[#174735]">
                {hasFilters
                  ? "No matching categories"
                  : "No categories found"}
              </h3>

              <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                {hasFilters
                  ? "Try changing your search or status filter."
                  : "Create your first category to get started."}
              </p>

              {!hasFilters && (
                <Button
                  onClick={onAdd}
                  className="mt-5 h-11 gap-2 bg-[#F77C11] px-6 font-semibold text-white hover:bg-[#e66e08]"
                >
                  <Layers className="size-4" />
                  Add Category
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
                      <th className="px-6 py-4 font-semibold">
                        Category
                      </th>

                      <th className="px-6 py-4 font-semibold">
                        Slug
                      </th>

                      <th className="px-6 py-4 font-semibold">
                        Status
                      </th>

                      <th className="px-6 py-4 font-semibold">
                        Created
                      </th>

                      <th className="px-6 py-4 text-right font-semibold">
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {categories.map((category) => (
                      <tr
                        key={category.id}
                        className="border-b border-[#DCEAE2] last:border-0 transition-colors hover:bg-[#F5FAF7]/70"
                      >
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#108960]/10 text-sm font-semibold text-[#108960]">
                              {category.name.charAt(0).toUpperCase()}
                            </div>

                            <span className="font-medium text-[#174735]">
                              {category.name}
                            </span>
                          </div>
                        </td>

                        <td className="px-6 py-5 text-muted-foreground">
                          {category.slug}
                        </td>

                        <td className="px-6 py-5">
                          <CategoryStatusBadge
                            isActive={category.isActive}
                          />
                        </td>

                        <td className="px-6 py-5 text-muted-foreground">
                          {formatDate(category.createdAt)}
                        </td>

                        <td className="px-6 py-5">
                          <div className="flex items-center justify-end gap-4">
                            <div className="flex items-center gap-2">
                              <StatusToggle category={category} />

                              <span
                                className={`text-xs font-medium ${
                                  category.isActive
                                    ? "text-[#108960]"
                                    : "text-gray-500"
                                }`}
                              >
                                {category.isActive ? "Active" : "Inactive"}
                              </span>
                            </div>

                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => onEdit(category)}
                              className="h-9 gap-2 px-3"
                            >
                              <Pencil className="size-3.5" />
                              Edit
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
                {categories.map((category) => (
                  <div
                    key={category.id}
                    className="space-y-4 p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-[#108960]/10 font-semibold text-[#108960]">
                          {category.name.charAt(0).toUpperCase()}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate font-semibold text-[#174735]">
                            {category.name}
                          </p>

                          <p className="mt-1 break-all text-xs text-muted-foreground">
                            {category.slug}
                          </p>
                        </div>
                      </div>

                      <CategoryStatusBadge
                        isActive={category.isActive}
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCEAE2] pt-3">
                      <p className="text-xs text-muted-foreground">
                        Created: {formatDate(category.createdAt)}
                      </p>

                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <StatusToggle category={category} />
                          <span className="text-xs font-medium text-[#174735]">
                            {category.isActive ? "Active" : "Inactive"}
                          </span>
                        </div>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onEdit(category)}
                          className="h-9 gap-2 px-3"
                        >
                          <Pencil className="size-3.5" />
                          Edit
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
      {!isLoading && !isError && totalCategories > 0 && (
        <div className="flex flex-col gap-3 border-t border-[#DCEAE2] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {(page - 1) * pageSize + 1}–
            {Math.min(page * pageSize, totalCategories)} of{" "}
            {totalCategories} categories
          </p>

          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <p className="text-sm text-muted-foreground">
              Page {page} of {totalPages}
            </p>

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                className="size-10"
                disabled={page <= 1}
                onClick={() => onPageChange(page - 1)}
                aria-label="Previous page"
              >
                <ChevronLeft className="size-4" />
              </Button>

              <Button
                variant="outline"
                size="icon"
                className="size-10"
                disabled={page >= totalPages}
                onClick={() => onPageChange(page + 1)}
                aria-label="Next page"
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
