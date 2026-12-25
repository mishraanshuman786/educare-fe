"use client";

import type { FormEvent } from "react";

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

interface SubjectFormDialogProps {
  open: boolean;
  isEditing: boolean;
  subjectName: string;
  formError: string;
  isSaving: boolean;
  onOpenChange: (open: boolean) => void;
  onNameChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export function SubjectFormDialog({
  open,
  isEditing,
  subjectName,
  formError,
  isSaving,
  onOpenChange,
  onNameChange,
  onSubmit,
}: SubjectFormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-2rem)] max-w-md rounded-2xl border-[#DCEAE2] p-0">
        <form onSubmit={onSubmit}>
          <DialogHeader className="space-y-1 border-b border-[#DCEAE2] px-6 py-5 text-left">
            <DialogTitle className="text-lg font-semibold text-[#174735]">
              {isEditing ? "Edit Subject" : "Add New Subject"}
            </DialogTitle>

            <DialogDescription className="text-sm text-gray-500">
              {isEditing
                ? "Update the subject name below."
                : "Create a new subject for your platform."}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2 px-6 py-5">
            <label
              htmlFor="subject-name"
              className="block text-sm font-medium text-[#174735]"
            >
              Subject Name
            </label>

            <Input
              id="subject-name"
              value={subjectName}
              onChange={(event) => onNameChange(event.target.value)}
              placeholder="Enter subject name"
              maxLength={150}
              autoFocus
              disabled={isSaving}
              className="h-11 border-[#DCEAE2] focus-visible:border-[#108960] focus-visible:ring-[#108960]/20"
            />

            {formError && (
              <p className="text-sm text-red-600">
                {formError}
              </p>
            )}
          </div>

          <DialogFooter className="my-0 flex flex-row items-center justify-center gap-2 border-t border-[#DCEAE2] px-6 py-4 sm:justify-end">
            <Button
              type="button"
              variant="outline"
              disabled={isSaving}
              onClick={() => onOpenChange(false)}
              className="my-0 inline-flex h-10 min-w-24 items-center justify-center border-[#DCEAE2] text-[#174735]"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={isSaving}
              className="my-0 inline-flex h-10 min-w-32 items-center justify-center bg-[#108960] text-white hover:bg-[#0d7652]"
            >
              {isSaving
                ? "Saving..."
                : isEditing
                  ? "Save Changes"
                  : "Create Subject"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}