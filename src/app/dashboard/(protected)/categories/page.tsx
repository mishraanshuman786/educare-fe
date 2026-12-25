
"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import {
  useCategories,
  useCreateCategory,
  useUpdateCategory,
  useUpdateCategoryStatus,
} from "@/features/admin-panel/categories/hooks/use-categories";

import type { Category } from "@/features/admin-panel/categories/types/category.types";

import { CategoryPageHeader } from "@/features/admin-panel/categories/components/category-page-header";
import { CategorySummary } from "@/features/admin-panel/categories/components/category-summary";
import { CategoryTable } from "@/features/admin-panel/categories/components/category-table";
import { CategoryFormDialog } from "@/features/admin-panel/categories/components/category-form-dialog";

const PAGE_SIZE = 10;

type StatusFilter = "all" | "active" | "inactive";

export default function CategoriesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [page, setPage] = useState(1);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] =
    useState<Category | null>(null);

  const [categoryName, setCategoryName] = useState("");
  const [formError, setFormError] = useState("");

  const { data, isLoading, isError, error, refetch } = useCategories({
    page,
    limit: PAGE_SIZE,
    search: search.trim() || undefined,
    isActive:
      statusFilter === "all"
        ? undefined
        : statusFilter === "active",
  });

  const createMutation = useCreateCategory();
  const updateMutation = useUpdateCategory();
  const statusMutation = useUpdateCategoryStatus();

  const categories = data?.categories ?? [];
  const pagination = data?.pagination;

  const totalCategories = pagination?.total ?? 0;
  const totalPages = pagination?.totalPages ?? 1;

  const isSaving =
    createMutation.isPending || updateMutation.isPending;

  const openCreateDialog = () => {
    setEditingCategory(null);
    setCategoryName("");
    setFormError("");
    setDialogOpen(true);
  };

  const openEditDialog = (category: Category) => {
    setEditingCategory(category);
    setCategoryName(category.name);
    setFormError("");
    setDialogOpen(true);
  };

  const closeDialog = () => {
    if (isSaving) return;

    setDialogOpen(false);
    setEditingCategory(null);
    setCategoryName("");
    setFormError("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = categoryName.trim();

    if (!name) {
      setFormError("Category name is required.");
      return;
    }

    if (name.length > 150) {
      setFormError("Category name cannot exceed 150 characters.");
      return;
    }

    setFormError("");

    try {
      if (editingCategory) {
        await updateMutation.mutateAsync({
          id: editingCategory.id,
          data: { name },
        });
      } else {
        await createMutation.mutateAsync({ name });
      }

      setDialogOpen(false);
      setEditingCategory(null);
      setCategoryName("");
      setFormError("");
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  const handleStatusChange = async (category: Category) => {
    try {
      await statusMutation.mutateAsync({
        id: category.id,
        data: {
          isActive: !category.isActive,
        },
      });
    } catch {
      // Mutation error is handled by the mutation hook.
    }
  };

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleStatusFilter = (value: StatusFilter) => {
    setStatusFilter(value);
    setPage(1);
  };

  return (
    <div className="space-y-6">
      <CategoryPageHeader onAdd={openCreateDialog} />

      <CategorySummary
        totalCategories={totalCategories}
        activeCategories={categories.filter(
          (category) => category.isActive,
        ).length}
        isLoading={isLoading}
      />

      <CategoryTable
        categories={categories}
        search={search}
        statusFilter={statusFilter}
        page={page}
        pageSize={PAGE_SIZE}
        totalCategories={totalCategories}
        totalPages={totalPages}
        isLoading={isLoading}
        isError={isError}
        error={error}
        isStatusUpdating={statusMutation.isPending}
        onSearchChange={handleSearch}
        onStatusFilterChange={handleStatusFilter}
        onRetry={() => refetch()}
        onEdit={openEditDialog}
        onStatusChange={handleStatusChange}
        onPageChange={setPage}
        onAdd={openCreateDialog}
      />

      <CategoryFormDialog
        open={dialogOpen}
        isEditing={Boolean(editingCategory)}
        categoryName={categoryName}
        formError={formError}
        isSaving={isSaving}
        onOpenChange={(open) => {
          if (open) {
            setDialogOpen(true);
          } else {
            closeDialog();
          }
        }}
        onNameChange={(value) => {
          setCategoryName(value);
          setFormError("");
        }}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
