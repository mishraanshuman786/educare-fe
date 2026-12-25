import { Plus, BookOpen } from "lucide-react";

import { Button } from "@/components/ui/button";

interface SubjectPageHeaderProps {
  onAdd: () => void;
}

export function SubjectPageHeader({
  onAdd,
}: SubjectPageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2">
        <div className="flex size-10 items-center justify-center rounded-xl bg-[#108960]/10 text-[#108960]">
          <BookOpen className="size-5" />
        </div>

        <div>
          <h1 className="text-xl font-semibold tracking-tight text-[#174735] sm:text-2xl">
            Subjects
          </h1>

          <p className="text-sm text-muted-foreground">
            Manage subjects available for your courses.
          </p>
        </div>
      </div>

      <Button
        onClick={onAdd}
        className="w-full bg-[#F77C11] text-white hover:bg-[#e66e08] sm:w-auto"
      >
        <Plus className="size-4" />
        Add Subject
      </Button>
    </div>
  );
}