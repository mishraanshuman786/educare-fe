import { Plus, BookOpen } from "lucide-react";

import { Button } from "@/components/ui/button";

interface CoursePageHeaderProps {
  onAdd: () => void;
}

export function CoursePageHeader({ onAdd }: CoursePageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex items-center gap-2">
          <div className="flex size-10 items-center justify-center rounded-xl bg-[#108960]/10 text-[#108960]">
            <BookOpen className="size-5" />
          </div>

          <h1 className="text-2xl font-bold text-[#174735]">Courses</h1>
        </div>

       <p className="mt-2 text-sm text-muted-foreground">
  Manage courses and their assigned categories.
</p>
      </div>

      <Button
        onClick={onAdd}
        className="h-11 gap-2 bg-[#F77C11] px-5 font-semibold text-white hover:bg-[#e66e08]"
      >
        <Plus className="size-4" />
        Add Course
      </Button>
    </div>
  );
}
