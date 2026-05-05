import type { ArtisanSortMode } from "../hooks/useArtisans";

interface SortOption {
  label: string;
  value: ArtisanSortMode;
}

interface ArtisansTopControlsProps {
  loading: boolean;
  total: number;
  sort: ArtisanSortMode;
  view: "grid" | "list";
  sortOptions: SortOption[];
  onSortChange: (value: ArtisanSortMode) => void;
  onViewChange: (view: "grid" | "list") => void;
  onOpenFilters: () => void;
}

export default function ArtisansTopControls({
  loading,
  total,
  sort,
  view,
  sortOptions,
  onSortChange,
  onViewChange,
  onOpenFilters,
}: ArtisansTopControlsProps) {
  return (
    <div className="mb-4 rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm sm:mb-5 sm:px-5 sm:py-3.5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-semibold text-gray-700">
            {loading ? "..." : `${total} resultats trouves`}
          </span>
          <button
            type="button"
            onClick={onOpenFilters}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 xl:hidden"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 4h18M7 12h10M11 20h2"
              />
            </svg>
            Filtres
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <span className="text-sm text-gray-500">Trier par :</span>
          <div className="relative min-w-44 flex-1 sm:flex-none">
            <select
              value={sort}
              onChange={(e) => onSortChange(e.target.value as ArtisanSortMode)}
              className="w-full cursor-pointer appearance-none rounded-lg border border-gray-200 bg-white px-3 py-1.5 pr-7 text-sm text-gray-700 outline-none focus:border-blue-400"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>

          <div className="relative flex items-center gap-1 overflow-hidden rounded-lg border border-gray-200 bg-gray-50 p-1">
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute left-1 top-1 h-[calc(100%-8px)] w-[calc(50%-2px)] rounded-md bg-blue-600 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                view === "list"
                  ? "translate-x-[calc(100%+4px)]"
                  : "translate-x-0"
              }`}
            />
            <button
              type="button"
              onClick={() => onViewChange("grid")}
              className={`relative z-10 rounded-md p-1.5 transition-all duration-200 ${
                view === "grid"
                  ? "scale-110 text-white"
                  : "text-gray-400 hover:scale-105 hover:text-gray-600"
              }`}
              aria-label="Vue grille"
            >
              <svg
                width="16"
                height="16"
                fill="currentColor"
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <rect x="1" y="1" width="6" height="6" rx="1" />
                <rect x="9" y="1" width="6" height="6" rx="1" />
                <rect x="1" y="9" width="6" height="6" rx="1" />
                <rect x="9" y="9" width="6" height="6" rx="1" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => onViewChange("list")}
              className={`relative z-10 rounded-md p-1.5 transition-all duration-200 ${
                view === "list"
                  ? "scale-110 text-white"
                  : "text-gray-400 hover:scale-105 hover:text-gray-600"
              }`}
              aria-label="Vue liste"
            >
              <svg
                width="16"
                height="16"
                fill="currentColor"
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <rect x="1" y="2" width="14" height="2.5" rx="1" />
                <rect x="1" y="6.75" width="14" height="2.5" rx="1" />
                <rect x="1" y="11.5" width="14" height="2.5" rx="1" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
