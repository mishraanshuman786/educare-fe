
interface CategoryStatusBadgeProps {
  isActive: boolean;
}

export function CategoryStatusBadge({
  isActive,
}: CategoryStatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
        isActive
          ? "bg-green-50 text-[#108960]"
          : "bg-gray-100 text-gray-600"
      }`}
    >
      <span
        className={`size-1.5 rounded-full ${
          isActive ? "bg-[#108960]" : "bg-gray-400"
        }`}
      />
      {isActive ? "Active" : "Inactive"}
    </span>
  );
}
