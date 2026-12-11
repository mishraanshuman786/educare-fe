import { CheckCircle2, BookOpen } from "lucide-react";

interface SubjectSummaryProps {
  totalSubjects: number;
  activeSubjects: number;
  isLoading: boolean;
}

export function SubjectSummary({
  totalSubjects,
  activeSubjects,
  isLoading,
}: SubjectSummaryProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="rounded-xl border border-[#DCEAE2] bg-white p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">
              Total Subjects
            </p>

            <p className="mt-1 text-2xl font-semibold text-[#174735]">
              {isLoading ? "—" : totalSubjects}
            </p>
          </div>

          <div className="flex size-10 items-center justify-center rounded-lg bg-[#108960]/10 text-[#108960]">
            <BookOpen className="size-5" />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[#DCEAE2] bg-white p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">
              Active on this page
            </p>

            <p className="mt-1 text-2xl font-semibold text-[#174735]">
              {isLoading ? "—" : activeSubjects}
            </p>
          </div>

          <div className="flex size-10 items-center justify-center rounded-lg bg-green-50 text-[#108960]">
            <CheckCircle2 className="size-5" />
          </div>
        </div>
      </div>
    </div>
  );
}