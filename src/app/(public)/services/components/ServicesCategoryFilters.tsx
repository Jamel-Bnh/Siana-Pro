import type { CategoryWithKey } from "./services-catalog";

type ServicesCategoryFiltersProps = {
  categories: CategoryWithKey[];
  selectedCategory: number | "all";
  onSelect: (categoryId: number | "all") => void;
};

export default function ServicesCategoryFilters({
  categories,
  selectedCategory,
  onSelect,
}: ServicesCategoryFiltersProps) {
  return (
    <div className="mb-8 flex flex-wrap gap-3">
      <button
        onClick={() => onSelect("all")}
        className={`rounded-full px-6 py-2.5 text-sm font-semibold transition ${
          selectedCategory === "all"
            ? "bg-[#1D4ED8] text-white"
            : "border border-[#D0D5DD] bg-white text-[#475467] hover:bg-[#F8FAFC]"
        }`}
        type="button"
      >
        Tout voir
      </button>

      {categories.map((category) => (
        <button
          key={`${category.key}-${category.id}`}
          onClick={() => onSelect(category.id)}
          className={`rounded-full px-6 py-2.5 text-sm font-medium transition ${
            selectedCategory === category.id
              ? "bg-[#1D4ED8] text-white"
              : "border border-[#D0D5DD] bg-white text-[#475467] hover:bg-[#F8FAFC]"
          }`}
          type="button"
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}
