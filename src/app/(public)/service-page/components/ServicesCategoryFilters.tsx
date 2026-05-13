import type { CategoryWithKey } from "../hooks/useServicesCatalog";

type ServicesCategoryFiltersProps = {
  categories: CategoryWithKey[];
  selectedCategory: string | "all";
  onSelect: (categorySlug: string | "all") => void;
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
        className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-200 ease-out ${
          selectedCategory === "all"
            ? "bg-[#1D4ED8] text-white shadow-md shadow-blue-200"
            : "border border-[#D0D5DD] bg-white text-[#475467] hover:border-[#1D4ED8] hover:text-[#1D4ED8] hover:shadow-md hover:shadow-blue-100 hover:scale-105 active:scale-95"
        }`}
        type="button"
      >
        Tout voir
      </button>

      {categories.map((category) => (
        <button
          key={`${category.key}-${category.id}`}
          onClick={() => onSelect(category.slug)}
          className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all duration-200 ease-out ${
            selectedCategory === category.slug
              ? "bg-[#1D4ED8] text-white shadow-md shadow-blue-200"
              : "border border-[#D0D5DD] bg-white text-[#475467] hover:border-[#1D4ED8] hover:text-[#1D4ED8] hover:shadow-md hover:shadow-blue-100 hover:scale-105 active:scale-95"
          }`}
          type="button"
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}
