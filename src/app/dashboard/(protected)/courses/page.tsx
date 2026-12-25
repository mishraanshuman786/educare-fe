
"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import {
  useCourses,
  useCreateCourse,
  useUpdateCourse,
  useUpdateCourseStatus,
} from "@/features/admin-panel/courses/hooks/use-courses";

import { useCategories } from "@/features/admin-panel/categories/hooks/use-categories";

import type { Course } from "@/features/admin-panel/courses/types/course.types";

import { CoursePageHeader } from "@/features/admin-panel/courses/components/course.page-header";
import { CourseSummary } from "@/features/admin-panel/courses/components/course-summary";
import { CourseTable } from "@/features/admin-panel/courses/components/course-table";
import { CourseFormDialog } from "@/features/admin-panel/courses/components/course-form-dialog";

const PAGE_SIZE = 10;

type StatusFilter = "all" | "active" | "inactive";

export default function CoursesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [page, setPage] = useState(1);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);

  const [courseName, setCourseName] = useState("");
  const [courseSlug, setCourseSlug] = useState("");
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([]);
  const [formError, setFormError] = useState("");

  // Fetch courses
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
  } = useCourses({
    page,
    limit: PAGE_SIZE,
    search: search.trim() || undefined,
    isActive:
      statusFilter === "all"
        ? undefined
        : statusFilter === "active",
  });

  // Fetch active categories
  const { data: categoryData } = useCategories({
    page: 1,
    limit: 100,
    isActive: true,
  });

  // Mutations
  const createMutation = useCreateCourse();
  const updateMutation = useUpdateCourse();
  const statusMutation = useUpdateCourseStatus();

  const courses = data?.courses ?? [];
  const categories = categoryData?.categories ?? [];

  const pagination = data?.pagination;
  const totalCourses = pagination?.total ?? 0;
  const totalPages = pagination?.totalPages ?? 1;

  const activeCourses = courses.filter((course) => course.isActive).length;
  const inactiveCourses = courses.filter((course) => !course.isActive).length;

  const isSaving = createMutation.isPending || updateMutation.isPending;

  // Open create dialog
  const openCreateDialog = () => {
    setEditingCourse(null);
    setCourseName("");
    setCourseSlug("");
    setSelectedCategoryIds([]);
    setFormError("");
    setDialogOpen(true);
  };

  // Open edit dialog
  const openEditDialog = (course: Course) => {
    setEditingCourse(course);
    setCourseName(course.name);
    setCourseSlug(course.slug);
    setSelectedCategoryIds(
      course.categories?.map((category) => category.id) ?? [],
    );
    setFormError("");
    setDialogOpen(true);
  };

  // Close and reset dialog
  const closeDialog = () => {
    if (isSaving) return;

    setDialogOpen(false);
    setEditingCourse(null);
    setCourseName("");
    setCourseSlug("");
    setSelectedCategoryIds([]);
    setFormError("");
  };

  // Toggle category selection
  const handleCategoryToggle = (id: string) => {
    setSelectedCategoryIds((current) =>
      current.includes(id)
        ? current.filter((categoryId) => categoryId !== id)
        : [...current, id],
    );
  };

  // Create / update course
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = courseName.trim();
    const slug = courseSlug.trim();

    if (name.length < 2) {
      setFormError("Course name must contain at least 2 characters.");
      return;
    }

    if (name.length > 150) {
      setFormError("Course name cannot exceed 150 characters.");
      return;
    }

    if (selectedCategoryIds.length === 0) {
      setFormError("Please select at least one category.");
      return;
    }

    setFormError("");

    const payload = {
      name,
      ...(slug ? { slug } : {}),
      categoryIds: selectedCategoryIds,
    };

    try {
      if (editingCourse) {
        await updateMutation.mutateAsync({
          id: editingCourse.id,
          data: payload,
        });
      } else {
        await createMutation.mutateAsync(payload);
      }

      setDialogOpen(false);
      setEditingCourse(null);
      setCourseName("");
      setCourseSlug("");
      setSelectedCategoryIds([]);
      setFormError("");
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  // Activate / deactivate course
  const handleStatusChange = async (course: Course) => {
    try {
      await statusMutation.mutateAsync({
        id: course.id,
        data: {
          isActive: !course.isActive,
        },
      });
    } catch {
      // Mutation error is handled by React Query.
    }
  };

  // Search
  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  // Status filter
  const handleStatusFilter = (value: StatusFilter) => {
    setStatusFilter(value);
    setPage(1);
  };

  return (
    <div className="space-y-6">
      <CoursePageHeader onAdd={openCreateDialog} />

      <CourseSummary
        totalCourses={totalCourses}
        activeCourses={activeCourses}
        inactiveCourses={inactiveCourses}
        isLoading={isLoading}
      />

      <CourseTable
        courses={courses}
        search={search}
        statusFilter={statusFilter}
        page={page}
        pageSize={PAGE_SIZE}
        totalCourses={totalCourses}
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

      <CourseFormDialog
        open={dialogOpen}
        isEditing={Boolean(editingCourse)}
        courseName={courseName}
        courseSlug={courseSlug}
        selectedCategoryIds={selectedCategoryIds}
        categories={categories}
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
          setCourseName(value);
          setFormError("");
        }}
        onSlugChange={(value) => {
          setCourseSlug(value);
          setFormError("");
        }}
        onCategoryToggle={(id) => {
          handleCategoryToggle(id);
          setFormError("");
        }}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
