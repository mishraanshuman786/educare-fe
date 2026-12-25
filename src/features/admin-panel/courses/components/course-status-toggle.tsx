"use client";

import type { Course } from "@/features/admin-panel/courses/types/course.types";

interface CourseStatusToggleProps {
  course: Course;
  disabled?: boolean;
  onToggle: (course: Course) => void;
}

export function CourseStatusToggle({
  course,
  disabled = false,
  onToggle,
}: CourseStatusToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={course.isActive}
      aria-label={`Set ${course.name} ${
        course.isActive ? "inactive" : "active"
      }`}
      disabled={disabled}
      onClick={() => onToggle(course)}
      className={`group relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#108960] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${
        course.isActive
          ? "bg-[#108960] hover:bg-[#0d7652]"
          : "bg-gray-300 hover:bg-gray-400/80"
      }`}
    >
      <span
        className={`pointer-events-none inline-block size-5 transform rounded-full bg-white shadow-md ring-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-active:scale-95 ${
          course.isActive ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}
