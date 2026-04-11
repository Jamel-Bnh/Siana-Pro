import { useState } from "react";
import { ArrowUpDown, Funnel } from "lucide-react";

import type { FilterKey, SortKey } from "../hooks/ui-types";

const FILTER_OPTIONS: Array<{ key: FilterKey; label: string }> = [
  { key: "all", label: "Tous" },
  { key: "pending", label: "En attente" },
  { key: "approved", label: "Publies" },
  { key: "rejected", label: "Refuses" },
];

const SORT_OPTIONS: Array<{ key: SortKey; label: string }> = [
  { key: "recent", label: "Plus recents" },
  { key: "oldest", label: "Plus anciens" },
  { key: "rating_desc", label: "Note la plus haute" },
  { key: "rating_asc", label: "Note la plus basse" },
];

type AvisToolbarProps = {
  filterBy: FilterKey;
  sortBy: SortKey;
  onFilterChange: (filter: FilterKey) => void;
  onSortChange: (sort: SortKey) => void;
};

export default function AvisToolbar({
  filterBy,
  sortBy,
  onFilterChange,
  onSortChange,
}: AvisToolbarProps) {
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);

  const activeFilterLabel =
    FILTER_OPTIONS.find((option) => option.key === filterBy)?.label || "Filtrer";
  const activeSortLabel =
    SORT_OPTIONS.find((option) => option.key === sortBy)?.label || "Trier";

  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
      <h2 className="text-[39px] font-bold text-[#1b2f5f]">Avis recents</h2>

      <div className="flex items-center gap-2">
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setSortOpen(false);
              setFilterOpen((prev) => !prev);
            }}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[#cfdaef] bg-white px-4 text-sm font-medium text-[#3f5f95] shadow-sm hover:bg-[#f5f9ff]"
          >
            <Funnel className="h-4 w-4" />
            Filtrer: {activeFilterLabel}
          </button>

          {filterOpen ? (
            <div className="absolute right-0 top-12 z-20 w-44 rounded-2xl border border-[#dbe4f5] bg-white p-1.5 shadow-lg">
              {FILTER_OPTIONS.map((option) => (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => {
                    onFilterChange(option.key);
                    setFilterOpen(false);
                  }}
                  className={`block w-full rounded-xl px-3 py-2 text-left text-sm ${
                    filterBy === option.key
                      ? "bg-[#e9f0ff] font-semibold text-[#1f56cb]"
                      : "text-[#4d6288] hover:bg-[#f4f8ff]"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setFilterOpen(false);
              setSortOpen((prev) => !prev);
            }}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[#cfdaef] bg-white px-4 text-sm font-medium text-[#3f5f95] shadow-sm hover:bg-[#f5f9ff]"
          >
            <ArrowUpDown className="h-4 w-4" />
            Trier: {activeSortLabel}
          </button>

          {sortOpen ? (
            <div className="absolute right-0 top-12 z-20 w-50 rounded-2xl border border-[#dbe4f5] bg-white p-1.5 shadow-lg">
              {SORT_OPTIONS.map((option) => (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => {
                    onSortChange(option.key);
                    setSortOpen(false);
                  }}
                  className={`block w-full rounded-xl px-3 py-2 text-left text-sm ${
                    sortBy === option.key
                      ? "bg-[#e9f0ff] font-semibold text-[#1f56cb]"
                      : "text-[#4d6288] hover:bg-[#f4f8ff]"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
