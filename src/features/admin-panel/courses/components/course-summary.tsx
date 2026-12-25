
import { BookOpen, CheckCircle2, XCircle } from "lucide-react";

interface CourseSummaryProps {
  totalCourses: number;
  activeCourses: number;
  inactiveCourses: number;
  isLoading: boolean;
}

export function CourseSummary({
  totalCourses,
  activeCourses,
  inactiveCourses,
  isLoading,
}: CourseSummaryProps) {
  const cards = [
    {
      title: "Total Courses",
      value: totalCourses,
      icon: BookOpen,
      color: "text-[#108960]",
      background: "bg-[#108960]/10",
    },
    {
      title: "Active Courses",
      value: activeCourses,
      icon: CheckCircle2,
      color: "text-green-600",
      background: "bg-green-50",
    },
    {
      title: "Inactive Courses",
      value: inactiveCourses,
      icon: XCircle,
      color: "text-gray-500",
      background: "bg-gray-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="rounded-xl border border-[#DCEAE2] bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {card.title}
                </p>

                <p className="mt-2 text-2xl font-bold text-[#174735]">
                  {isLoading ? "—" : card.value}
                </p>
              </div>

              <div
                className={`flex size-11 items-center justify-center rounded-xl ${card.background} ${card.color}`}
              >
                <Icon className="size-5" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
