
"use client";

import type { FormEvent } from "react";
import { Check, X } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import type { CourseCategory } from "@/features/admin-panel/courses/types/course.types";

interface CourseFormDialogProps {
  open: boolean;
  isEditing: boolean;
  courseName: string;
  courseSlug: string;
  selectedCategoryIds: string[];
  categories: CourseCategory[];
  formError: string;
  isSaving: boolean;
  onOpenChange: (open: boolean) => void;
  onNameChange: (value: string) => void;
  onSlugChange: (value: string) => void;
  onCategoryToggle: (id: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export function CourseFormDialog({
  open,
  isEditing,
  courseName,
  courseSlug,
  selectedCategoryIds,
  categories,
  formError,
  isSaving,
  onOpenChange,
  onNameChange,
  onSlugChange,
  onCategoryToggle,
  onSubmit,
}: CourseFormDialogProps) {
  const selectedCategories = categories.filter((category) =>
    selectedCategoryIds.includes(category.id),
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-2rem)] max-w-md gap-0 overflow-hidden rounded-2xl border-[#DCEAE2] p-0">
        <form onSubmit={onSubmit} className="m-0">
          <DialogHeader className="space-y-1 border-b border-[#DCEAE2] px-6 py-5 text-left">
            <DialogTitle className="text-lg font-semibold text-[#174735]">
              {isEditing ? "Edit Course" : "Add New Course"}
            </DialogTitle>

            <DialogDescription className="text-sm text-gray-500">
              {isEditing
                ? "Update the course details below."
                : "Create a course and assign its categories."}
            </DialogDescription>
          </DialogHeader>

          <div className="max-h-[65vh] space-y-4 overflow-y-auto px-6 py-5">
            <div className="space-y-2">
              <label
                htmlFor="course-name"
                className="block text-sm font-medium text-[#174735]"
              >
                Course Name
              </label>

              <Input
                id="course-name"
                value={courseName}
                onChange={(event) => onNameChange(event.target.value)}
                placeholder="Enter course name"
                maxLength={150}
                autoFocus
                disabled={isSaving}
                className="h-11 border-[#DCEAE2] focus-visible:border-[#108960] focus-visible:ring-[#108960]/20"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="course-slug"
                className="block text-sm font-medium text-[#174735]"
              >
                Slug
                <span className="ml-1 font-normal text-gray-400">
                  (Optional)
                </span>
              </label>

              <Input
                id="course-slug"
                value={courseSlug}
                onChange={(event) => onSlugChange(event.target.value)}
                placeholder="e.g. web-development"
                maxLength={150}
                disabled={isSaving}
                className="h-11 border-[#DCEAE2] focus-visible:border-[#108960] focus-visible:ring-[#108960]/20"
              />

              <p className="text-xs text-muted-foreground">
                Leave empty to generate the slug from the course name.
              </p>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#174735]">
                Categories
              </label>

              <div className="max-h-40 space-y-1 overflow-y-auto rounded-lg border border-[#DCEAE2] p-2">
                {categories.length === 0 ? (
                  <p className="p-2 text-sm text-muted-foreground">
                    No active categories available.
                  </p>
                ) : (
                  categories.map((category) => {
                    const selected = selectedCategoryIds.includes(category.id);

                    return (
                      <button
                        key={category.id}
                        type="button"
                        disabled={isSaving}
                        onClick={() => onCategoryToggle(category.id)}
                        className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm transition-colors ${
                          selected
                            ? "bg-[#108960]/10 text-[#108960]"
                            : "text-[#174735] hover:bg-[#F5FAF7]"
                        }`}
                      >
                        <span>{category.name}</span>
                        {selected && <Check className="size-4" />}
                      </button>
                    );
                  })
                )}
              </div>

              {selectedCategories.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {selectedCategories.map((category) => (
                    <span
                      key={category.id}
                      className="inline-flex items-center gap-1 rounded-full bg-[#108960]/10 px-2.5 py-1 text-xs font-medium text-[#108960]"
                    >
                      {category.name}

                      <button
                        type="button"
                        disabled={isSaving}
                        onClick={() => onCategoryToggle(category.id)}
                        aria-label={`Remove ${category.name}`}
                      >
                        <X className="size-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {formError && (
              <p className="text-sm text-red-600">{formError}</p>
            )}
          </div>

          <DialogFooter className="m-0 flex flex-row items-center justify-center gap-3 border-t border-[#DCEAE2] px-6 py-4 sm:justify-end sm:space-x-0">
            <Button
              type="button"
              variant="outline"
              disabled={isSaving}
              onClick={() => onOpenChange(false)}
              className="m-0 inline-flex h-10 min-w-24 items-center justify-center border-[#DCEAE2] text-[#174735]"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={isSaving}
              className="m-0 inline-flex h-10 min-w-32 items-center justify-center bg-[#108960] text-white hover:bg-[#0d7652]"
            >
              {isSaving
                ? "Saving..."
                : isEditing
                  ? "Save Changes"
                  : "Create Course"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
