
import { CheckCircle2, Layers } from "lucide-react";

interface CategorySummaryProps {
  totalCategories: number;
  activeCategories: number;
  isLoading: boolean;
}

export function CategorySummary({
  totalCategories,
  activeCategories,
  isLoading,
}: CategorySummaryProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="rounded-xl border border-[#DCEAE2] bg-white p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">
              Total Categories
            </p>
            <p className="mt-1 text-2xl font-semibold text-[#174735]">
              {isLoading ? "—" : totalCategories}
            </p>
          </div>

          <div className="flex size-10 items-center justify-center rounded-lg bg-[#108960]/10 text-[#108960]">
            <Layers className="size-5" />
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
              {isLoading ? "—" : activeCategories}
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
