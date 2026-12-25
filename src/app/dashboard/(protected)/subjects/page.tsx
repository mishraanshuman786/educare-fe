"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import {
  useSubjects,
  useCreateSubject,
  useUpdateSubject,
  useUpdateSubjectStatus,
} from "@/features/admin-panel/subjects/hooks/use-subjects";

import type { Subject } from "@/features/admin-panel/subjects/types/subject.types";

import { SubjectPageHeader } from "@/features/admin-panel/subjects/components/subject-page-header";
import { SubjectSummary } from "@/features/admin-panel/subjects/components/subject-summary";
import { SubjectTable } from "@/features/admin-panel/subjects/components/subject-table";
import { SubjectFormDialog } from "@/features/admin-panel/subjects/components/subject-form-dialog";

const PAGE_SIZE = 10;

type StatusFilter = "all" | "active" | "inactive";

export default function SubjectsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<StatusFilter>("all");
  const [page, setPage] = useState(1);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingSubject, setEditingSubject] =
    useState<Subject | null>(null);

  const [subjectName, setSubjectName] = useState("");
  const [formError, setFormError] = useState("");

  const { data, isLoading, isError, error, refetch } =
    useSubjects({
      page,
      limit: PAGE_SIZE,
      search: search.trim() || undefined,
      isActive:
        statusFilter === "all"
          ? undefined
          : statusFilter === "active",
    });

  const createMutation = useCreateSubject();
  const updateMutation = useUpdateSubject();
  const statusMutation = useUpdateSubjectStatus();

  const subjects = data?.subjects ?? [];
  const pagination = data?.pagination;

  const totalSubjects = pagination?.total ?? 0;
  const totalPages = pagination?.totalPages ?? 1;

  const isSaving =
    createMutation.isPending || updateMutation.isPending;

  const openCreateDialog = () => {
    setEditingSubject(null);
    setSubjectName("");
    setFormError("");
    setDialogOpen(true);
  };

  const openEditDialog = (subject: Subject) => {
    setEditingSubject(subject);
    setSubjectName(subject.name);
    setFormError("");
    setDialogOpen(true);
  };

  const closeDialog = () => {
    if (isSaving) return;

    setDialogOpen(false);
    setEditingSubject(null);
    setSubjectName("");
    setFormError("");
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const name = subjectName.trim();

    if (!name) {
      setFormError("Subject name is required.");
      return;
    }

    if (name.length > 150) {
      setFormError(
        "Subject name cannot exceed 150 characters.",
      );
      return;
    }

    setFormError("");

    try {
      if (editingSubject) {
        await updateMutation.mutateAsync({
          id: editingSubject.id,
          data: { name },
        });
      } else {
        await createMutation.mutateAsync({ name });
      }

      setDialogOpen(false);
      setEditingSubject(null);
      setSubjectName("");
      setFormError("");
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  const handleStatusChange = async (subject: Subject) => {
    try {
      await statusMutation.mutateAsync({
        id: subject.id,
        data: {
          isActive: !subject.isActive,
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
      <SubjectPageHeader onAdd={openCreateDialog} />

      <SubjectSummary
        totalSubjects={totalSubjects}
        activeSubjects={subjects.filter(
          (subject) => subject.isActive,
        ).length}
        isLoading={isLoading}
      />

      <SubjectTable
        subjects={subjects}
        search={search}
        statusFilter={statusFilter}
        page={page}
        pageSize={PAGE_SIZE}
        totalSubjects={totalSubjects}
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

      <SubjectFormDialog
        open={dialogOpen}
        isEditing={Boolean(editingSubject)}
        subjectName={subjectName}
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
          setSubjectName(value);
          setFormError("");
        }}
        onSubmit={handleSubmit}
      />
    </div>
  );
}